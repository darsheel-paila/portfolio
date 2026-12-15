defineProject({
  id: "scout",
  title: "S.C.O.U.T",
  summary:
    "A 2-axis robot dog built in CAD and driven using Arduino, a custom PCB to handle high current draw, servos, and mechanical linkages.",
  image: "images/scout.png",
  alt: "CAD render of the S.C.O.U.T quadruped robot",
  status: "In progress",
  dates: "Jul 2025 – present",
  updated: "Dec 2026",
  tags: ["Robotics", "Electronics", "CAD"],
  facts: [
    ["Name", "Self-Controlled Operational Utility Trotter"],
    ["Role", "Independent project"],
    ["Tools", "Onshape, Arduino Uno, custom PCB"],
    ["Inspiration", "MIT's Cheetah"],
  ],
  stats: [
    { value: "4", label: "legs, each with 2 axes" },
    { value: "8", label: "MG996R servos" },
    { value: "2", label: "design iterations" },
  ],
  sections: [
    {
      heading: "Overview",
      blocks: [
        `S.C.O.U.T. (Self-Controlled Operational Utility Trotter) is a quadruped robot I designed independently, inspired by MIT's Cheetah. It has gone through two iterations so far.`,
      ],
    },
    {
      heading: "Iteration 1",
      blocks: [
        `The chassis of the first iteration turned out to be too heavy. That led me to work through the torque calculations on my whiteboard.`,
        {
          image: "images/scout/iteration-1.jpg",
          alt: "The first S.C.O.U.T. prototype on a table, wired to an Arduino, with a cat sniffing it",
          caption: "Iteration 1, under inspection.",
        },
      ],
    },
    {
      heading: "Iteration 2",
      blocks: [
        {
          ratio: "3 / 4",
          gallery: [
            {
              image: "images/scout/iteration-2-leg.jpg",
              alt: "A 3D-printed leg and its linkage for the second iteration",
              caption: "Leg for iteration 2.",
            },
            {
              image: "images/scout/iteration-2-chassis.jpg",
              alt: "The second-iteration chassis with servos mounted at its corners",
              caption: "Chassis for iteration 2.",
            },
          ],
        },
      ],
    },
    {
      heading: "Legs and linkages",
      blocks: [
        `Each leg moves on two axes. I modeled the linkage geometry in Onshape, and MG996R servos drive the legs through mechanical linkages.`,
        {
          image: "images/scout.png",
          alt: "CAD render of S.C.O.U.T showing the body, servos, and leg linkages",
          caption: "S.C.O.U.T. in CAD.",
        },
      ],
    },
    {
      heading: "Electronics",
      blocks: [
        `An Arduino Uno commands the servos through a PCA9685 servo controller. Servos draw a lot of current, so I designed a custom PCB to handle the high current draw — starting with a simple servo-power board and iterating to a PCA9685 breakout shaped around the chassis.`,
        {
          image: "images/scout/pcb-initial-schematic.png",
          alt: "Initial green PCB layout with eight servo headers, a bulk capacitor, and power input",
          caption:
            "Initial board (schematic / layout view): eight servo headers, a shared power bus, and a bulk capacitor.",
        },
        {
          image: "images/PCB.png",
          alt: "Early layout of the custom servo power PCB with dimensioned outline",
          caption:
            "An earlier routing pass of the same idea: signal headers above, power and capacitor on the right.",
        },
        {
          ratio: "16 / 10",
          fit: "contain",
          caption: "Final PCA9685 board — layout and 3D.",
          gallery: [
            {
              image: "images/scout/pcb-final-layout.png",
              alt: "Final PCB layout for a PCA9685 16-channel PWM board with servo headers and I2C pads",
              caption: "Final layout.",
            },
            {
              image: "images/scout/pcb-final-3d.png",
              alt: "3D render of the finished dark-blue PCA9685 servo driver PCB",
              caption: "Final board in 3D.",
            },
          ],
        },
      ],
    },

    // Sections to write next. Uncomment one, fill it in, and it shows up
    // on the page and in the "On this page" list automatically.
    //
    // Still to add inside "Iteration 1" and "Iteration 2" above: the whiteboard
    // torque calculations (photo + numbers) and what changed between versions.
    //
    // { heading: "Linkage geometry", blocks: [`Sketches, ranges of motion, torque.`] },
    // { heading: "Firmware and gait", blocks: [`How the Arduino sequences the legs.`] },
    // { heading: "Testing", blocks: [{ video: "images/scout/walk.mp4", caption: "..." }] },
  ],
});
