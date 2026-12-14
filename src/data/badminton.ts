import badmintonCanadaLogo from "@/assets/badminton_canada_logo.png";
import badmintonCanadaOnDark from "@/assets/badminton_canada_logo_ondark.png";
import bwfLogo from "@/assets/bwf_logo.png";
import panAmLogo from "@/assets/badminton_panam_logo.png";
import panAmOnDark from "@/assets/badminton_panam_logo_ondark.png";
import photo1 from "@/assets/badminton_photo_1.jpg";
import photo2 from "@/assets/badminton_photo_2.jpg";

export const MEDALS = {
  Gold: {
    "Men's Singles": [
      "2024 YONEX Québec Open",
      "2023 YONEX Québec U23 & Junior Elite",
      "2023 YONEX Manitoba U23 & Junior Elite",
      "2023 YONEX Atlantic Junior Elite",
      "2023 YONEX Québec Junior Elite",
      "2022 YONEX Québec U23 and Junior Elite",
      "2022 YONEX Prairie Junior Elite",
      "2022 YONEX Québec Junior Elite #2",
      "2021 YONEX Prairie Junior Elite #2",
      "2020 Yonex Ontario Junior Elite",
      "2020 Yonex BC Junior Elite",
    ],
    "Men's Doubles": [
      "2026 YONEX Canadian University College Championships - Individual Event",
      "2024 YONEX Canadian U23 & Junior Badminton Championships",
      "2023 YONEX Alberta Junior Elite",
      "2023 YONEX Québec U23 & Junior Elite",
      "2023 YONEX Manitoba U23 & Junior Elite",
      "2023 YONEX Québec Junior Elite",
      "2022 YONEX Canadian Junior U17/U19/U23 Badminton Championships",
      "2022 YONEX Québec Junior Elite #2",
      "2022 YONEX BC Junior Elite",
      "2021 YONEX Alberta Junior Elite",
      "2021 YONEX Prairie Junior Elite #1",
      "2020 Yonex Ontario Junior Elite",
      "2020 Yonex Quebec Junior Elite",
      "2019 Yonex Atlantic Junior Elite",
      "2019 YONEX Alberta Junior Elite",
      "2018 Yonex U11 & U13 Junior Development Team Qualifier",
    ],
    "Mixed Doubles": [
      "2024 YONEX Québec Open",
      "2023 YONEX Atlantic Junior Elite",
      "2022 YONEX Prairie Junior Elite",
      "2022 YONEX Québec Junior Elite #2",
      "2022 YONEX BC Junior Elite",
      "2021 YONEX Alberta Junior Elite",
      "2021 YONEX Prairie Junior Elite #1",
      "2020 Yonex Ontario Junior Elite",
      "2020 Yonex BC Junior Elite",
      "2020 Yonex Quebec Junior Elite",
    ],
  },
  Silver: {
    "Men's Singles": [
      "2025 YONEX Ontario Open",
      "2024 YONEX Canadian U23 & Junior Badminton Championships",
      "2024 YONEX Québec Junior Elite",
      "2023 YONEX Alberta Junior Elite",
      "2023 YONEX Canadian U23 & Junior Badminton Championships",
      "2022 YONEX Alberta U23 & Junior Elite",
      "2022 YONEX Canadian Junior U17/U19/U23 Badminton Championships",
      "2022 YONEX Ontario Junior Elite",
      "2021 YONEX Alberta Junior Elite",
      "2020 Yonex Quebec Junior Elite",
      "2019 Yonex Atlantic Junior Elite",
      "2019 YONEX Alberta Junior Elite",
      "2019 Yonex Prairie Junior Elite",
    ],
    "Men's Doubles": [
      "2025 YONEX Canadian Senior and Para Championships",
      "2023 YONEX Atlantic Junior Elite",
      "2023 YONEX BC Junior Elite",
      "2022 YONEX Alberta U23 & Junior Elite",
      "2022 YONEX Prairie Junior Elite",
      "2021 YONEX Quebec Junior Elite #1",
      "2020 Yonex BC Junior Elite",
      "2019 Yonex Prairie Junior Elite",
      "2019 Yonex Ontario Junior Elite",
      "2018 Yonex U11 & U13 Junior Development Team Qualifier",
    ],
    "Mixed Doubles": [
      "2022 YONEX Québec U23 and Junior Elite",
      "2022 YONEX Canadian Junior U17/U19/U23 Badminton Championships",
      "2021 YONEX Quebec Junior Elite #1",
      "2019 Yonex Atlantic Junior Elite",
      "2019 YONEX Alberta Junior Elite",
      "2018 Yonex U11 & U13 Junior Development Team Qualifier",
    ],
  },
} as const;

