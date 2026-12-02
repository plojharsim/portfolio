import { useLocation } from "react-router-dom";
import { blogPosts } from "@/data/blog";

export type Lang = "cs" | "en";

/** Text ve všech jazycích. */
export type Localized<T = string> = Record<Lang, T>;

export const routes = {
  home: { cs: "/", en: "/en" },
  story: { cs: "/muj-pribeh", en: "/en/my-story" },
  projects: { cs: "/projekty", en: "/en/projects" },
  blog: { cs: "/blog", en: "/en/blog" },
} as const;

export type RouteKey = keyof typeof routes;

export const getLang = (pathname: string): Lang =>
  pathname === "/en" || pathname.startsWith("/en/") ? "en" : "cs";

/** Najde stejnou stránku v druhém jazyce (včetně detailu článku). */
export const switchLangPath = (pathname: string, target: Lang): string => {
  const clean = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
  for (const key of Object.keys(routes) as RouteKey[]) {
    const r = routes[key];
    if (clean === r.cs || clean === r.en) return r[target];
  }
  const match = clean.match(/^(?:\/en)?\/blog\/(.+)$/);
  if (match) {
    const post = blogPosts.find((p) => p.slug.cs === match[1] || p.slug.en === match[1]);
    return `${routes.blog[target]}/${post ? post.slug[target] : match[1]}`;
  }
  return routes.home[target];
};

export const useI18n = () => {
  const { pathname } = useLocation();
  const lang = getLang(pathname);

  return {
    lang,
    /** Vybere text podle aktuálního jazyka. */
    pick: <T,>(cs: T, en: T): T => (lang === "en" ? en : cs),
    /** Cesta na stránku v aktuálním jazyce, volitelně s hash kotvou. */
    to: (key: RouteKey, hash = "") => `${routes[key][lang]}${hash}`,
    /** Cesta na detail článku. */
    postPath: (post: { slug: Localized }) => `${routes.blog[lang]}/${post.slug[lang]}`,
    /** Vybere hodnotu z vícejazyčného objektu. */
    t: <T,>(value: Localized<T>): T => value[lang],
  };
};
