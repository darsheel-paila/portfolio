defineProject({
  id: "wind-wake",
  title: "Wind Farm Wake Research",
  summary:
    "A physics-informed graph neural network that estimates wake-affected energy for the turbines of an operating wind farm in one pass, from quantities the farm already records. My summer research at Southern Methodist University and my Texas Junior Academy of Science paper.",
  image: "images/smu/farm-graph.png",
  alt: "Map of the Sweetwater wind farm drawn as a graph of turbines joined by wake links, over elevation contours",
  status: "Completed",
  dates: "Jun – Sep 2026",
  updated: "Dec 2026",
  tags: ["Research", "Renewable energy", "Machine learning"],
  facts: [
    [
      "Paper",
      "*A Physics-Informed Graph Neural Network Surrogate for Operational Estimation of Wake-Induced Power Losses in Wind Farms*",
    ],
    ["Role", "Renewable Energy and Mechanical Engineering Research Intern; sole author of the paper"],
    ["Where", "Southern Methodist University"],
    ["PI", "Dr. Adel Alaeddini"],
    ["Format", "Remote, computational (dry lab)"],
    ["Tools", "Python, PyTorch, NumPy, pandas, scikit-learn, matplotlib, PyWake 2.6"],
    ["Recognition", "3rd place, Engineering I, Texas Junior Academy of Science (Oct 2026)"],
  ],
  stats: [
    { value: "198.86 kWh", label: "mean test error (RMSE) across 28 wake links" },
    { value: "0.866", label: "mean R² on that 28-link scan" },
    { value: "108", label: "validated wake links in the farm graph" },
    { value: "41,857", label: "trainable parameters" },
  ],
  sections: [
    {
      heading: "The problem",
      blocks: [
        `Wind already supplies about 10% of U.S. electricity and about 23% of generation on the Texas ERCOT grid. Fitting that capacity onto limited land packs turbines only a few rotor diameters apart, and every operating rotor leaves a wake of slower, more turbulent air behind it.

        Power scales with the cube of wind speed, so a 15% drop in speed is roughly a 39% drop in power. Densely packed farms commonly lose 10–20% of the energy an isolated rotor would have produced.`,
        {
          image: "images/smu/horns-rev-wakes.jpg",
          alt: "Aerial photo of an offshore wind farm where fog trails behind each turbine show the wakes",
          caption:
            "Overlapping wakes made visible by fog at the Horns Rev 1 offshore farm in Denmark. Background illustration only; this is not the farm I studied. Photo: Vattenfall, via NOAA Climate.gov.",
        },
        `The farm I studied already records what every turbine generates. What it lacks is an estimator that accounts for the neighborhood of turbines behind each reading, and that can be reused as the wind direction changes which turbines are upstream. My goal was a reusable surrogate that estimates wake-affected energy for the turbines in a farm graph in a single pass.`,
      ],
    },
    {
      heading: "Existing approaches",
      blocks: [
        `There are three broad ways to model farm-scale wakes.`,
        {
          list: [
            "**Large-eddy simulations** approximate the governing flow equations directly. They are the most physically faithful description of the flow, but far too expensive to refresh every ten minutes during operation.",
            "**Engineering wake models**, such as Jensen's top-hat cone and the later Gaussian forms, are fast. They estimate a steady velocity deficit and combine several upstream wakes with a fixed rule, usually a root-sum-square.",
            "**Data-driven models** map wind or turbine measurements directly onto a target turbine's energy output.",
          ],
        },
        {
          image: "images/smu/wake-procedure.png",
          alt: "Flow chart of the four-step engineering wake procedure",
          caption:
            "The traditional four-step engineering wake procedure. My model keeps step 1 as a constraint in its loss and replaces steps 3 and 4 with learned messages.",
        },
        {
          label: "Scope",
          note: `In this study, fidelity means error against the farm's recorded energy, compared with other fast models. I did not compare the network's accuracy against large-eddy or RANS simulations.`,
        },
      ],
    },
    {
      heading: "Why a graph",
      blocks: [
        `A pairwise network maps one upstream turbine onto one downstream turbine. Several of them might seem to cover a neighborhood: train one for T117→T118 and one for T145→T118, then average the two. But both models predict the same T118 reading, so combining them counts the same meter twice. Physically, overlapping wakes combine as velocity deficits before the power relation is applied, not as finished energy estimates.

        A graph represents the farm directly. Turbines are nodes, and validated upstream-to-downstream wake relations are directed edges. A graph neural network updates each turbine from its upstream neighbors by passing messages along those edges. The same learned weights are shared across the whole farm, and the aggregation ignores the order of the neighbors, so one model handles a turbine with one upstream neighbor or with several.`,
      ],
    },
    {
      heading: "Site and data",
      blocks: [
        `The study used the Sweetwater wind farm in Nolan County, Texas: two months of 2013 generation records at ten-minute resolution, the wind direction from the farm's meteorological mast, surveyed turbine coordinates, and a lab-provided list of validated upstream and downstream wake pairs.`,
        {
          image: "images/smu/wind-rose.png",
          alt: "Wind rose with its longest bars pointing south",
          caption:
            "Wind rose at the Sweetwater meteorological mast, 2013, ten-minute records. Southerly flow dominates, which is why the wake-link list is built mainly from a southerly sector.",
        },
        {
          image: "images/smu/array.png",
          alt: "Top-down map of the Sweetwater turbines, colored by elevation, with the wind rose inset",
          caption:
            "The Sweetwater turbine array from above. Marker color is elevation. Distances between turbines come from the haversine formula.",
        },
        `The validated list gives 108 directed wake links. I focused on one hub, T118, and two of its upstream neighbors: T117, 0.54 km to the north, and T145, 2.61 km to the south.`,
        {
          image: "images/smu/farm-graph.png",
          alt: "The farm drawn as a directed graph over elevation contours, with the T117 to T118 and T145 to T118 links highlighted in gold",
          caption:
            "The farm graph: 108 validated wake links on the Sweetwater layout, with T117→T118 and T145→T118 in gold. The background is a smoothed elevation estimate with 4 m contours, not a surveyed elevation model.",
        },
        `Negative generation values were set to zero and values above 1,600 kWh were capped at 1,600. The alignment of each link with the wind is the bearing from one turbine to the other minus the wind direction, encoded as a sine and a cosine so that angles near 0° and 360° stay close together. Every model was scored on a chronological 80%/20% split.`,
        {
          image: "images/smu/replication-procedure.png",
          alt: "Flow chart of the six data steps, from filtering to training and scoring",
          caption: "The procedure behind every neural-network result, from filtering to scoring.",
        },
      ],
    },
    {
      heading: "The model",
      blocks: [
        `The physics-informed graph neural network (PI-GNN) is an ordinary GraphSAGE mean-aggregation network, written in plain PyTorch. Each node carries its turbine's east and north coordinates. Each edge carries the upstream turbine's generated energy, the signed wake-alignment angle, and the spacing.

        A linear node encoder and a two-layer edge encoder map those features to a hidden width of 64. Two residual GraphSAGE layers pass messages along the validated wake edges, and a final linear readout writes an estimated ten-minute energy at every node. The whole network has 41,857 trainable parameters.`,
        {
          image: "images/smu/pignn.png",
          alt: "Diagram of the network: three upstream turbines feed a mean node, followed by two hidden layers and one output",
          caption:
            "The PI-GNN. Neighbor messages are mean-aggregated, then two hidden layers of width 64 write a ten-minute energy. Seven of the 64 units are drawn in each layer.",
        },
        `The physics enters through the training loss, not the architecture:`,
        {
          html: '<p class="doc-equation">L = L<sub>data</sub> + 0.15 L<sub>Jensen</sub> + 0.05 L<sub>cons</sub></p>',
        },
        `The data term is the mean-squared error against the recorded downstream energy. The Jensen term pulls predictions toward Jensen's wake equation, but only on links aligned within 30° of the wind. The consistency term penalizes a downstream estimate that exceeds the energy of the turbine producing its wake: a no-free-energy rule.

        The targets are real measurements, which can contain curtailment, yaw misalignment, and sensor effects that an idealized wake function does not represent. That is why Jensen's model is a soft constraint here.`,
      ],
    },
    {
      heading: "Four stages",
      blocks: [
        `Comparing a pairwise network on one link with a graph network on 28 links would change two things at once: the span and the architecture. So I reported the results in four isolated stages.`,
        {
          image: "images/smu/stages.png",
          alt: "Flow chart of the four estimation stages",
          caption:
            "Stages 1 to 3 keep the same one-link span. Stage 4 is a different claim and is reported separately.",
        },
        {
          ordered: true,
          list: [
            "**Pairwise baselines.** A feed-forward network (FFN), plus an LSTM and a temporal convolutional network (TCN) that each read a 24-hour window.",
            "**Physics in the loss.** The same pairwise task with the Jensen and consistency terms added (PI-FFN).",
            "**Graph on one link.** The PI-GNN on a two-node graph, so that only the architecture changes.",
            "**Farm scan.** One set of PI-GNN weights scoring 28 links in one pass.",
          ],
        },
      ],
    },
    {
      heading: "Results",
      blocks: [
        { subheading: "One link at a time" },
        {
          table: {
            head: ["Model", "T117→T118 (0.54 km)", "T145→T118 (2.61 km)"],
            rows: [
              ["FFN (data only)", "292.13 (0.724)", "242.02 (0.811)"],
              ["LSTM, 24 h", "336.79 (0.628)", "322.21 (0.659)"],
              ["TCN, 24 h", "303.42 (0.698)", "262.66 (0.774)"],
              ["PI-FFN (Jensen in loss)", "270.45 (0.764)", "240.29 (0.813)"],
              ["PI-GNN, two-node diagnostic", "276.14 (0.754)", "254.41 (0.791)"],
            ],
          },
          caption: "Test RMSE in kWh, with R² in parentheses, on the chronological holdout (n = 1,728 each).",
        },
        `The plain feed-forward network already fits much of the T118 meter. Adding 24 hours of memory made the close pair worse, so temporal memory was not the missing ingredient.

        Adding Jensen's equation to the loss lowered the close-pair error from 292.13 to 270.45 kWh and barely moved the 2.61 km pair. That is consistent with a wake that is informative near a rotor and uninformative far from it.

        On a single link, the PI-GNN did not outperform the PI-FFN. A two-node graph is still, in effect, a pair, which is what makes this the fair architecture-only comparison.`,
        {
          image: "images/smu/predicted-vs-measured.png",
          alt: "Three panels: predicted against measured energy, bias by output level, and error by wake alignment",
          caption:
            "The two-node PI-GNN on T117→T118: (a) predicted against measured energy, (b) bias by output level, (c) error by wake alignment.",
        },
        `Restricted to well-aligned readings on T117→T118, the error was 214.75 kWh (R² = 0.869, n = 353), against 304.93 kWh for readings more than 60° out of alignment.`,
        {
          image: "images/smu/holdout-week.png",
          alt: "Line chart of recorded and estimated energy at T118 over one week",
          caption:
            "First week of the chronological holdout: recorded energy at T118 against the two-node PI-GNN on T117→T118.",
        },

        { subheading: "Across the farm" },
        `One shared set of weights, evaluated on 28 links in a single pass, reached a mean test RMSE of 198.86 kWh and a mean R² of 0.866 (n = 6,048). On the readings aligned within 30° of the wind, it reached 154.95 kWh and R² = 0.916 (n = 1,089).

        This is a different claim from the table above, not a better score on the same task: both the span and the architecture changed.`,

        { subheading: "Against fast wake models" },
        `As fast baselines, I ran two standard engineering wake models in PyWake 2.6: Jensen's top-hat model (NOJ) and the Bastankhah Gaussian.`,
        {
          image: "images/smu/pywake-flow.png",
          alt: "Four wind-speed maps showing wakes behind turbines for the two wake models and two wind directions",
          caption:
            "PyWake effective wind speed at a freestream of 8 m/s. Top row: southerly wind through T141–T146 toward T118. Bottom row: wind along the T117→T118 bearing. This is one snapshot, not the holdout score.",
        },
        {
          image: "images/smu/wake-model-comparison.png",
          alt: "Bar charts of test error for the Jensen model, the Bastankhah model, and the PI-GNN",
          caption:
            "(a) Test RMSE of the two wake models and the two-node PI-GNN on the two T118 links. (b) The two wake models on five links inside the 28-link scan.",
        },
        `On the close T117→T118 link, the two-node PI-GNN (276.14 kWh) was closer to the meter than NOJ (301.26 kWh) and Bastankhah (297.74 kWh). On the far T145→T118 link the advantage shrinks to about 10 kWh, and the data-only feed-forward network is closer still (242.02 kWh). The flow field shows why: at 8 m/s the southerly wakes have largely decayed by the time they reach T118, while the close pair still carries a deep deficit.

        On five links inside the 28-link scan, the wake models averaged 213.77 kWh (NOJ) and 211.31 kWh (Bastankhah). The PI-GNN's 198.86 kWh covers all 28 links, so the two are different sets of rows.`,
      ],
    },
    {
      heading: "Limits and next steps",
      blocks: [
        {
          list: [
            "One farm and two months of data. The chronological split does not by itself show transfer to another site, layout, or season.",
            "The Jensen constants (rotor diameter 91 m, thrust coefficient 0.80, wake expansion 0.05) are representative values, not calibrated against Sweetwater's actual turbine model.",
            "The 28-link scan shares weights across many two- and three-node neighborhoods. It is not simultaneous inference over every validated upstream neighbor of T118.",
            "No large-eddy or Navier–Stokes simulation is reported as a baseline.",
          ],
        },
        `The next step is that all-neighbors run: presenting every validated upstream neighbor of T118 in one graph per timestep.`,
      ],
    },
    {
      heading: "Internship and recognition",
      blocks: [
        `I did this work as a summer research intern at Southern Methodist University under PI Dr. Adel Alaeddini. The work was directed by a PhD student, and I presented my research developments to them every week.

        I wrote the paper myself, and it was accepted to the Texas Junior Academy of Science (TJAS) in 2026. It earned 3rd place in Engineering I: the third-highest achievement rating among 10 competitors selected from across Texas.`,
      ],
    },

    // To add: a link to the paper once you decide to post it.
    // { heading: "Paper", blocks: [`[Read the paper (PDF)](files/tjas-paper.pdf)`] },
  ],
});
