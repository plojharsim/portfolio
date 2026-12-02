# Portfolio – plojharsim.cz

Osobní portfolio Šimona Plojhara (narozen 16. 9. 2010, věk se počítá automaticky přes `src/lib/age.ts`; v `index.html` se `%AGE%` doplní při buildu). Web je česky (`lang="cs"`), veškerý obsah a texty piš česky se správnou mluvnicí.

## Nasazení
- GitHub: `plojharsim/portfolio`, větev `main`.
- Vercel nasazuje automaticky z `main` na doméně **plojharsim.cz**. Push do `main` = ostrý web. Uživatel si přeje, aby se hotové změny **vždy rovnou commitly a pushly do `main`** (bez ptaní); předtím ověř `npm run build`.
- Původně vzniklo v Lovable/Dyad (`.dyad/` je v `.gitignore`). `lovable-tagger` je jen dev plugin ve `vite.config.ts`.
- `vercel.json` obsahuje SPA rewrite, aby přímé odkazy na podstránky nevracely 404.

## Stack
Vite 5 + React 18 + TypeScript, Tailwind 3, shadcn/ui (Radix) v `src/components/ui/` (generované, needituj bez důvodu), React Router 6, lucide-react, React Query (zatím nepoužité pro reálná data).

## Příkazy
- `npm run dev` – dev server na portu 8080
- `npm run build` – produkční build do `dist/` (ignorovaný gitem)
- `npx tsc -p tsconfig.app.json --noEmit` – typová kontrola (aktuálně čistá)
- `npm run lint` – bez chyb (zbývají jen varování ve shadcn `ui/*`)
- Žádné testy. Používej **npm**, lockfile je jen `package-lock.json`.

## Struktura
- `src/pages/` – `Index` (home: Hero, About, Skills, Projects, Contact), `MyStory` (`/muj-pribeh`), `ProjectsPage` (`/projekty`), `Blog` (`/blog`), `BlogPost` (`/blog/:id`), `NotFound`.
- `src/components/` – sekce domovské stránky, `Navigation`, `Footer`.
- `src/data/projects.ts` – seznam projektů (přidání projektu = nový objekt, status `Vydáno | Ve vývoji | Plánováno`).
- `src/data/blog.ts` – články blogu; `content` je HTML řetězec, `date` ve formátu `D. M. RRRR`, kategorie `Osobní | Technologie | Vize | YouTube`.
- `public/certifikaty/` – PDF certifikáty, `public/robots.txt`.
- Routy jsou v `src/App.tsx`; nové přidávej nad catch-all `*`.

## Konvence
- Alias `@/` → `src/`. Stylování jen Tailwind třídami, ikony z lucide-react, formuláře React Hook Form + Zod.
- SEO meta je v `index.html` (canonical `https://plojharsim.cz`). Sitemapa ani JSON-LD záměrně nejsou (dřívější verze se vědomě nevracejí).
- Kontaktní e-mail: kontakt@plojharsim.cz (`src/components/Contact.tsx`).
- Efekty: prvek s atributem `data-reveal` se plynule odhalí při scrollu, třída `spotlight` přidá světlo za kurzorem (obojí řeší `src/components/EffectsProvider.tsx`, styly v `src/index.css`). Respektuje se `prefers-reduced-motion`.
- Stránky kromě úvodní se načítají lazy (`React.lazy` v `App.tsx`); titulek stránky nastavuje `usePageTitle`.
- Dvě jazykové verze: česky na `/`, anglicky pod `/en` (`/en/my-story`, `/en/projects`, `/en/blog`, `/en/blog/:slug`). Jazyk se určuje z URL, helpery jsou v `src/i18n/index.ts` (`useI18n` → `pick(cs, en)`, `to()`, `postPath()`, `t()` pro `Localized` data). **Každý nový text musí mít obě verze**; data v `src/data/*.ts` jsou `{ cs, en }`. Nové stránky přidej do `routes` v i18n a do `App.tsx` pod `/en`.