export const GOLD_COUNT = Object.values(MEDALS.Gold).reduce(
  (count, events) => count + events.length,
  0,
);

export const HONOURS = [
  {
    year: "2023-2024",
    label: "BWF World Junior Championships",
    detail: "Representative",
    profile: "https://bwfbadminton.com/player/85930/michael-ji",
    logo: bwfLogo,
    alt: "Badminton World Federation",
  },
  {
    year: "2018-2026",
    label: `${GOLD_COUNT}x National Circuit Champion`,
    detail: "Singles · Doubles · Mixed",
    profile:
      "https://badmintoncanada.tournamentsoftware.com/player-profile/d8a15eb7-78bf-4665-970a-5a3a24855db7",
    logo: badmintonCanadaLogo,
    logoOnDark: badmintonCanadaOnDark,
    alt: "Badminton Canada",
    results: true,
  },
  {
    year: "2018-2024",
    label: "Junior National Team",
    detail: "Canada",
    alt: "Canada",
  },
  {
    year: "2018, 2022, 2023, 2024",
    label: "Badminton Pan Am Championships",
    detail: "",
    logo: panAmLogo,
    logoOnDark: panAmOnDark,
    alt: "Badminton Pan America",
  },
] as const;

export type Metal = keyof typeof MEDALS;
export type MedalEvent = keyof typeof MEDALS.Gold;
export const METALS = Object.keys(MEDALS) as Metal[];
export const EVENTS = Object.keys(MEDALS.Gold) as MedalEvent[];

/** Each medal tournament's start date, from the Badminton Canada player
    profile (badmintoncanada.tournamentsoftware.com). Keyed by the exact title
    used in MEDALS; a new medal needs its date added here. */
const TOURNAMENT_DATES: Record<string, string> = {
  "2018 Yonex U11 & U13 Junior Development Team Qualifier": "2018-03-09",
  "2019 Yonex Ontario Junior Elite": "2019-03-15",
  "2019 Yonex Prairie Junior Elite": "2019-09-20",
  "2019 YONEX Alberta Junior Elite": "2019-10-18",
  "2019 Yonex Atlantic Junior Elite": "2019-11-29",
  "2020 Yonex Quebec Junior Elite": "2020-01-10",
  "2020 Yonex BC Junior Elite": "2020-02-07",
  "2020 Yonex Ontario Junior Elite": "2020-03-13",
  "2021 YONEX Quebec Junior Elite #1": "2021-09-24",
  "2021 YONEX Prairie Junior Elite #1": "2021-10-15",
  "2021 YONEX Alberta Junior Elite": "2021-11-12",
  "2021 YONEX Prairie Junior Elite #2": "2021-12-03",
  "2022 YONEX BC Junior Elite": "2022-03-04",
  "2022 YONEX Québec Junior Elite #2": "2022-05-06",
  "2022 YONEX Ontario Junior Elite": "2022-05-20",
  "2022 YONEX Canadian Junior U17/U19/U23 Badminton Championships": "2022-07-07",
  "2022 YONEX Prairie Junior Elite": "2022-10-14",
  "2022 YONEX Québec U23 and Junior Elite": "2022-11-04",
  "2022 YONEX Alberta U23 & Junior Elite": "2022-11-25",
  "2023 YONEX Québec Junior Elite": "2023-01-13",
  "2023 YONEX BC Junior Elite": "2023-02-10",
  "2023 YONEX Canadian U23 & Junior Badminton Championships": "2023-05-22",
  "2023 YONEX Atlantic Junior Elite": "2023-09-15",
  "2023 YONEX Manitoba U23 & Junior Elite": "2023-10-13",
  "2023 YONEX Québec U23 & Junior Elite": "2023-10-27",
  "2023 YONEX Alberta Junior Elite": "2023-11-24",
  "2024 YONEX Québec Junior Elite": "2024-01-12",
  "2024 YONEX Canadian U23 & Junior Badminton Championships": "2024-05-13",
  "2024 YONEX Québec Open": "2024-11-01",
  "2025 YONEX Ontario Open": "2025-01-03",
  "2025 YONEX Canadian Senior and Para Championships": "2025-05-14",
  "2026 YONEX Canadian University College Championships - Individual Event": "2026-03-19",
};

