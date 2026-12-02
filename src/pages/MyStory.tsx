import { usePageTitle } from "@/hooks/use-page-title";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useI18n } from "@/i18n";
import { BookOpen, Rocket, Code, Gamepad2, GraduationCap, Heart, Monitor, Gift, Printer, Keyboard, FileText, Server, Cpu } from "lucide-react";

const MyStory = () => {
  const { pick } = useI18n();
  usePageTitle(pick("Můj příběh", "My story"));

  const vzdelaniBudoucnostiLink = (
    <a
      href="https://vzdelanibudoucnosti.cz"
      target="_blank"
      rel="noopener noreferrer"
      className="text-primary hover:underline"
    >
      Vzdělání budoucnosti
    </a>
  );

  const CertificateLink = ({ href }: { href: string }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-1 text-primary hover:underline mt-2 text-sm"
    >
      <FileText className="h-4 w-4" /> {pick("Zobrazit certifikát", "View certificate")}
    </a>
  );

  const timeline = [
    {
      year: "2010",
      title: pick("Narodil jsem se", "I was born"),
      description: pick("Můj příběh začíná v České republice.", "My story begins in the Czech Republic."),
      icon: Heart,
    },
    {
      year: "2017",
      title: pick("První setkání s počítači", "First encounter with computers"),
      description: pick("Začal jsem objevovat svět technologií a her.", "I started discovering the world of technology and games."),
      icon: Gamepad2,
    },
    {
      year: "2021/22",
      title: pick("První řádky kódu (Python)", "First lines of code (Python)"),
      description: (
        <>
          {pick("Napsal jsem svůj první program na online kroužku Pythonu od", "I wrote my first program at an online Python course by")} {vzdelaniBudoucnostiLink}
          {pick(". Okamžitě mě to chytlo.", ". I was hooked right away.")}
          <CertificateLink href="/certifikaty/python1_certifikat.pdf" />
        </>
      ),
      icon: Code,
    },
    {
      year: pick("Vánoce 2021", "Christmas 2021"),
      title: pick("Raspberry Pi 4 a serverový Linux", "Raspberry Pi 4 and server Linux"),
      description: pick(
        "Dostal jsem své první Raspberry Pi 4. To byl můj vstup do světa serverového Linuxu, se kterým jsem pak dlouho experimentoval a učil se základy správy systémů.",
        "I got my first Raspberry Pi 4. That was my entry into the world of server Linux, which I then experimented with for a long time while learning the basics of system administration.",
      ),
      icon: Cpu,
    },
    {
      year: "2022",
      title: pick("První Python terminálová aplikace", "First Python terminal app"),
      description: pick(
        "Vytvořil jsem svou první čistě Python terminálovou aplikaci na učení slovíček na angličtinu. Byla to moje první praktická aplikace.",
        "I built my first pure Python terminal app for learning English vocabulary. It was my first practical application.",
      ),
      icon: Code,
    },
    {
      year: "2022",
      title: pick("Základy webu (HTML/JS)", "Web basics (HTML/JS)"),
      description: (
        <>
          {pick("Absolvoval jsem kroužek základů programování HTML a JavaScriptu.", "I completed a course on the basics of HTML and JavaScript programming.")}
          <CertificateLink href="/certifikaty/html_js_certifikat.pdf" />
        </>
      ),
      icon: Monitor,
    },
    {
      year: "2022/23",
      title: pick("Navazující Python 2", "Python 2 (follow-up)"),
      description: (
        <>
          {pick("Pokračoval jsem v online kroužku programování Python 2, opět od", "I continued with the online Python 2 programming course, again by")} {vzdelaniBudoucnostiLink}.
          <CertificateLink href="/certifikaty/python2_certifikat.pdf" />
        </>
      ),
      icon: BookOpen,
    },
    {
      year: "2022/23",
      title: pick("Základy programovacího jazyka Java", "Java programming basics"),
      description: (
        <>
          {pick(
            "Online kroužek zaměřený na základy Javy. Naučil jsem se základní syntaxi a objektově orientované programování.",
            "An online course focused on the basics of Java. I learned the basic syntax and object-oriented programming.",
          )}
          <CertificateLink href="/certifikaty/java_certifikat.pdf" />
        </>
      ),
      icon: Code,
    },
    {
      year: "2023",
      title: pick("Kurz Psaní všemi deseti", "Touch typing course"),
      description: pick(
        "Absolvoval jsem kurz Psaní všemi deseti, což výrazně zrychlilo mou práci s kódem.",
        "I completed a touch typing course, which significantly sped up my work with code.",
      ),
      icon: Keyboard,
    },
    {
      year: "2023",
      title: pick("Kroužek 3D tisku", "3D printing club"),
      description: pick(
        "Chodil jsem na kroužek 3D tisku v Techaku, kde jsem se naučil pracovat s modely a tiskárnou.",
        "I attended a 3D printing club at Techak, where I learned to work with models and a printer.",
      ),
      icon: Printer,
    },
    {
      year: "2023/24",
      title: pick("Navazující Python 3", "Python 3 (follow-up)"),
      description: (
        <>
          {pick("Další stupeň vzdělávání v Pythonu opět od", "The next level of Python education, again by")} {vzdelaniBudoucnostiLink}
          {pick(", kde jsem prohluboval své znalosti a řešil složitější logické úlohy.", ", where I deepened my knowledge and solved more complex logic tasks.")}
          <CertificateLink href="/certifikaty/python3_certifikat.pdf" />
        </>
      ),
      icon: BookOpen,
    },
    {
      year: "2023/24",
      title: pick("Programování her v Unity", "Game programming in Unity"),
      description: (
        <>
          {pick(
            "Online kroužek Programování 2D a 3D her v Unity. Zaměřili jsme se hlavně na práci s UI Unity, přičemž C# kódy byly poskytovány.",
            "An online course on programming 2D and 3D games in Unity. We focused mainly on working with the Unity UI, while the C# code was provided.",
          )}
          <CertificateLink href="/certifikaty/unity_certifikat.pdf" />
        </>
      ),
      icon: Gamepad2,
    },
    {
      year: pick("Jaro 2024", "Spring 2024"),
      title: pick("První kroky s desktopovým Linuxem", "First steps with desktop Linux"),
      description: pick(
        "Začal jsem využívat desktopové distribuce Linuxu jako svůj hlavní systém pro vývoj a každodenní práci.",
        "I started using desktop Linux distributions as my main system for development and everyday work.",
      ),
      icon: Server,
    },
    {
      year: pick("Prosinec 2025", "December 2025"),
      title: pick("Veselé Vánoce", "Merry Christmas"),
      description: pick(
        "Vytvořil jsem malý vánoční projekt: webovou stránku s odpočtem a interaktivními prvky.",
        "I made a small Christmas project: a website with a countdown and interactive elements.",
      ),
      icon: Gift,
    },
    {
      year: pick("Únor 2026", "February 2026"),
      title: pick("Vytvořil jsem Edu | by plojharsim", "I created Edu | by plojharsim"),
      description: pick(
        "Postavil jsem vzdělávací platformu, která mění učení v interaktivní zážitek, s chytrou správou znalostí a cloudovou synchronizací.",
        "I built a learning platform that turns studying into an interactive experience, with smart knowledge management and cloud sync.",
      ),
      icon: Rocket,
    },
    {
      year: pick("Květen 2026", "May 2026"),
      title: pick("Přijali mě na SSPŠ", "Accepted to SSPŠ"),
      description: pick(
        "Dostal jsem se na SSPŠ, což pro mě znamenalo začátek další kapitoly.",
        "I got into SSPŠ, which marked the start of another chapter for me.",
      ),
      icon: GraduationCap,
    },
    {
      year: pick("Září 2026", "September 2026"),
      title: pick("Nástup na SSPŠ", "Starting at SSPŠ"),
      description: pick("Nastoupil jsem na SSPŠ a začal studovat.", "I started at SSPŠ and began my studies."),
      icon: BookOpen,
    },
    {
      year: pick("Říjen 2026", "October 2026"),
      title: pick("Postavil jsem Classmate", "I built Classmate"),
      description: pick(
        "Vytvořil jsem Classmate, aplikaci pro celou třídu nebo školu s rozvrhem z Bakalářů, společnými úkoly, testy a poznámkami.",
        "I built Classmate, an app for a whole class or school with a timetable from Bakaláři, shared homework, tests and notes.",
      ),
      icon: Rocket,
    },
    {
      year: pick("Listopad 2026", "November 2026"),
      title: pick("Classmate byl ukončen", "Classmate was discontinued"),
      description: pick(
        "Po více než měsíci provozu jsem Classmate ukončil a projekt už dál nepokračuje.",
        "After running for more than a month, I discontinued Classmate and the project no longer continues.",
      ),
      icon: Rocket,
    },
    {
      year: pick("Nyní", "Now"),
      title: pick("Neustálé učení", "Constant learning"),
      description: pick(
        "Pokračuji v rozvoji svých dovedností a hledám nové výzvy, zejména v Reactu a TypeScriptu.",
        "I keep developing my skills and looking for new challenges, especially in React and TypeScript.",
      ),
      icon: GraduationCap,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4">
        <div className="container max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            {pick("Můj", "My")} <span className="text-gradient">{pick("Příběh", "Story")}</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {pick("Od zvědavého kluka ke studentovi a tvůrci webů a aplikací. Tady je moje cesta světem technologií.", "From a curious kid to a student and creator of websites and apps. This is my journey through the world of technology.")}
          </p>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 px-4">
        <div className="container max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-primary/50 to-transparent" />
            
            {timeline.map((item, index) => (
              <div
                key={index}
                className={`relative flex items-start gap-8 mb-12 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Content */}
                <div className={`flex-1 ml-20 md:ml-0 ${index % 2 === 0 ? "md:text-right md:pr-16" : "md:pl-16"}`}>
                  <div data-reveal className="spotlight p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 group">
                    <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-mono mb-3">
                      {item.year}
                    </span>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <div className="text-muted-foreground">{item.description}</div>
                  </div>
                </div>

                {/* Icon */}
                <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 w-10 h-10 rounded-full bg-background border-2 border-primary flex items-center justify-center z-10">
                  <item.icon className="h-5 w-5 text-primary" />
                </div>

                {/* Empty space for alternating layout */}
                <div className="hidden md:block flex-1" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default MyStory;