// ─────────────────────────────────────────────────────────────
//  Site content lives here. Edit this file to update the site —
//  no need to touch any of the page code.
//
//  In any text below, **double stars** make bold and *single
//  stars* make italics, just like the Discord posts.
// ─────────────────────────────────────────────────────────────

import { FaDiscord, FaGithub } from "react-icons/fa";

import grandSiege from "../assets/boxart/grand-siege.jpg";
import assassinTraining from "../assets/boxart/assassin-training.jpg";
import riderRevolution from "../assets/boxart/rider-revolution.jpg";
import maplestory from "../assets/boxart/maplestory.jpg";
import sonipro from "../assets/boxart/sonipro.jpg";

import roleLead from "../assets/roles/role_lead.png";
import roleTranslator from "../assets/roles/role_translator.png";
import roleEditor from "../assets/roles/role_editor.png";
import roleQc from "../assets/roles/role_qc.png";
import roleRomhacker from "../assets/roles/role_romhacker.png";
import roleArtist from "../assets/roles/role_artist.png";
import roleTester from "../assets/roles/role_tester.png";

// ── Links ────────────────────────────────────────────────────
// Paste the Discord invite here (e.g. "https://discord.gg/abc123").
// While it's empty, Discord buttons say "Invite coming soon".
export const discordInvite = "https://discord.gg/6YBCDmNnze";

// Shown in the header and footer.
// Links with an empty `url` are hidden.
export const socials = [
  {
    name: "Discord",
    handle: "StupidRobot Translations",
    url: discordInvite,
    Icon: FaDiscord,
  },
  {
    name: "GitHub",
    handle: "magi-ky",
    url: "",
    Icon: FaGithub,
  },
];