/** A season runs September to August: "2023-2024". */
export const seasonOf = (date: string) => {
  const year = Number(date.slice(0, 4));
  const start = Number(date.slice(5, 7)) >= 9 ? year : year - 1;
  return `${start}-${start + 1}`;
};

export type SeasonMedal = {
  metal: Metal;
  event: MedalEvent;
  tournament: string;
  date: string;
};

const ALL_MEDALS: SeasonMedal[] = METALS.flatMap((metal) =>
  EVENTS.flatMap((event) =>
    MEDALS[metal][event].map((tournament) => ({
      metal,
      event,
      tournament,
      date: TOURNAMENT_DATES[tournament],
    })),
  ),
);
console.assert(
  ALL_MEDALS.every((m) => m.date),
  "Every medal tournament needs a date in TOURNAMENT_DATES",
);

/** Every season with a medal in it, from the first, oldest first. Seasons
    without one (2020-2021 had no national events) are left out. */
export const SEASONS = [...new Set(ALL_MEDALS.map((m) => seasonOf(m.date)))]
  .sort()
  .map((season) => ({
    season,
    medals: ALL_MEDALS.filter((m) => seasonOf(m.date) === season).sort((a, b) =>
      a.date.localeCompare(b.date),
    ),
  }));

/** Match videos, shown under their season ("2023-2024", September to
    August) in the order listed. `youtubeId` is the part after "v=" in a
    YouTube link (or after "youtu.be/"). */
export type Match = {
  title: string;
  season: string;
  event?: string;
  year?: number;
  youtubeId: string;
};
export const MATCHES: Match[] = [
  // 2024 YONEX Québec Open, Québec City, from 1 Nov 2024.
  { title: "Michael/Chloe vs Mathieu/Emma", season: "2024-2025", event: "Québec", year: 2024, youtubeId: "yL51zu-ztaA" },
  { title: "Michael vs Charles-Alexandre", season: "2024-2025", event: "Québec", year: 2024, youtubeId: "Dw9Se_I-Ii0" },
  // 2023 YONEX Atlantic Junior Elite, Moncton, from 15 Sep 2023.
  { title: "Michael vs Asher", season: "2023-2024", event: "Moncton", year: 2023, youtubeId: "jNvE5WcOdLw" },
  // 2023 YONEX Manitoba U23 & Junior Elite, Winnipeg, from 13 Oct 2023.
  { title: "Michael vs Oliver", season: "2023-2024", event: "Winnipeg", year: 2023, youtubeId: "09isHjjcpGw" },
  // 2023 YONEX Atlantic Junior Elite, Moncton, from 15 Sep 2023.
  { title: "Michael/Emily vs Raymond/Allison", season: "2023-2024", event: "Moncton", year: 2023, youtubeId: "9sieen59cFA" },
  // 2022 YONEX Québec U23 and Junior Elite, Québec, from 4 Nov 2022.
  { title: "Michael vs Kevin", season: "2022-2023", event: "Québec", year: 2022, youtubeId: "Nfp8ONTXtow" },
  // 2023 YONEX Québec Junior Elite, Gatineau, from 13 Jan 2023.
  {
    title: "Michael Ji vs. Timothy Lock",
    season: "2022-2023",
    event: "Gatineau",
    year: 2023,
    youtubeId: "OZj-xap1E5c",
  },
  { title: "Michael/Rayce vs Kevin/Timothy", season: "2022-2023", event: "Gatineau", year: 2023, youtubeId: "8dqdiSR8IkU" },
  // XXX Pan Am Junior Championships, Santo Domingo, July 2022.
  {
    title: "Michael vs Asher",
    season: "2021-2022",
    event: "Pan Am Championships",
    year: 2022,
    youtubeId: "Xl4-PqR4UQM",
  },
];

/** Badminton photos. One with a `season` shows in that season of the record;
    one without shows in the photo row under it. */
export type Photo = { src: string; alt: string; season?: string; caption?: string };
export const PHOTOS: Photo[] = [
  {
    src: photo1,
    alt: "Michael Ji jumping for an overhead shot at OUA 2025",
    season: "2024-2025",
    caption: "OUA 2025",
  },
  { src: photo2, alt: "Michael Ji jumping for an overhead shot in a badminton match" },
];
