// Sample index — a small, hand-written corpus so the ranking logic
// has something real to score against. `callNumber` is a lightly
// Dewey-flavored tag used purely for the card-catalog visual motif;
// it has no bearing on the actual search ranking.

const CORPUS = [
  {
    id: 1,
    title: "How the solar system formed",
    url: "mygoogle.example/astro/solar-system",
    date: "2024-11-02",
    category: "astronomy",
    callNumber: "520.1",
    content: "The solar system formed roughly 4.6 billion years ago from a giant cloud of gas and dust. Gravity pulled material together to form the sun, then leftover debris clumped into planets, moons, and asteroids orbiting in the same flattened disk."
  },
  {
    id: 2,
    title: "A beginner's guide to space telescopes",
    url: "mygoogle.example/astro/telescopes",
    date: "2025-03-14",
    category: "astronomy",
    callNumber: "522.2",
    content: "Space telescopes like Hubble and James Webb orbit above Earth's atmosphere, letting astronomers capture sharp images of distant galaxies, nebulae, and exoplanets without atmospheric distortion blurring the light."
  },
  {
    id: 3,
    title: "Python for beginners: variables and loops",
    url: "mygoogle.example/code/python-basics",
    date: "2025-01-08",
    category: "computing",
    callNumber: "005.1",
    content: "Python is a readable programming language popular for beginners. This guide covers variables, for loops, and while loops, plus common mistakes new programmers make when learning to write their first python scripts."
  },
  {
    id: 4,
    title: "Why python is popular for data science",
    url: "mygoogle.example/code/python-data-science",
    date: "2024-09-21",
    category: "computing",
    callNumber: "005.7",
    content: "Python's simple syntax and libraries like pandas and numpy make it a favorite for data science. Its large ecosystem lets analysts clean data, build models, and visualize results without switching languages."
  },
  {
    id: 5,
    title: "Classic sourdough bread recipe",
    url: "mygoogle.example/food/sourdough-recipe",
    date: "2025-02-19",
    category: "cooking",
    callNumber: "641.8",
    content: "This sourdough bread recipe uses a live starter, a long cold fermentation, and a hot dutch oven bake to get a crisp crust and open, chewy crumb. Patience matters more than precision here."
  },
  {
    id: 6,
    title: "Troubleshooting a sluggish sourdough starter",
    url: "mygoogle.example/food/starter-troubleshooting",
    date: "2024-07-30",
    category: "cooking",
    callNumber: "641.5",
    content: "If your sourdough starter isn't rising, check its temperature, feeding ratio, and flour freshness. A sluggish starter often just needs warmer surroundings and more frequent feeding before it's ready to bake bread."
  },
  {
    id: 7,
    title: "Daily life in ancient Rome",
    url: "mygoogle.example/history/rome-daily-life",
    date: "2023-12-05",
    category: "history",
    callNumber: "937.6",
    content: "Daily life in ancient Rome varied widely by class. Wealthy citizens managed households and estates, while the poor crowded into apartment blocks, relying on public baths, markets, and free grain distributions."
  },
  {
    id: 8,
    title: "The fall of the Roman Empire, explained",
    url: "mygoogle.example/history/rome-fall",
    date: "2024-04-17",
    category: "history",
    callNumber: "937.9",
    content: "Historians point to economic troubles, military overspending, and repeated invasions as causes behind Rome's decline. The western empire finally collapsed in 476 CE, though Roman culture influenced Europe for centuries after."
  },
  {
    id: 9,
    title: "How marathon training plans are structured",
    url: "mygoogle.example/sports/marathon-training",
    date: "2025-05-01",
    category: "sports",
    callNumber: "796.4",
    content: "A typical marathon training plan spans 16 to 20 weeks, gradually increasing weekly mileage with a long run each week, rest days for recovery, and a taper before race day to arrive fresh."
  },
  {
    id: 10,
    title: "Basic guitar chords for beginners",
    url: "mygoogle.example/music/guitar-chords",
    date: "2024-08-11",
    category: "music",
    callNumber: "787.6",
    content: "Learning open chords like G, C, D, and E minor gives beginners enough vocabulary to play hundreds of songs. Practicing smooth transitions between chords matters more than speed at first."
  },
  {
    id: 11,
    title: "Composting kitchen scraps at home",
    url: "mygoogle.example/garden/composting-basics",
    date: "2025-04-22",
    category: "gardening",
    callNumber: "635.9",
    content: "Home composting turns kitchen scraps and yard waste into rich soil. Balancing green nitrogen-rich scraps with brown carbon-rich material like dry leaves keeps the pile from smelling and speeds decomposition."
  },
  {
    id: 12,
    title: "Understanding compound interest",
    url: "mygoogle.example/finance/compound-interest",
    date: "2024-10-09",
    category: "finance",
    callNumber: "332.6",
    content: "Compound interest grows savings faster than simple interest because earned interest itself starts earning interest. Starting early, even with small amounts, makes a large difference over decades of saving."
  },
  {
    id: 13,
    title: "Reading a birth chart: the basics",
    url: "mygoogle.example/astro/birth-chart-basics",
    date: "2024-06-12",
    category: "astrology",
    callNumber: "133.5",
    content: "A birth chart maps where the sun, moon, and planets sat at the moment you were born. Astrologers read the positions and angles between them as a symbolic sketch of personality and timing, distinct from the science of astronomy."
  },
  {
    id: 14,
    title: "Why sourdough tastes tangier than yeasted bread",
    url: "mygoogle.example/food/sourdough-tang-science",
    date: "2025-06-03",
    category: "cooking",
    callNumber: "641.3",
    content: "Sourdough's tang comes from acetic and lactic acid produced by wild yeast and bacteria during a long, cool fermentation. Yeasted bread rises fast with commercial yeast alone, so it never builds the same acidity."
  }
];
