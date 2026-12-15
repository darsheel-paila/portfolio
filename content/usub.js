defineProject({
  id: "u-sub",
  category: "art-games",
  title: "Ultra u-sUB",
  summary:
    "A fun calculus minigame: to score high, answer questions correctly and as fast as you can.",
  image: "images/u-sub/gameplay.jpg",
  alt: "Ultra u-sUB gameplay: an integral on a whiteboard, with a timer, a score, and an answer box",
  status: "Completed",
  dates: "Spring 2025",
  tags: ["Game", "Unity", "Calculus"],
  facts: [
    ["Tools", "Unity"],
    ["Made for", "End-of-year AP Calculus AB project"],
  ],
  sections: [
    {
      heading: "Overview",
      blocks: [
        `A fun calculus minigame I made in Unity for my end-of-year Calculus AB project. To score high, you answer the questions correctly and as fast as you can.`,
      ],
    },
    {
      heading: "Screenshots",
      blocks: [
        {
          image: "images/u-sub/gameplay.jpg",
          alt: "Hard difficulty round: an integral on the whiteboard, timer at 09:53, score 0, Skip Answer Restart controls",
          caption:
            "In play on Hard: an integral on the whiteboard, with difficulty, timer, and score along the top.",
        },
        {
          image: "images/u-sub/editor.jpg",
          alt: "The game's round room and whiteboard in the Unity editor, showing a u-substitution integral",
          caption: "The scene in the Unity editor — the board shows a classic u-substitution integral.",
        },
      ],
    },

    // Still to add: a gameplay video.
    // { video: "images/u-sub/gameplay.mp4", caption: "..." }   (inside "Screenshots")
  ],
});
