export type Side = "bubbu" | "munnu";

export type Chapter = {
  id: string;
  side?: Side;
  year: string;
  title: string;
  caption: string;
  scene: string;
  script?: "marathi" | "telugu";
  badge?: string;
};

export type Row = { left?: Chapter; right?: Chapter; leftNote?: string; rightNote?: string };

const B = (c: Omit<Chapter, "side">): Chapter => ({ ...c, side: "bubbu" });
const M = (c: Omit<Chapter, "side">): Chapter => ({ ...c, side: "munnu" });

export const rows: Row[] = [
  {
    leftNote: "not born yet. no rush.",
    right: M({ id: "munnu-born-2001", year: "2001", scene: "vizag", script: "telugu",
      title: "A sea-breeze baby",
      caption: "Vizag got a brand-new resident. First word in Telugu, first opinion shortly after." }),
  },
  {
    left: B({ id: "bubbu-born-2003", year: "2003", scene: "mumbai", script: "marathi",
      title: "Mumbai's tiny new local",
      caption: "Born where the trains never stop. Marathi lullabies, still late for everything." }),
    rightNote: "two years old and already the boss",
  },
  {
    left: B({ id: "bubbu-strict-home", year: "2005", scene: "strictB", script: "marathi",
      title: "House rules: lights out at 9",
      caption: "Homework before cartoons. Cartoons before nothing. Dad's glasses saw everything." }),
    right: M({ id: "munnu-strict-home", year: "2004", scene: "strictM", script: "telugu",
      title: "The timetable on the wall",
      caption: "5:30 wake-up, study, more study. Amma's folded arms were a full sentence." }),
  },
  {
    left: B({ id: "bubbu-school", year: "2008", scene: "cityschool", script: "marathi",
      title: "Big city, big school bag",
      caption: "Assembly at 7:40, tiffin finished by 8:10. A legend in the making." }),
    right: M({ id: "munnu-school", year: "2006", scene: "hillschool", script: "telugu",
      title: "School days by hills % sea",
      caption: "A regular school with green hills in the background. She was the topper in school — naturally." }),
  },
  {
    leftNote: "meanwhile, still doing homework…",
    right: M({ id: "munnu-10th-2017", year: "2017", scene: "marks100",
      title: "One. Hundred. Percent.",
      caption: "Not a typo. The board ran out of marks to give." }),
  },
  {
    leftNote: "still under strict supervision",
    right: M({ id: "munnu-jee", year: "2017–19", scene: "jee",
      title: "Two years of JEE",
      caption: "Books stacked like skyscrapers. Chai on the hour. Sleep? Optional." }),
  },
  {
    left: B({ id: "bubbu-10th-2019", year: "2019", scene: "marks986",
      title: "98.6 and a victory lap",
      caption: "Lost 1.4 marks somewhere. Still looking for them." }),
    right: M({ id: "munnu-iiit-kalyani-2019", year: "2019", scene: "kalyani",
      title: "Hello, IIIT Kalyani",
      caption: "Packed one bag of clothes and three bags of ambition." }),
  },
  {
    left: B({ id: "bubbu-jee", year: "2019–21", scene: "jee",
      title: "Two years of JEE",
      caption: "Same late nights, same cold chai — two years behind someone he hadn't met yet." }),
    right: M({ id: "munnu-college-coding", year: "2019–22", scene: "coding",
      title: "Code, coffee, repeat",
      caption: "Internships, hackathons, and bugs that only appeared at 2 a.m." }),
  },
  {
    left: B({ id: "bubbu-iiit-bhagalpur-2021", year: "2021", scene: "bhagalpur",
      title: "Hello, IIIT Bhagalpur",
      caption: "New hostel, new friends, a mattress thinner than his patience." }),
    right: M({ id: "munnu-college-hobbies", year: "2020–22", scene: "mHobbies",
      title: "Sings, dances, smashes",
      caption: "Stage in the evening, badminton court at dawn, code in between. Main-character energy." }),
  },
  {
    left: B({ id: "bubbu-college-hobbies", year: "2021–25", scene: "bHobbies",
      title: "Artist who deadlifts",
      caption: "Sketchbooks, heavy barbells, and running the animation club like a tiny studio." }),
    right: M({ id: "munnu-bangalore-2023", year: "2022", scene: "ola",
      title: "Graduate. Bengaluru. Ola.",
      caption: "Degree done in 2022, straight into Business Analyst life at Ola. Cabs, charts, filter coffee." }),
  },
  {
    left: B({ id: "bubbu-college-research", year: "2022–25", scene: "research",
      title: "AI research era",
      caption: "Internships, papers, neural nets, and graphs that finally went up and to the right." }),
    right: M({ id: "munnu-swiggy-2023", year: "2023", scene: "swiggy",
      title: "Hello, Swiggy",
      caption: "Switched to the orange side. Now she knows exactly how long your biryani takes." }),
  },
  {
    left: B({ id: "bubbu-bangalore-2025", year: "Feb 2025", scene: "datasci",
      title: "Data Scientist, Bengaluru",
      caption: "Degree wrapping up, new job in the same city as her. The universe was smirking." }),
    rightNote: "busy running the show",
  },
  {
    leftNote: "lifting at the gym, unaware…",
    right: M({ id: "munnu-manager-2025", year: "Mid 2025", scene: "manager",
      title: "Promoted: Manager",
      caption: "Manager at Swiggy. Weeks later, she would meet her biggest project." }),
  },
];

