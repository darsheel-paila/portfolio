defineProject({
  id: "space-game",
  category: "art-games",
  title: "Space survival game",
  summary:
    "A space take on the survival game Raft, with 3D assets I modeled myself and my own mining and interactive inventory systems.",
  image: "images/space-game/asteroid-2.jpg",
  alt: "First-person view of an asteroid field above a planet, with a handheld tool in the foreground",
  status: "Completed",
  dates: "Summer 2025",
  tags: ["Game", "3D modeling"],
  sections: [
    {
      heading: "Overview",
      blocks: [
        `The summer after freshman year, I made a game inspired by Raft, set in space.

        I custom-modeled the game's 3D assets and built a mining system and an interactive inventory system using custom constructors and methods.`,
      ],
    },
    {
      heading: "Screenshots",
      blocks: [
        {
          ratio: "16 / 9",
          caption: "First-person views of asteroids above the planet, with the handheld tool in the foreground.",
          gallery: [
            {
              image: "images/space-game/asteroid-2.jpg",
              alt: "A brown asteroid in the crosshair, with smaller asteroids behind it",
            },
            {
              image: "images/space-game/asteroid-1.jpg",
              alt: "A dark asteroid in the crosshair, with the planet's horizon behind it",
            },
          ],
        },
      ],
    },

    // Still to add: a gameplay video, the 3D assets on their own, and how the
    // mining and inventory code is structured.
    //
    // { heading: "3D assets", blocks: [{ gallery: [{ image: "images/space-game/asset-1.png", alt: "..." }] }] },
    // { heading: "Mining and inventory", blocks: [`The constructors and methods behind them.`] },
  ],
});
