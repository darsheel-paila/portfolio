defineProject({
  id: "bobby",
  title: "Bobby",
  summary:
    "The full design of “Bobby,” my team’s robot, which I fully designed as the team’s CAD designer during the 2025–2026 FIRST Tech Challenge DECODE season.",
  image: "images/robotFTC.png",
  alt: "CAD render of Bobby, the FTC Team 3734 robot",
  status: "Completed",
  dates: "Sep 2025 – Feb 2026",
  tags: ["FIRST Tech Challenge", "CAD"],
  facts: [
    ["Team", "FTC Team 3734 (Iron Giant)"],
    ["Role", "Lead CAD designer"],
    ["Season", "DECODE (2025–2026)"],
    ["Tools", "Autodesk Fusion 360"],
  ],
  sections: [
    {
      heading: "Overview",
      blocks: [
        `As the CAD designer for FTC Team 3734 (Iron Giant), I drove the team's mechanical design and CAD development in Autodesk Fusion 360 and designed the entire robot.

        That included multiple iterations of dual-flywheel and single-flywheel systems, turret shooters, spin indexers, and various intake mechanisms. I worked regularly with teammates and folded their feedback into each revision. The robot qualified for Semi-Regionals in the 2025–2026 season.`,
      ],
    },
    {
      heading: "Design iterations",
      blocks: [
        {
          image: "images/bobby/rev-rail-prototype.jpg",
          alt: "CAD render of the robot built on a black REV-rail frame, with a red 3734 plate",
          caption: "The REV-rail prototyping design, which is the one we actually deployed on the field.",
        },
        {
          ratio: "5 / 4",
          fit: "contain",
          caption: "The carbon-fiber-plated designs.",
          gallery: [
            {
              image: "images/bobby/carbon-fiber-front.jpg",
              alt: "CAD render of the robot with carbon-fiber plates, seen from the intake side",
            },
            {
              image: "images/bobby/carbon-fiber-back.jpg",
              alt: "CAD render of the robot with carbon-fiber plates, seen from the opposite side",
            },
          ],
        },
        {
          ratio: "5 / 4",
          fit: "contain",
          caption: "Two wood-plated final designs.",
          gallery: [
            {
              image: "images/bobby/wood-intake.jpg",
              alt: "Wood-plated Bobby with a front intake roller and dual flywheels, blue 3734 plate",
              caption: "Wood-plated design with a front intake.",
            },
            {
              image: "images/robotFTC.png",
              alt: "CAD render of the final robot with wood plates, seen from the intake side",
              caption: "Wood-plated design with top intakes.",
            },
            {
              image: "images/bobby/wood-back.jpg",
              alt: "CAD render of the final robot with wood plates, seen from the opposite side",
              caption: "Same wood design from the rear.",
            },
          ],
        },
      ],
    },
    {
      heading: "Turret module",
      blocks: [
        `I also designed a belt-driven turret system with a hooded shooter as a possible module for Bobby — a rotating turntable under a pitched hooded flywheel so the shooter could yaw independently of the drivetrain.`,
        {
          image: "images/bobby/turret-module.png",
          alt: "CAD render of a turret on a belt-driven turntable, with a hooded flywheel shooter",
          caption: "Belt-driven turret with hooded shooter.",
        },
      ],
    },

    // Still to add: what changed between the designs and why, and photos of
    // the built robot at competition.
  ],
});