// ── Projects ─────────────────────────────────────────────────
// One entry per game. The order here is the order on the site.
//
// status:  "planning" | "translating" | "testing" | "released"
// progress: `pct` is 0–100. Leave `pct` out to show just a label
//           (used for Testing, which has no percentage).
// download: set to the patch's download link once it's out.
export const projects = [
  {
    slug: "maplestory",
    title: "MapleStory: The Girl of Destiny",
    jpTitle: "メイプルストーリー 運命の少女",
    released: "April 24, 2014 (Japan)",
    developer: "NEXON Korea / SEGA (Japan)",
    titleId: "0004000000111600",
    boxart: maplestory,
    status: "testing",
    statusText: "Translation complete, final testing",
    tagline: "A side-scrolling action RPG set in the Maple World.",
    about:
      "*MapleStory: The Girl of Destiny* brings the world of MapleStory to the 3DS as a single-player side-scrolling action RPG. Play as a young Battle Mage, travel through familiar places like Edelstein, Ariant, Magatia and Leafre, battle monsters, level up your skills, and uncover the story of a girl whose fate is tied to the Maple World.",
    patchInfo:
      "The translation stays faithful to the original script, using official Global MapleStory names wherever they exist and romanizing names for characters unique to this game. Text is fitted to the game's dialogue boxes and on-screen character limits.",
    progress: [
      {
        label: "Translation",
        pct: 100,
        note: "All menus, items, skills, quests, achievements and maps, plus the full story (~2,900 unique lines across all 14 chapters).",
      },
      {
        label: "Textures",
        pct: 95,
        note: "58 of 61 images done, including all 27 Help pages. 2 small images remain and one in-game logo is kept as-is.",
      },
      {
        label: "Testing",
        text: "In progress",
        note: "Menus and boot screens checked on hardware; story playthrough ongoing.",
      },
    ],
    resources: [
      {
        label: "MapleStory Wiki",
        url: "https://maplestorywiki.net/w/MapleStory:_The_Girl_of_Destiny",
      },
    ],
    download: null,
  },
  {
    slug: "rider-revolution",
    title: "All Kamen Rider: Rider Revolution",
    jpTitle: "オール仮面ライダー ライダーレボリューション",
    released: "December 1, 2016 (Japan)",
    developer: "Bandai Namco Entertainment",
    titleId: "000400000019CD00",
    needsUpdate: "v2.2.0",
    boxart: riderRevolution,
    status: "translating",
    statusText: "Translation and graphics essentially complete",
    tagline: "Kamen Riders from across the franchise in one big crossover.",
    about:
      "*All Kamen Rider: Rider Revolution* is an action game featuring Kamen Riders from across the franchise. Fight through stages, unlock Riders, and enjoy a crossover packed with characters and references for Kamen Rider fans.",
    patchInfo:
      "Built for the **v2.2.0 update**, which must be installed. Official English Kamen Rider names are used throughout, written in simple language to match the original's kid-friendly tone.",
    progress: [
      {
        label: "Translation",
        pct: 99,
        note: "All 1,103 menu and system strings and all story and talk scenes (6,400+ lines). Only the staff credits remain.",
      },
      {
        label: "Textures",
        pct: 100,
        note: "136 of 140 images redrawn in English. The other 4 are the title logo and images already in English.",
      },
      { label: "Testing", text: "Not started yet" },
    ],
    resources: [
      {
        label: "Kamen Rider Wiki",
        url: "https://kamenrider.fandom.com/wiki/All_Kamen_Rider:_Rider_Revolution",
      },
    ],
    download: null,
  },
  {
    slug: "grand-siege",
    title: "Assassination Classroom: Grand Siege on Koro-sensei",
    jpTitle: "暗殺教室 殺せんせー大包囲網!!",
    released: "March 12, 2015 (Japan)",
    developer: "Bandai Namco Games",
    titleId: "0004000000152900",
    boxart: grandSiege,
    status: "translating",
    statusText: "Base game text complete, polishing graphics",
    tagline: "Team up with Class 3-E to take down your tentacled teacher.",
    about:
      "*Assassination Classroom: Grand Siege on Koro-sensei* is an action game based on the hit manga and anime. Join the students of Class 3-E as they team up, plan their attacks, and try to take down their tentacled, super-fast teacher before the year runs out.",
    patchInfo:
      "The game's font has been adjusted so English letters are properly spaced, and text is wrapped to fit the dialogue boxes instead of running off-screen. DLC can't be patched this way, so DLC support will come as a separate download later.",
    progress: [
      {
        label: "Translation",
        pct: 98,
        note: "All 4,800 base-game lines (menus, missions, battle callouts, help, story and character talk). The DLC mission text (96 lines) is still to do.",
      },
      {
        label: "Textures",
        pct: 50,
        note: "25 of 51 images done and rebuilt at higher quality. The 26 in-game manual pages are not started.",
      },
      { label: "Testing", text: "Not started yet" },
    ],
    resources: [
      {
        label: "Wikipedia",
        url: "https://en.wikipedia.org/wiki/Assassination_Classroom:_Grand_Siege_on_Koro-sensei",
      },
    ],
    download: null,
  },
  {
    slug: "sonipro",
    title: "SoniPro: Super Sonico in Production",
    jpTitle: "ソニプロ",
    released: "July 31, 2014 (Japan)",
    developer: "Imageepoch / 5pb. (scenario supervised by Nitroplus)",
    titleId: "00040000000FA600",
    boxart: sonipro,
    status: "translating",
    statusText: "Story translation in progress",
    tagline: "Produce Super Sonico from newcomer to star.",
    about:
      "*SoniPro: Super Sonico in Production* is an idol-producing game starring Nitroplus mascot Super Sonico. Manage her schedule, pick her outfits, take on jobs and live performances, and guide her career from newcomer to star.",
    patchInfo:
      "A few Japanese words the story scripts use internally (locations, pose and costume names) are left as-is for now so scenes don't break. These will be handled alongside the story translation.",
    progress: [
      {
        label: "Translation",
        pct: 40,
        note: "Menus, system text, items and costumes complete. Story at 9,550 of 23,850 lines (main story ~86%), with side stories, mail and challenges to follow.",
      },
      {
        label: "Textures",
        pct: 92,
        note: "117 of 127 images redrawn in English.",
      },
      {
        label: "Testing",
        text: "In progress",
        note: "Prologue confirmed working on hardware.",
      },
    ],
    resources: [
      {
        label: "The Cutting Room Floor",
        url: "https://tcrf.net/SoniPro:_Super_Sonico_in_Production",
      },
    ],
    download: null,
  },
  {
    slug: "assassin-training",
    title: "Assassination Classroom: Assassin Training Program",
    jpTitle: "暗殺教室 アサシン育成計画!!",
    released: "March 24, 2016 (Japan)",
    developer: "Bandai Namco Entertainment",
    titleId: "000400000017D700",
    boxart: assassinTraining,
    status: "translating",
    statusText: "Menus complete, story next",
    tagline: "Create your own student and train them into an assassin.",
    about:
      "*Assassination Classroom: Assassin Training Program* is the sequel to *Grand Siege on Koro-sensei*. Create your own student, join Class 3-E, and train them into a skilled assassin. Take on school events, exams and assassination attempts on Koro-sensei across the school year, from your first day to graduation.",
    patchInfo:
      "Built on our *Grand Siege* patch: the same font fix for properly spaced English, the same text wrapping, and the same character names and terms, so both games read consistently. DLC can't be patched this way, so DLC support will come as a separate download later.",
    progress: [
      {
        label: "Translation",
        pct: 16,
        note: "All menus, mission names, help pages and battle callouts (about 2,700 of 11,900 unique lines). The story and event scripts are next.",
      },
      {
        label: "Textures",
        pct: 0,
        note: "109 images with Japanese text identified and exported for editing.",
      },
      { label: "Testing", text: "Not started yet" },
    ],
    resources: [
      {
        label: "Famitsu (Japanese)",
        url: "https://www.famitsu.com/news/201601/15097051.html",
      },
    ],
    download: null,
  },
];

