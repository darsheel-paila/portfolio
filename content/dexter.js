defineProject({
  id: "dexter",
  title: "Dexter",
  summary:
    "A 3D printed robotic hand I designed from scratch with 6 degrees of freedom, controlled real-time by processed myoelectric signals.",
  image: "images/Dexter.png",
  alt: "CAD render of Dexter, front and back",
  status: "Completed",
  dates: "2025 – 2026",
  updated: "Dec 2026",
  tags: ["Robotics", "Prosthetics", "Machine learning"],
  facts: [
    ["Role", "Independent research project"],
    ["Tools", "Autodesk Fusion 360, 3D printing, MediaPipe"],
    [
      "Recognition",
      "4th place, Robotics and Intelligent Machines, Dallas Regional Science and Engineering Fair (2026)",
    ],
  ],
  stats: [
    { value: "6", label: "degrees of freedom" },
    { value: "$95", label: "total prototype cost" },
    { value: "5.5 mm", label: "gesture error" },
    { value: "4th of 40+", label: "robotics projects at DRSEF" },
  ],
  sections: [
    {
      heading: "The problem",
      blocks: [
        `About 80% of the world's 60 million amputees live in developing countries, where clinical and commercial myoelectric prostheses (often over $30,000) are out of reach.

        Dexter is my attempt at the other end of that price range: a low-cost, EMG-controlled prosthetic hand that still responds to the user's muscle signals in real time.`,
      ],
    },
    {
      heading: "The hand",
      blocks: [
        `Dexter is a biomimetic, 3D-printed robotic hand with 6 degrees of freedom. I designed it independently and from scratch in Autodesk Fusion 360. The whole prototype cost $95.`,
        {
          image: "images/Dexter.png",
          alt: "CAD render of Dexter, front and back",
          caption: "Dexter in CAD, front and back.",
        },
        {
          ratio: "3 / 4",
          caption: "The printed hand articulated into four poses.",
          gallery: [
            { image: "images/dexter/pose-1.jpg", alt: "Dexter with all fingers curled into a fist" },
            { image: "images/dexter/pose-2.jpg", alt: "Dexter with three fingers extended" },
            { image: "images/dexter/pose-3.jpg", alt: "Dexter with two fingers and the thumb extended" },
            { image: "images/dexter/pose-4.jpg", alt: "Dexter with two fingers extended in a peace sign" },
          ],
        },
        {
          image: "images/dexter/wearing-dexter.jpg",
          alt: "Darsheel with Dexter strapped to his forearm",
          caption: "Me, equipped with Dexter.",
        },
      ],
    },
    {
      heading: "Control system",
      blocks: [
        `The hand is driven by a real-time, multi-stage deep-learning control system built on a novel Component Regression Network (CRN). The CRN uses a joint CNN-RNN framework with independent component analysis (ICA) for proportional control.

        A hopping-windows algorithm with O(n) time complexity processes live EMG windows for the CRN, which keeps latency low between motor intent and gesture output.`,
      ],
    },
    {
      heading: "Results",
      blocks: [
        `Gesture output held an extrinsic error of 5.5 mm (Euclidean distance, measured with MediaPipe).

        The joint Dexter-CRN system placed 4th out of over 40 projects in the Robotics and Intelligent Machines category at the Dallas Regional Science and Engineering Fair.`,
        {
          image: "images/Dexter.gif",
          alt: "Dexter demonstration video",
          caption:
            "Mechanical impedance, gesture localization, and latency demonstration of Dexter in real time.",
        },
        {
          image: "images/dexter/poster-award.jpg",
          alt: "Darsheel holding an award ribbon in front of the Dexter research poster",
          caption: "With Dexter's poster and the award.",
        },
        {
          label: "Background",
          note: `In January 2026 I attended the Health Professions Recruitment and Exposure Program (HPREP) at UT Southwestern Medical Center. Its biomedical engineering track covered prosthetics, orthotics, and myoelectric control systems, which deepened my understanding while I worked on Dexter.`,
        },
      ],
    },

    // Sections to write next. Uncomment one, fill it in, and it shows up
    // on the page and in the "On this page" list automatically.
    //
    // { heading: "Mechanical design", blocks: [`Fingers, actuation, printing, iterations.`] },
    // { heading: "EMG data collection", blocks: [`Sensors, placement, recording protocol.`] },
    // { heading: "CRN architecture", blocks: [`Each stage of the network and why.`] },
    // { heading: "Training and evaluation", blocks: [`Data, metrics, how the 5.5 mm was measured.`] },
    // { heading: "Bill of materials", blocks: [{ specs: [["Part", "Cost"]] }] },
    // { heading: "What I would change", blocks: [`Limits and next steps.`] },
  ],
});
