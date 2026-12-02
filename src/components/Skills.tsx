import { useI18n, type Localized } from "@/i18n";

type Frequency = "Každodenně" | "Pravidelně" | "Učím se";

const frequencyLabels: Record<Frequency, Localized> = {
  "Každodenně": { cs: "Každodenně", en: "Daily" },
  "Pravidelně": { cs: "Pravidelně", en: "Regularly" },
  "Učím se": { cs: "Učím se", en: "Learning" },
};

interface Skill {
  name: string;
  nameEn?: string;
  use: Localized;
  frequency: Frequency;
}

const frequencyStyles: Record<Frequency, string> = {
  "Každodenně": "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  "Pravidelně": "bg-primary/10 text-primary border-primary/20",
  "Učím se": "bg-amber-500/10 text-amber-500 border-amber-500/20",
};

const skillCategories: { title: Localized; skills: Skill[] }[] = [
  {
    title: { cs: "Frontend", en: "Frontend" },
    skills: [
      { name: "React", use: { cs: "Webové prezentace a webové aplikace", en: "Websites and web applications" }, frequency: "Pravidelně" },
      { name: "HTML", use: { cs: "Základ každého webu, který stavím", en: "The foundation of every website I build" }, frequency: "Pravidelně" },
      { name: "Tailwind", use: { cs: "Rychlé stylování rozhraní", en: "Fast interface styling" }, frequency: "Učím se" },
      { name: "TypeScript", use: { cs: "Typově bezpečný kód v Reactu", en: "Type-safe code in React" }, frequency: "Učím se" },
    ],
  },
  {
    title: { cs: "Backend a systémy", en: "Backend and systems" },
    skills: [
      { name: "Python", use: { cs: "Můj první jazyk, skripty a nástroje", en: "My first language, scripts and tools" }, frequency: "Každodenně" },
      { name: "Bash", use: { cs: "Práce v terminálu a správa serverů", en: "Working in the terminal and managing servers" }, frequency: "Pravidelně" },
      { name: "Linux", use: { cs: "Desktop i server, Raspberry Pi, selfhosting", en: "Desktop and server, Raspberry Pi, selfhosting" }, frequency: "Každodenně" },
    ],
  },
  {
    title: { cs: "Nástroje", en: "Tools" },
    skills: [
      { name: "AI a vibecoding", nameEn: "AI and vibecoding", use: { cs: "Vývoj s AI asistenty, včetně MCP", en: "Development with AI assistants, including MCP" }, frequency: "Každodenně" },
      { name: "VS Code", use: { cs: "Hlavní editor", en: "My main editor" }, frequency: "Každodenně" },
      { name: "Git a GitHub", nameEn: "Git and GitHub", use: { cs: "Verzování a nasazení přes Vercel", en: "Version control and deployment via Vercel" }, frequency: "Pravidelně" },
      { name: "Figma", use: { cs: "Návrhy rozhraní", en: "Interface design" }, frequency: "Učím se" },
    ],
  },
];

const Skills = () => {
  const { lang, pick, t } = useI18n();
  return (
    <section id="dovednosti" className="py-24 relative">
      <div className="container relative z-10 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section header */}
          <div data-reveal className="text-center mb-16">
            <h2 className="text-sm font-mono text-primary mb-4">// {pick("DOVEDNOSTI", "SKILLS")}</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-6">
              {pick("Moje", "My")} <span className="text-gradient">{pick("technologie", "technologies")}</span>
            </h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {pick("Technologie a nástroje, se kterými pracuji a neustále se v nich zlepšuji.", "Technologies and tools I work with and keep getting better at.")}
            </p>
          </div>

          {/* Skills grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {skillCategories.map((category) => (
              <div
                key={category.title.cs}
                data-reveal className="spotlight p-6 rounded-xl border border-border bg-card/50 backdrop-blur-sm"
              >
                <h4 className="text-xl font-semibold mb-6 text-primary">{t(category.title)}</h4>
                <div className="space-y-5">
                  {category.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-medium">{lang === "en" ? skill.nameEn ?? skill.name : skill.name}</span>
                        <span
                          className={`px-2 py-0.5 rounded-full border text-xs font-mono whitespace-nowrap ${frequencyStyles[skill.frequency]}`}
                        >
                          {t(frequencyLabels[skill.frequency])}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">{t(skill.use)}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