export const statusLabels = {
  planning: "Planning",
  translating: "In progress",
  testing: "Final testing",
  released: "Released",
};

export const findProject = (slug) => projects.find((p) => p.slug === slug);

// Overall progress for a project card: the average of its percentages.
export const overallPct = (project) => {
  const pcts = project.progress.filter((p) => typeof p.pct === "number");
  if (!pcts.length) return 0;
  return Math.round(pcts.reduce((sum, p) => sum + p.pct, 0) / pcts.length);
};

// ── Updates ──────────────────────────────────────────────────
// Progress posts. Newest first is automatic, so add new ones anywhere.
// `project` is a project's `slug` from above.
export const updates = [
  {
    date: "2026-11-13",
    project: "maplestory",
    whatsNew: [
      "**The in-game Help manual is in English:** all 27 Help pages are redrawn, using the same wording as the game's translated help text.",
      "**Pause menu buttons rebuilt:** they're redrawn cleanly from the originals, with no leftover Japanese and the icon art untouched.",
      "**Boot screen confirmed on hardware:** the StupidRobot logo plays first, then NEXON and Nintendo.",
    ],
    next: "The last two images and a full story playthrough. A release is getting close!",
  },
  {
    date: "2026-11-13",
    project: "sonipro",
    whatsNew: [
      "**The story is underway:** over **9,500 lines** of story are translated, covering about 86% of the main story. That includes the Kurumi, Hibiki and Myako routes, the Rock Castle festival arc and the lead-up to Bay Fest.",
      "**Menu graphics in English:** 117 of the game's 127 Japanese images are redrawn, including the title lists, buttons, dress-up labels and calendar.",
      "**Hardware fixes:** testing on a real 3DS turned up length limits on story choices and menu hints. All overflowing text has been shortened so nothing runs off the screen.",
      "**Polish:** unknown speakers show as \"???\", Japanese dashes are converted to natural English punctuation, and no Japanese is left in any translated line.",
    ],
    next: "Finishing the main story, then the side stories, mail and challenges.",
  },
  {
    date: "2026-11-13",
    project: "rider-revolution",
    whatsNew: [
      "**Image quality audit:** all 136 edited images were checked up close, and the final in-game textures come out sharp.",
      "**Sharper texture encoding:** our improved encoder keeps image detail crisper when converting to the 3DS format.",
      "**Last bits of Japanese:** a leftover debug prompt is now in English.",
    ],
    next: "Staff credits, then a full test on hardware.",
  },
  {
    date: "2026-11-13",
    project: "assassin-training",
    note: "New project!",
    whatsNew: [
      "**Project started:** this sequel runs on the same engine as *Grand Siege*, so our tools, font fixes and character names carry straight over.",
      "**Menus fully translated:** every menu, mission name, help page and battle callout is in English, with no text overflow warnings.",
      "**Custom boot screen:** the StupidRobot logo is on the startup screens.",
      "**Consistent terms:** names and terms match our *Grand Siege* patch, plus new ones like **Koro Yen** (the in-game currency) and **Quizster**.",
    ],
    next: "The story and event scripts, then the menu images.",
  },
  {
    date: "2026-11-13",
    project: "grand-siege",
    whatsNew: [
      "**Rebuilt menu graphics:** the English on the title, menu and home screens is now drawn with a smooth, high-quality font, replacing the old blocky lettering. It no longer has rough edges, leftover Japanese specks, or text running over button borders.",
      "**Home map:** the month stickers are redrawn in matching colours (APR., MAY, JUN., JUL., AUG.), along with **SCHOOL EXAM**.",
      "**New badges:** the **CLEAR** badges and ribbons, **SPECIAL MISSION**, **GIRL / BOY**, and a **YAY!** ribbon on the save screen.",
    ],
    next: "A final cleanup pass on a few menu graphics, then the in-game manual pages and DLC text.",
  },
];

export const sortedUpdates = () =>
  [...updates].sort((a, b) => b.date.localeCompare(a.date));

export const formatDate = (iso) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

// ── Team roles (About page) ──────────────────────────────────
export const roles = [
  { name: "Lead", icon: roleLead, text: "Picks the projects and keeps every kit moving." },
  { name: "Translator", icon: roleTranslator, text: "Turns the Japanese script into natural English." },
  { name: "Editor", icon: roleEditor, text: "Polishes lines so they read well and fit the boxes." },
  { name: "QC", icon: roleQc, text: "Checks names, terms and tone stay consistent." },
  { name: "ROM hacker", icon: roleRomhacker, text: "Pulls text out, fixes fonts and builds the patches." },
  { name: "Artist", icon: roleArtist, text: "Redraws menus, logos and in-game images in English." },
  { name: "Tester", icon: roleTester, text: "Plays it on real hardware and reports what breaks." },
];
