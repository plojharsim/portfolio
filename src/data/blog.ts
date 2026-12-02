import type { Localized } from "@/i18n";

export type BlogCategory = "Osobní" | "Technologie" | "Vize" | "YouTube";

export const categoryLabels: Record<BlogCategory, Localized> = {
  "Osobní": { cs: "Osobní", en: "Personal" },
  "Technologie": { cs: "Technologie", en: "Technology" },
  "Vize": { cs: "Vize", en: "Vision" },
  "YouTube": { cs: "YouTube", en: "YouTube" },
};

export interface BlogPost {
  /** Adresa článku v obou jazycích. */
  slug: Localized;
  title: Localized;
  excerpt: Localized;
  date: Localized;
  readTime: Localized;
  category: BlogCategory;
  author: string;
  content: Localized;
}

export const blogPosts: BlogPost[] = [
  {
    slug: { cs: "vitejte-na-mem-blogu", en: "welcome-to-my-blog" },
    title: {
      cs: "Vítejte na mém blogu: Proč vznikl a o čem budu psát",
      en: "Welcome to my blog: why it exists and what I will write about",
    },
    excerpt: {
      cs:
        "Vítejte v mém novém koutku internetu! V tomto úvodním článku se podělím o to, proč jsem se rozhodl portfolio rozšířit o blog, jaké technologie pohání tento web a jaká témata zde můžete očekávat.",
      en: "Welcome to my new corner of the internet! In this first article I share why I decided to extend my portfolio with a blog, which technologies power this website and which topics you can expect here.",
    },
    date: { cs: "12. 9. 2026", en: "12 Sep 2026" },
    readTime: { cs: "3 min čtení", en: "3 min read" },
    category: "Osobní",
    author: "Šimon Plojhar",
    content: {
      cs: `
      <p>
        Ahoj! Vítám tě na svém osobním blogu. Pokud jsi už procházel mé portfolio, pravděpodobně víš, 
        že se věnuji programování, moderním webovým technologiím a experimentování s vlastním hardwarem a servery.
      </p>

      <h2>Proč další blog o technologiích?</h2>
      <p>
        Dlouho jsem přemýšlel, kam zaznamenávat své postřehy, řešení problémů, na které při vývoji narážím, 
        a novinky, které mě zaujmou. GitHub a repozitáře sice uchovají kód, ale často chybí kontext – 
        proč jsem se rozhodl pro dané řešení, jaké překážky jsem musel překonat a co jsem se přitom naučil.
      </p>
      <p>
        Tento blog pro mě bude sloužit jako:
      </p>
      <ul>
        <li><strong>Veřejný deník vývoje:</strong> Budu zde dokumentovat průběh práce na mých projektech (jako je Edu, webové prezentace a další).</li>
        <li><strong>Sdílení praktických tipů:</strong> Od triků v Reactu a TypeScriptu po správu domácího serveru na Linuxu.</li>
        <li><strong>Názory a vize:</strong> Jak vnímám vývoj umělé inteligence, vzdělávání v IT a směřování moderního webu.</li>
      </ul>

      <h2>Jak je tento web postavený?</h2>
      <p>
        Portfolio a blog jsem postavil na moderním stacku:
      </p>
      <ul>
        <li><strong>React &amp; TypeScript:</strong> Zajišťují stabilitu kódu, přehlednost a rychlý vývoj.</li>
        <li><strong>Vite:</strong> Bleskový bundler s okamžitým hot-reloadingem.</li>
        <li><strong>Tailwind CSS &amp; shadcn/ui:</strong> Skvělý systém komponent a čistý moderní design s tmavým tématem.</li>
      </ul>

      <h2>Co chystám dál?</h2>
      <p>
        V nejbližší době se můžete těšit na podrobnější články o mých projektech, postřehy ze světa selfhostingu 
        a možná i nějaké praktické návody pro začínající vývojáře.
      </p>
      <p>
        Díky za návštěvu a pokud máš jakýkoliv dotaz, připomínku nebo nápad, neváhej se mi ozvat přes kontaktní formulář!
      </p>
    `.trim(),
      en: `
      <p>
        Hi! Welcome to my personal blog. If you have already browsed my portfolio, you probably know
        that I am into programming, modern web technologies and experimenting with my own hardware and servers.
      </p>

      <h2>Why yet another tech blog?</h2>
      <p>
        I thought for a long time about where to record my observations, the problems I run into while developing,
        and the news that catch my eye. GitHub and repositories keep the code, but the context is often missing –
        why I chose a particular solution, which obstacles I had to overcome and what I learned along the way.
      </p>
      <p>
        For me, this blog will serve as:
      </p>
      <ul>
        <li><strong>A public development diary:</strong> I will document the progress of my projects here (such as Edu, websites and more).</li>
        <li><strong>Practical tips:</strong> From React and TypeScript tricks to running a home server on Linux.</li>
        <li><strong>Opinions and visions:</strong> How I see the development of artificial intelligence, IT education and the direction of the modern web.</li>
      </ul>

      <h2>How is this website built?</h2>
      <p>
        I built the portfolio and the blog on a modern stack:
      </p>
      <ul>
        <li><strong>React &amp; TypeScript:</strong> They provide stable, readable code and fast development.</li>
        <li><strong>Vite:</strong> A blazing-fast bundler with instant hot reloading.</li>
        <li><strong>Tailwind CSS &amp; shadcn/ui:</strong> A great component system and a clean, modern dark-themed design.</li>
      </ul>

      <h2>What's next?</h2>
      <p>
        In the near future, you can look forward to more detailed articles about my projects, insights from the world
        of selfhosting and maybe some practical guides for beginner developers.
      </p>
      <p>
        Thanks for visiting, and if you have any question, comment or idea, feel free to get in touch!
      </p>
`.trim(),
    },
  },
];
