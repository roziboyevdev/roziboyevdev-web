export const site = {
  name: "roziboyevdev",
  tagline: "Mobile apps for Android & iOS",
  description:
    "roziboyevdev builds clean, fast and friendly mobile apps for Android & iOS, from learning platforms to everyday tools.",
  // Set SITE_URL in the deployment environment (e.g. https://roziboyevdev.uz).
  url: process.env.SITE_URL ?? "https://roziboyevdev.com",
  playDeveloperUrl: "https://play.google.com/store/apps/dev?id=5368685509298527990",
  // Leave empty to hide the email button.
  contactEmail: "",
};

export type AppEntry = {
  name: string;
  short: string;
  description: string;
  icon: string;
  playUrl: string;
  tags: string[];
  tone: "primary" | "lime" | "coral" | "amber";
};

export const apps: AppEntry[] = [
  {
    name: "Edu Zone LC | Olympiad",
    short: "Online olympiads for students",
    description:
      "An education app where students take online tests, join olympiads and keep track of their learning progress.",
    icon: "/apps/eduzone.png",
    playUrl: "https://play.google.com/store/apps/details?id=com.eduzone.olymp",
    tags: ["Education", "Olympiads", "Tests"],
    tone: "primary",
  },
  {
    name: "Longford Dictionary",
    short: "Fast, accurate word lookup",
    description:
      "A modern dictionary for quick, accurate word search in Uzbek, English and more, built to make everyday learning easier.",
    icon: "/apps/longford.png",
    playUrl: "https://play.google.com/store/apps/details?id=com.roziboyevdev.longford_dictionary_app",
    tags: ["Dictionary", "Languages", "Learning"],
    tone: "coral",
  },
];
