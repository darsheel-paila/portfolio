defineProject({
  id: "scavenger",
  title: "The Looter",
  summary:
    "Flagship surface trash-cleaning robot for LitterLoot — designed and built from scratch since founding, deployed across lakes and rivers in DFW, and engineered to cost over 30× less than commercial aquatic vessels.",
  image: "images/scavenger.png",
  alt: "CAD render of the Looter trash-cleaning robot",
  status: "In progress",
  dates: "Apr 2026 – present",
  updated: "Dec 2026",
  tags: ["Robotics", "Sustainability", "LitterLoot"],
  facts: [
    ["Role", "CTO and founding engineer, LitterLoot"],
    ["Materials", "PVC and acrylic"],
    ["Partners", "GreenSpace Dallas, Dallas Park and Recreation"],
    ["Press", "Featured on NBC 5 (KXAS-TV)"],
  ],
  stats: [
    { value: "3′ × 3′ × 1′", label: "robot footprint" },
    { value: "< $1,000", label: "hardware cost" },
    { value: "30×", label: "cheaper than commercial surface vessels" },
    { value: "120+ lb", label: "aquatic trash collected" },
  ],
  sections: [
    {
      heading: "Overview",
      blocks: [
        `LitterLoot is an initiative to scalably reduce plastic pollution in lakes, ponds, and similar-sized water bodies. The Looter is its flagship: a 3′ × 3′ × 1′ trash-cleaning robot that works on the water's surface.

        I am LitterLoot's second member and founding engineer. Since the founding phase, I have single-handedly designed and built the original prototypes from the ground up in my garage and backyard.`,
      ],
    },
    {
      heading: "Design goals",
      blocks: [
        `The Looter is built from cost-efficient, scalable materials (PVC and acrylic) so that the design can be adapted and improved by others, not just by me.

        Through iterative hardware choices and fabrication, the flagship build costs under $1,000 in hardware, over 30× less than commercial aquatic surface vessels.`,
        {
          specs: [
            ["Footprint", "3′ × 3′ × 1′ (about 9 cubic feet)"],
            ["Structure", "PVC and acrylic"],
            ["Hardware cost", "Under $1,000"],
            ["Built in", "My garage and backyard"],
          ],
        },
        {
          image: "images/scavenger.png",
          alt: "CAD render of the current Looter design",
          caption: "Current Looter design.",
        },
      ],
    },
    {
      heading: "Deployments",
      blocks: [
        `The Looter has been deployed at the Trinity River, White Rock Lake, White Rock Creek, and Bachman Lake, in partnership with GreenSpace Dallas and Dallas Park and Recreation. Across those deployments it has collected more than 120 pounds of aquatic trash.

        The work was featured on NBC 5 (KXAS-TV), which serves about 8 million viewers across 32 North Texas counties.`,
        {
          image: "images/looter/trinity-river.jpg",
          alt: "The Looter floating in the Trinity River with collected trash in its bag",
          caption: "The Looter in the Trinity River, with collected trash in its bag.",
        },
      ],
    },
    {
      heading: "Scaling to other chapters",
      blocks: [
        `LitterLoot now spans five chapters across DFW. So that each chapter can build its own robot, I am developing a LEGO/IKEA-style instructional assembly booklet and a bill of materials for the flagship Looter, with clear, accessible steps that other teams can follow.`,
      ],
    },

    // Sections to write next. Uncomment one, fill it in, and it shows up
    // on the page and in the "On this page" list automatically.
    //
    // {
    //   heading: "Build log",
    //   blocks: [
    //     {
    //       log: [
    //         {
    //           date: "Apr 2026",
    //           title: "First frame",
    //           text: `What you built, what went wrong, what you changed.`,
    //           blocks: [{ image: "images/looter/frame-v1.jpg", caption: "..." }],
    //         },
    //       ],
    //     },
    //   ],
    // },
    // { heading: "Mechanical design", blocks: [`Frame, flotation, collection mechanism.`] },
    // { heading: "Electronics and control", blocks: [`Drive, power, control.`] },
    // { heading: "Field testing", blocks: [`What each deployment taught you.`] },
    // { heading: "Assembly booklet", blocks: [`Sample pages and the bill of materials.`] },
  ],
});
