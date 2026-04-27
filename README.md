# Adwaiypedia

A fully responsive personal portfolio styled as a faithful Wikipedia (Vector 2022 skin) article. 
Built with Vite, React 18, TypeScript and Tailwind CSS.

https://adwaiy2912.github.io/portfolio/

> *From Adwaiypedia, the free encyclopedia.*

## Features

- Faithful Wikipedia (Vector 2022) chrome - top header with logo + search +
  user tools, page-tabs row, sticky left-rail Table of Contents, right-floating
  infobox, numbered references and a categories strip.
- Article + Talk tabs (Talk page hosts a contact form, FAQ and discussion-style
  threads).
- Light / Dark / Automatic theme with `prefers-color-scheme` support and
  `localStorage` persistence. No flash of wrong theme on first paint.
- Client-side fuzzy search across section headings, projects, repositories
  and experience entries.
- Accessibility: skip-to-content link, keyboard-reachable interactive elements,
  visible focus rings, semantic landmarks, `prefers-reduced-motion` support.
- Mobile-first responsive layout: TOC collapses into a `<details>` accordion
  and the infobox stacks above the lead paragraph on narrow viewports.
- Single bundle, ~60 kB gzipped JS, ~5 kB gzipped CSS, zero runtime
  dependencies beyond React.

## Getting started

```bash
# install (Node >= 18)
npm install

# run the development server (default: http://localhost:5173)
npm run dev

# strict TypeScript type-check
npm run lint

# production build → dist/
npm run build

# preview the production build locally
npm run preview
```

## Project structure

```
.
├── public/                          # static assets served as-is
│   ├── logo.png                     # used as both favicon and header mark
│   ├── photo.png
│   ├── portrait-placeholder.svg
│   └── Adwaiy_Singh_Resume.pdf
├── src/
│   ├── content/                     # all article copy & data
│   │   ├── profile.tsx              # infobox rows + lead paragraph
│   │   ├── education.ts
│   │   ├── experience.ts
│   │   ├── projects.ts              # featured projects + GitHub repos
│   │   ├── skills.ts
│   │   ├── certifications.ts
│   │   ├── references.tsx           # bibliography list
│   │   ├── talk.tsx                 # talk-page threads & FAQ
│   │   ├── toc.ts                   # canonical section list / anchor IDs
│   │   └── types.ts
│   ├── components/
│   │   ├── layout/
│   │   │   ├── WikiHeader.tsx       # top bar
│   │   │   ├── PageTabs.tsx         # Article | Talk + Read · View source · …
│   │   │   ├── LeftRailTOC.tsx      # sticky desktop TOC + mobile <details>
│   │   │   ├── Footer.tsx
│   │   │   ├── SearchBox.tsx        # combobox-style typeahead
│   │   │   ├── ThemeMenu.tsx        # Light / Dark / Automatic
│   │   │   └── Icons.tsx            # react-icons (Lucide + Font Awesome 6)
│   │   ├── article/
│   │   │   ├── PageTitle.tsx
│   │   │   ├── Section.tsx          # H2 + [edit] link wrapper
│   │   │   ├── Infobox.tsx
│   │   │   ├── Hatnote.tsx
│   │   │   ├── Cite.tsx             # inline [n] superscript citations
│   │   │   ├── RefList.tsx
│   │   │   └── Categories.tsx
│   │   ├── pages/
│   │   │   ├── ArticlePage.tsx
│   │   │   └── TalkPage.tsx
│   │   └── ui/
│   │       ├── ExternalLink.tsx
│   │       └── Pill.tsx
│   ├── hooks/
│   │   ├── useTheme.ts              # localStorage + prefers-color-scheme
│   │   ├── useTab.ts                # ?tab=talk query routing
│   │   └── useScrollSpy.ts          # IntersectionObserver TOC active state
│   ├── utils/
│   │   ├── slug.ts
│   │   ├── cn.ts                    # tiny classnames helper
│   │   └── searchIndex.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css                    # design tokens + base typography
├── index.html
├── tailwind.config.ts
├── tsconfig*.json
└── vite.config.ts
```

## Updating content

All content lives under `src/content/` and is fully typed.

