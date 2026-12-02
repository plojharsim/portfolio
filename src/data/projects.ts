import type { Localized } from "@/i18n";

export type ProjectStatus = "Vydáno" | "Ve vývoji" | "Plánováno" | "Ukončeno";

export const statusLabels: Record<ProjectStatus, Localized> = {
  "Vydáno": { cs: "Vydáno", en: "Released" },
  "Ve vývoji": { cs: "Ve vývoji", en: "In development" },
  "Plánováno": { cs: "Plánováno", en: "Planned" },
  "Ukončeno": { cs: "Ukončeno", en: "Discontinued" },
};

export interface Project {
  title: string;
  /** Anglický název, pokud se liší od českého. */
  titleEn?: string;
  description: Localized;
  status: ProjectStatus;
  tags: string[];
  demo?: string;
  github?: string;
  icon?: React.ComponentType<{ className?: string }>;
}

export const projects: Project[] = [
  {
    title: "Smíchovská střední – neoficiální fan web",
    titleEn: "Smíchovská střední – unofficial fan website",
    description: {
      cs: "Neoficiální fanouškovská stránka o Smíchovské střední ve stylu zdi s vyvěšenými cedulemi a oznámeními. Škola ji neprovozuje, a proto web návštěvníky jasně odkazuje i na oficiální stránky ssps.cz.",
      en: "An unofficial fan page about Smíchovská střední school, styled as a wall with pinned notices and signs. The school does not run it, so the site clearly points visitors to the official website ssps.cz.",
    },
    status: "Vydáno",
    tags: ["Web", "Fan web"],
    demo: "https://smichovskastredni.cz",
  },
  {
    title: "Classmate",
    description: {
      cs: "Aplikace pro celou třídu nebo školu s Bakaláři. Rozvrh se změnami v reálném čase, společné úkoly a testy, kalendář, známky a poznámky s nahrávkami z hodin na jednom místě. Funguje na telefonu i počítači, bez reklam, s dvoufázovým ověřením a podporou AI asistentů přes MCP.",
      en: "An app for a whole class or school using Bakaláři. A timetable with real-time changes, shared homework and tests, a calendar, grades and notes with lesson recordings in one place. Works on phone and desktop, ad-free, with two-factor authentication and support for AI assistants via MCP.",
    },
    status: "Ukončeno",
    tags: ["Web", "PWA", "Bakaláři", "MCP"],
  },
  {
    title: "LUGAS s.r.o.",
    description: {
      cs: "Webová prezentace pro odborného revizáka plynových zařízení. Zaměřeno na přehlednost nabízených služeb a snadné sjednání revize.",
      en: "A website for a certified gas equipment inspector. Focused on a clear overview of the services offered and easy booking of an inspection.",
    },
    status: "Vydáno",
    tags: ["Web", "React", "CSS"],
    demo: "https://lugas.cz",
  },
  {
    title: "Edu | by plojharsim",
    description: {
      cs: "Moderní vzdělávací platforma, která mění učení v interaktivní zážitek. S chytrou správou znalostí a cloudovou synchronizací pomáhá studentům efektivněji zvládat studium.",
      en: "A modern learning platform that turns studying into an interactive experience. With smart knowledge management and cloud sync, it helps students study more effectively.",
    },
    status: "Vydáno",
    tags: ["Web", "Android", "React", "Supabase"],
    demo: "https://edu.plojharsim.cz",
  },
  {
    title: "Panorama house Brdy",
    description: {
      cs: "Webová prezentace pro soukromé ubytování v Brdech. Zaměřeno na přehlednost a jednoduchost rezervace.",
      en: "A website for private accommodation in the Brdy hills. Focused on clarity and simple booking.",
    },
    status: "Vydáno",
    tags: ["Web", "React", "Tailwind"],
    demo: "https://osec.cz",
  },
  {
    title: "Seply",
    description: {
      cs: "Profesionální webová prezentace pro servis plynových kotlů. Zaměřeno na konverzi a přehlednost služeb.",
      en: "A professional website for a gas boiler service. Focused on conversion and a clear overview of the services.",
    },
    status: "Vydáno",
    tags: ["Web", "HTML", "CSS"],
    demo: "https://seply.cz",
  },
  {
    title: "Veselé Vánoce",
    titleEn: "Merry Christmas",
    description: {
      cs: "Vánoční webová stránka s odpočtem a interaktivními prvky, vytvořená pro sváteční náladu.",
      en: "A Christmas website with a countdown and interactive elements, made to get you into the holiday mood.",
    },
    status: "Ukončeno",
    tags: ["Next.js", "React", "TypeScript", "Firebase"],
  },
];
