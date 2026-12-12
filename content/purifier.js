defineProject({
  id: "purifier",
  title: "Duomorphic Photocatalytic-SODIS Purifier",
  summary:
    "A water purification system I designed through 2 major iterations to compare photocatalysis and SODIS purification methods.",
  image: "images/EEI.png",
  alt: "CAD render of the Duomorphic Purifier",
  status: "Completed",
  dates: "Aug 2025 – Apr 2026",
  updated: "Dec 2026",
  tags: ["Research", "Clean water", "Materials"],
  facts: [
    [
      "Program",
      "Dallas Environmental Education Initiative (EEI), sponsored by the University of North Texas Department of Biological Sciences and the City of Dallas",
    ],
    ["Team", "Three students; I designed, fabricated, and assembled the purifier"],
    ["Tools", "Autodesk Fusion 360"],
    ["Recognition", "3rd place, UNT EEI Research Symposium (Mar 2026)"],
  ],
  stats: [
    { value: "2", label: "major design iterations" },
    { value: "3rd", label: "place at the UNT EEI Research Symposium" },
    { value: "$500", label: "research grant" },
  ],
  sections: [
    {
      heading: "Research question",
      blocks: [
        `Our three-person team set out to find a time-efficient, affordable purification method based on photocatalysis that could outpace the traditional affordable methods, such as solar water disinfection (SODIS).

        The full project title: *Comparative Analysis of Photocatalytic Purification Medium versus Traditional Methods within a Geometrically Optimized, Resource-Adaptive Purifier Design for Increased Clean Water Accessibility.*`,
      ],
    },
    {
      heading: "The purifier",
      blocks: [
        `I fully designed, fabricated, and assembled the purifier prototype over two major iterations in Autodesk Fusion 360. Its purification pipeline combines TiO2 photocatalysis, solar distillation, and a porous activated-carbon matrix.`,
        {
          image: "images/EEI.png",
          alt: "CAD render of the Duomorphic Purifier",
          caption: "The Duomorphic Photocatalytic-SODIS Purifier in CAD.",
        },
        {
          image: "images/purifier/prototype.jpg",
          alt: "The built purifier outdoors, its reflective basin covered in clear film",
          caption:
            "The built purifier: a solar still, with a grated activated-carbon filter that funnels the still's water.",
        },
      ],
    },
    {
      heading: "Experiments",
      blocks: [
        `I ran the physical experiments in my backyard, comparing the photocatalytic purification medium against SODIS inside the same purifier design.`,
      ],
    },
    {
      heading: "Outcome",
      blocks: [
        `The project was selected for a $500 research grant and placed 3rd at the University of North Texas EEI Research Symposium in March 2026.`,
        {
          image: "images/purifier/eei-symposium.jpg",
          alt: "Our three-person team standing beside our research poster at the symposium",
          caption: "Our team at the EEI poster showcase.",
        },
      ],
    },

    // Sections to write next. Uncomment one, fill it in, and it shows up
    // on the page and in the "On this page" list automatically.
    //
    // { heading: "Iteration 1 to 2", blocks: [`What changed in the geometry and why.`] },
    // { heading: "Methodology", blocks: [`Water samples, controls, what was measured and how.`] },
    // { heading: "Data and results", blocks: [{ image: "images/purifier/results.png", caption: "..." }] },
    // { heading: "Poster", blocks: [{ image: "images/purifier/poster.jpg", caption: "..." }] },
  ],
});
