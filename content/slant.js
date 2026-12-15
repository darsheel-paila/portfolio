defineProject({
  id: "slant",
  category: "art-games",
  title: "Slant",
  summary:
    "An endless runner inspired by the popular game Slope, with procedurally spawned obstacles, ramps, and modules.",
  image: "images/slant/obstacles.png",
  alt: "Slant gameplay: a red ball rolling toward orange block obstacles",
  status: "Completed",
  dates: "Spring 2026",
  tags: ["Game", "Unity"],
  facts: [
    ["Tools", "Unity"],
    ["Made for", "AP Computer Science Principles Create Performance Task"],
  ],
  sections: [
    {
      heading: "Overview",
      blocks: [
        `Inspired by the popular game Slope, I developed an endless runner with procedural obstacle, ramp, and module spawning. I built it in Unity for my AP Computer Science Principles Create Performance Task.`,
      ],
    },
    {
      heading: "Gameplay",
      blocks: [
        {
          ratio: "16 / 9",
          caption: "The score counts up at the top of the screen as the ball rolls.",
          gallery: [
            {
              image: "images/slant/track.png",
              alt: "A red ball on a narrow stretch of track, with a score of 12",
              caption: "A narrow stretch of track.",
            },
            {
              image: "images/slant/obstacles.png",
              alt: "A red ball approaching three orange blocks, with a score of 19",
              caption: "Block obstacles.",
            },
            {
              image: "images/slant/ramp.png",
              alt: "A red ball approaching a curved ramp, with a score of 8",
              caption: "A ramp module.",
            },
          ],
        },
      ],
    },

    // Still to add: a gameplay video and how the spawning works.
    //
    // { video: "images/slant/gameplay.mp4", caption: "..." }   (inside "Gameplay")
    // { heading: "Procedural spawning", blocks: [`How obstacles, ramps, and modules are generated.`] },
  ],
});
