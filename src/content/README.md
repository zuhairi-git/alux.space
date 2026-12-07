# Content

Everything the site publishes that is not interface text lives here: essays, case-study metadata, audio and prompts. Pages read from these collections; nothing is typed into a component.

| Collection | Files | Read by |
| :--- | :--- | :--- |
| `blog/` | `<slug>/post.ts` (metadata) and `<slug>/<locale>.md` (body) | Blog index, article page, `⌘K`, sitemap, structured data |
| `portfolio/` | `<slug>.ts` | Portfolio hub, `⌘K`, related links on articles, sitemap |
| `audio/` | `<slug>.ts` | Audio library, audio pages, article narration, sitemap |
| `prompts/` | `<id>.ts` | Prompt Lab |

The shapes are defined once, in [schema.ts](schema.ts). Interface text (buttons, headings, labels) is not content; it stays in `src/locales/<code>/common.json`.

## Adding things

**A post.** Create `blog/<slug>/post.ts` and `blog/<slug>/en.md`, then add the post to the list in `blog/index.ts`. The index sorts by date; set `featured: true` on the one post that should lead.

**A translation of a post.** Add the language to `copy` in `post.ts` and put `<locale>.md` beside it. Both are required: a language with copy but no body, or a body that `copy` does not list, fails validation.

**A case study.** Create `portfolio/<slug>.ts`, add it to `portfolio/index.ts`, and create the route at `src/app/[locale]/portfolio/<slug>/page.tsx`. `translated` lists the languages the page itself is written in; the sitemap lists the page only for those.

**A figure.** Every entry in `metrics` states its `source`: `measured`, `estimated` or `illustrative`. Non-numeric chips (platforms, deliverables) go in `highlights`.

**An audio item or a prompt.** Create the file and add it to the collection's `index.ts`.

## What is checked

- **Types.** A missing or misspelt field is a TypeScript error, so `tsc` and `next build` fail.
- **`npm run lint:content`** (also part of `prebuild`, `precommit` and CI) checks what types cannot: registered files, real dates, a body for every language, assets that exist under `/public` with the exact letter case, slugs that resolve, routes that exist, and prompt variables that match their template.

## Rules for files in this folder

- Use relative imports only. The validator loads these modules in plain Node, where `@/` does not resolve.
- `blog/body.ts` reads from disk. Import it from server components only.
- Article bodies keep the Markdown subset the current article parser understands. The authoring format is revisited in Phase 3.