export const meeting: Chapter = {
  id: "met-gym-2025", year: "Mid 2025", scene: "gym",
  title: "Then — the gym.",
  caption:
    "A local gym in Bengaluru. He was pretending to lift heavy. She was pretending not to notice. Two lines, twenty-four years long, finally touched.",
};

export const together: Chapter[] = [
  { id: "became-couple", year: "2025", scene: "couple", title: "Officially us",
    caption: "Bubbu asked. Munnu said yes. The gym lost two regulars to a lot of dosa dates." },
  { id: "bike-trips", year: "Weekends", scene: "bike", title: "Bike trips",
    caption: "Wind in her hair, her chin on his shoulder, and Google Maps confidently wrong." },
  { id: "dates", year: "Evenings", scene: "dates", title: "Dates under fairy lights",
    caption: "Candlelight, too much dessert, and arguing over who pays. (She wins.)" },
  { id: "cooking-together", year: "Sundays", scene: "cooking", title: "Our tiny kitchen",
    caption: "Dosa from her side, vada pav from his, biryani from a video. Payasam fixes everything." },
  { id: "badminton", year: "Game on", scene: "badminton", title: "Badminton rallies",
    caption: "He says he let her win. He did not let her win." },
  { id: "table-tennis", year: "Game on", scene: "tt", title: "Table tennis duels",
    caption: "Fast serves, faster trash talk, the best kind of rivalry." },
  { id: "esports", year: "Late nights", scene: "gaming", title: "Player 1 & Player 2",
    caption: "Two controllers, one squad, zero chance for the other team." },
  { id: "bubbu-mle-2025", year: "Late 2025", scene: "mle", title: "Bubbu levels up: ML Engineer",
    caption: "From analysing models to shipping them. She was the first to hear, obviously." },
  { id: "prep-applications", year: "Late 2025", scene: "prep", title: "Study buddies again",
    caption: "Two laptops, one lamp, a stack of applications. He made chai, she made the plan." },
  { id: "munnu-citi-2026", year: "Early 2026", scene: "citi", title: "Munnu: Data Scientist at Citi",
    caption: "All that prep paid off. Same title as him now, way better at presentations." },
];

export const distanceRows: Row[] = [
  {
    left: B({ id: "bubbu-nyc-2026", year: "Aug 2026", scene: "nyc",
      title: "Masters in New York",
      caption: "One suitcase, too many hoodies, and a heart that stayed in Bengaluru." }),
    right: M({ id: "munnu-bangalore-2026", year: "Aug 2026", scene: "blrLD",
      title: "Bengaluru, still home",
      caption: "Same gulmohar tree, same city — just a little too quiet without him." }),
  },
];

export const timeDiff: Chapter = {
  id: "time-difference", year: "Aug 2026 – now", scene: "clocks",
  title: "9.5 hours apart",
  caption: "His goodnight is her good morning. Somehow they always find the overlap.",
};

export const videoCalls: Chapter = {
  id: "video-calls", year: "Every day", scene: "videocall",
  title: "Across an ocean, on a screen",
  caption: "Falling asleep on call, waking up to 'did you eat?'. The distance is real; so are they.",
};

export const reunion: Chapter = {
  id: "reunion-jan-2027", year: "Jan 2027", scene: "reunion", badge: "coming soon",
  title: "Landing back into her arms",
  caption: "Winter break. One long flight, one very long hug at arrivals. Counting the sleeps.",
};

export const wedding: Chapter = {
  id: "wedding-2029", year: "Someday, 2029", scene: "pheras", badge: "a dream",
  title: "The Telugu-Marathi wedding",
  caption: "Marigolds, sacred fire, seven pheras, and both families finally agreeing on something.",
};

export const weddingMoments: Chapter[] = [
  { id: "wedding-mehendi", year: "2029", scene: "mehendi", badge: "a dream", title: "Mehendi night",
    caption: "Her hands, his initial hidden somewhere. He will take an hour to find it." },
  { id: "wedding-baraat", year: "2029", scene: "baraat", badge: "a dream", title: "The baraat",
    caption: "Dhol, fireworks, a safa slightly crooked, and an uncle dancing harder than anyone." },
  { id: "wedding-pheras", year: "2029", scene: "pheras", badge: "a dream", title: "Seven pheras",
    caption: "Around the fire, tied together, seven promises — and a lifetime more." },
];

export const finale: Chapter = { id: "finale-forever", year: "Forever", scene: "couple", title: "The next chapter", caption: "" };

export const allChapters: Chapter[] = [
  ...rows.flatMap((r) => [r.left, r.right].filter(Boolean) as Chapter[]),
  meeting,
  ...together,
  ...distanceRows.flatMap((r) => [r.left, r.right].filter(Boolean) as Chapter[]),
  timeDiff,
  videoCalls,
  reunion,
  ...weddingMoments,
  wedding,
  finale,
];

export const chapterById = (id: string) => allChapters.find((c) => c.id === id);