| To change…                       | Edit                              |
| -------------------------------- | --------------------------------- |
| Name, lead paragraph, infobox    | `src/content/profile.tsx`         |
| Education record                 | `src/content/education.ts`        |
| Experience / internships         | `src/content/experience.ts`       |
| Featured projects                | `src/content/projects.ts`         |
| "See also" GitHub repositories   | `src/content/projects.ts`         |
| Skills lists                     | `src/content/skills.ts`           |
| Certifications                   | `src/content/certifications.ts`   |
| References / citations           | `src/content/references.tsx`      |
| Talk-page threads & FAQ          | `src/content/talk.tsx`            |
| Section anchor list / TOC order  | `src/content/toc.ts`              |

To add a new inline citation, append a new `Reference` entry in
`references.tsx` and reference it from any content file with
`<Cite id="your-id" />`. The numbered `[n]` is computed automatically.

To swap the placeholder portrait for a real photo, replace
`public/portrait-placeholder.svg` with a portrait of the same aspect ratio
(roughly 240×280) - the path in `src/content/profile.tsx` does not need to
change.

## Wikipedia → Portfolio mapping

| Wikipedia component                          | Portfolio adaptation                            |
| -------------------------------------------- | ----------------------------------------------- |
| Logo + search + user tools                   | Adwaiypedia mark · in-page search · Résumé / GitHub / LinkedIn / Theme |
| Page tabs (Article · Talk)                   | Article (portfolio) · Talk (contact + FAQ)      |
| Page actions (Read · View source · History)  | Read (active) · View source (GitHub repo) · View history (commit log) |
| Page title + "From … the free encyclopedia"  | "Adwaiy Singh" + "From Adwaiypedia, the free encyclopedia" |
| Sticky left-rail Table of Contents           | Numbered section list with scroll-spy active state |
| Right-floating infobox                       | Personal data card (placeholder portrait + identity) |
| Lead paragraph (no heading)                  | Short bio with inline citations                 |
| H2 sections with `[edit]` links              | Each `[edit]` opens the source data file on GitHub |
| Inline `[n]` citations                       | Anchor-jump to the References list              |
| References (numbered list)                   | Bibliographic citations sourced from CV + GitHub |
| Categories strip                             | Decorative wiki-style category links            |
| "Last edited on …" footer                    | Same line + Wikimedia-disaffiliated disclaimer  |

## Deployment

The Vite config sets `base: "./"`, so the build can be served from any
subpath without rebuilding. Two common targets:

### GitHub Pages

```bash
npm run build
# push the `dist/` folder to the gh-pages branch with your tool of choice,
# e.g. https://github.com/JamesIves/github-pages-deploy-action
```

For a project page like `https://<user>.github.io/<repo>/`, no extra
configuration is needed; relative asset URLs Just Work.

### Vercel / Netlify

- Build command: `npm run build`
- Output directory: `dist`
- Node version: 18 or newer

## Design decisions

- **Why faithful mimicry of Vector 2022?** The conceit only lands if the
  visual fidelity is high - same near-black ink, same 14 px sans body, same
  serif H1/H2 with the thin grey rule beneath, same blue links. A
  "wikipedia-inspired but not really" design loses the joke.
- **Why a sticky left-rail TOC?** Vector 2022 (Wikipedia's current default
  skin, since 2023) places the TOC on the left as a sticky companion. The
  alternative (in-line TOC near the lead) is the legacy Vector skin, which
  feels less modern.
- **Why `?tab=talk` for routing?** The article uses `#section-id` for
  anchors; mixing tabs into the hash would conflict. A query parameter keeps
  both concerns separable without pulling in a router library.
- **Why no router library?** Two views and one query parameter do not
  justify React Router's bundle weight. Hand-rolled `useTab` is ~30 lines.
- **Why no SSR / static prerendering?** The site is small enough that
  hydration cost is irrelevant; CSR via Vite was the simplest path. SEO is
  reasonable thanks to the `<title>` + meta tags in `index.html`.
- **Why a placeholder portrait?** Adwaiy can drop a real photo in later by
  replacing the SVG file; meanwhile the layout reserves the correct slot.

## Credits

- The visual language is derived from Wikimedia's
  [Vector 2022 skin](https://www.mediawiki.org/wiki/Reading/Web/Desktop_Improvements)
  and the Codex design system. This site is unaffiliated with the Wikimedia
  Foundation.
- Content is sourced from Adwaiy Singh's curriculum vitae,
  [GitHub profile](https://github.com/adwaiy2912) and
  [LinkedIn profile](https://www.linkedin.com/in/adwaiy-singh/).

## Licence

The portfolio's source code is © 2026 Adwaiy Singh. Curriculum content
within `src/content/` belongs to Adwaiy Singh.
