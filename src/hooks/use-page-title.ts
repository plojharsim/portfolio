import { useEffect } from "react";

const BASE = "Šimon Plojhar";

export const usePageTitle = (title?: string) => {
  useEffect(() => {
    const previous = document.title;
    document.title = title ? `${title} | ${BASE}` : previous;
    return () => {
      document.title = previous;
    };
  }, [title]);
};

const setMeta = (selector: string, content: string) => {
  document.querySelector(selector)?.setAttribute("content", content);
};

/** Titulek a popis úvodní stránky podle jazyka (vychází z `index.html`). */
export const useHomeMeta = (lang: "cs" | "en", age: number) => {
  useEffect(() => {
    const meta =
      lang === "en"
        ? {
            title: "Šimon Plojhar | Student and web creator from the Czech Republic",
            description: `Portfolio of ${age}-year-old Šimon Plojhar. I build modern web applications with React, TypeScript and other technologies.`,
            ogTitle: "Šimon Plojhar | Student and web creator",
            ogDescription: `Portfolio of a ${age}-year-old student from the Czech Republic.`,
          }
        : {
            title: "Šimon Plojhar | Student a tvůrce webů z ČR",
            description: `Portfolio ${age}letého studenta Šimona Plojhara. Vyvíjím moderní webové aplikace pomocí React, TypeScript a dalších technologií.`,
            ogTitle: "Šimon Plojhar | Student a tvůrce webů",
            ogDescription: `Portfolio ${age}letého studenta z České republiky.`,
          };
    document.title = meta.title;
    setMeta('meta[name="description"]', meta.description);
    setMeta('meta[property="og:title"]', meta.ogTitle);
    setMeta('meta[property="og:description"]', meta.ogDescription);
    setMeta('meta[name="twitter:title"]', meta.ogTitle);
    setMeta('meta[property="og:locale"]', lang === "en" ? "en_US" : "cs_CZ");
  }, [lang, age]);
};
