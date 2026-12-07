export type Side = "bubbu" | "munnu";

export type Chapter = {
  id: string;
  side?: Side;
  year: string;
  title: string;
  caption: string;
  scene: string;
};

// separate lives — each row can hold Bubbu (left) and/or Munnu (right)
export type Row = { left?: Chapter; right?: Chapter };

export const rows: Row[] = [
  {
    right: {
      id: "munnu-born-2001", side: "munnu", year: "2001", scene: "vizag",
      title: "A sea-breeze baby",
      caption: "Vizag got a brand-new resident. The waves were loud. She was louder.",
    },
  },
  {
    left: {
      id: "bubbu-born-2003", side: "bubbu", year: "2003", scene: "mumbai",
      title: "Mumbai's tiny new local",
      caption: "Born where the trains never stop. Still late for everything, somehow.",
    },
  },
  {
    left: {
      id: "bubbu-school", side: "bubbu", year: "2008", scene: "cityschool",
      title: "Big city, big school bag",
      caption: "Assembly at 7:40, tiffin finished by 8:10. A legend in the making.",
    },
    right: {
      id: "munnu-school", side: "munnu", year: "2006", scene: "village",
      title: "Fields, trees, one bell",
      caption: "A little school between paddy fields. She was the topper the mangoes whispered about.",
    },
  },
  {
    right: {
      id: "munnu-10th-2017", side: "munnu", year: "2017", scene: "marks100",
      title: "One. Hundred. Percent.",
      caption: "Not a typo. The board ran out of marks to give.",
    },
  },
  {
    right: {
      id: "munnu-jee", side: "munnu", year: "2017–19", scene: "jee",
      title: "Two years of JEE",
      caption: "Books stacked like skyscrapers. Chai on the hour. Sleep? Optional.",
    },
  },
  {
    left: {
      id: "bubbu-10th-2019", side: "bubbu", year: "2019", scene: "marks986",
      title: "98.6 and a victory lap",
      caption: "Lost 1.4 marks somewhere. Still looking for them.",
    },
    right: {
      id: "munnu-iiit-kalyani-2019", side: "munnu", year: "2019", scene: "kalyani",
      title: "Hello, IIIT Kalyani",
      caption: "Packed one bag of clothes and three bags of ambition.",
    },
  },
  {
    left: {
      id: "bubbu-jee", side: "bubbu", year: "2019–21", scene: "jee",
      title: "Two years of JEE",
      caption: "Same late nights, same cold chai — two years behind someone he hadn't met yet.",
    },
    right: {
      id: "munnu-college-coding", side: "munnu", year: "2019–23", scene: "coding",
      title: "Code, coffee, repeat",
      caption: "Internships, hackathons, and bugs that only appeared at 2 a.m.",
    },
  },
  {
    left: {
      id: "bubbu-iiit-bhagalpur-2021", side: "bubbu", year: "2021", scene: "bhagalpur",
      title: "Hello, IIIT Bhagalpur",
      caption: "New hostel, new friends, a mattress thinner than his patience.",
    },
  },
  {
    left: {
      id: "bubbu-college-research", side: "bubbu", year: "2021–25", scene: "research",
      title: "Lab coat era",
      caption: "Internships, papers, and graphs that finally went up and to the right.",
    },
    right: {
      id: "munnu-bangalore-2023", side: "munnu", year: "2023", scene: "bangaloreM",
      title: "Graduate. Bengaluru. Go.",
      caption: "Degree in hand, she moved to the city of filter coffee and traffic.",
    },
  },
  {
    left: {
      id: "bubbu-bangalore-2025", side: "bubbu", year: "2025", scene: "bangaloreB",
      title: "He moves to Bengaluru too",
      caption: "Same city now. Neither of them had a clue. The universe was smirking.",
    },
  },
];

export const meeting: Chapter = {
  id: "met-gym-2025", year: "Mid 2025", scene: "gym",
  title: "Then — the gym.",
  caption:
    "A local gym in Bangalore. He was pretending to lift heavy. She was pretending not to notice. Two lines, twenty-four years long, finally touched.",
};

export const together: Chapter[] = [
  {
    id: "became-couple", year: "2025", scene: "couple",
    title: "Officially us",
    caption: "Bubbu asked. Munnu said yes. The gym lost two regulars to a lot of dosa dates.",
  },
  {
    id: "bike-trips", year: "Weekends", scene: "bike",
    title: "Bike trips",
    caption: "Wind in her hair, her chin on his shoulder, and Google Maps confidently wrong.",
  },
  {
    id: "dates", year: "Evenings", scene: "dates",
    title: "Dates under fairy lights",
    caption: "Candlelight, too much dessert, and arguing over who pays. (She wins.)",
  },
  {
    id: "badminton", year: "Game on", scene: "badminton",
    title: "Badminton rallies",
    caption: "He says he let her win. He did not let her win.",
  },
  {
    id: "table-tennis", year: "Game on", scene: "tt",
    title: "Table tennis duels",
    caption: "Fast serves, faster trash talk, the best kind of rivalry.",
  },
  {
    id: "esports", year: "Late nights", scene: "gaming",
    title: "Player 1 & Player 2",
    caption: "Two controllers, one squad, zero chance for the other team.",
  },
];

export const allChapters: Chapter[] = [
  ...rows.flatMap((r) => [r.left, r.right].filter(Boolean) as Chapter[]),
  meeting,
  ...together,
  { id: "finale-forever", year: "Forever", scene: "couple", title: "More years to come", caption: "" },
];

export const chapterById = (id: string) => allChapters.find((c) => c.id === id);
