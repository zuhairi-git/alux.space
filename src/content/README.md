# Content

Everything the site publishes that is not interface text lives here: essays, case-study metadata, audio and prompts. Pages read from these collections; nothing is typed into a component.

| Collection | Files | Read by |
| :--- | :--- | :--- |
| `blog/` | `<slug>/post.ts` (metadata) and `<slug>/<locale>.md` (body) | Blog index, article page, `⌘K`, sitemap, structured data |
| `portfolio/` | `<slug>.ts` (the project) and `<slug>/<locale>.ts` (its case study) | Portfolio hub, `⌘K`, related links on articles, sitemap, case-study pages |
| `audio/` | `<slug>.ts` | Audio library, audio pages, article narration, sitemap |
| `prompts/` | `<id>.ts` | Prompt Lab |

The shapes are defined once, in [schema.ts](schema.ts). Interface text (buttons, headings, labels) is not content; it stays in `src/locales/<code>/common.json`.

## Adding things

**A post.** Create `blog/<slug>/post.ts` and `blog/<slug>/en.md`, then add the post to the list in `blog/index.ts`. The index sorts by date; set `featured: true` on the one post that should lead.

**A translation of a post.** Add the language to `copy` in `post.ts` and put `<locale>.md` beside it. Both are required: a language with copy but no body, or a body that `copy` does not list, fails validation.

**A case study.** Create `portfolio/<slug>.ts`, add it to `portfolio/index.ts`, and create the route at `src/app/[locale]/portfolio/<slug>/page.tsx`. `translated` lists the languages the page itself is written in; the sitemap lists the page only for those.

**A case study as content.** Write `portfolio/<slug>/en.ts` and one file per translation, add them to `portfolio/studies.ts`, and render the route with `<CaseStudyArticle slug="…" />`. A study is a brief and a list of chapters; a chapter is a list of typed blocks (prose, list, features, chips, note, personas, metrics, stage), defined in [schema.ts](schema.ts). The chapter `key` must be the same in every language: it is the chapter's address. The languages written must match `translated` in the project file.

**A figure.** Every entry in `metrics` states its `source`: `measured`, `estimated` or `illustrative`. Non-numeric chips (platforms, deliverables) go in `highlights`.

**An audio item.** Transcode the recording first, put it in `public/audio/<slug>.m4a` (or `<slug>-<locale>.m4a` when there is more than one language), then create `audio/<slug>.ts` and add it to `audio/index.ts`. Recordings are speech, so they are AAC, mono, 64 kbps, with the index at the front so playback starts while the file is still downloading:

```
ffmpeg -i recording.wav -map 0:a:0 -vn -ac 1 -c:a aac -b:a 64k -movflags +faststart public/audio/<slug>.m4a
```

`-map 0:a:0 -vn` drops embedded cover art, which once made a five-minute recording 18 MB. Write the `duration` the file actually has; `ffmpeg -i <file>` prints it.

**A prompt.** Create the file and add it to `prompts/index.ts`.

## What is checked

- **Types.** A missing or misspelt field is a TypeScript error, so `tsc` and `next build` fail.
- **`npm run lint:content`** (also part of `prebuild`, `precommit` and CI) checks what types cannot: registered files, real dates, a body for every language, assets that exist under `/public` with the exact letter case, slugs that resolve, routes that exist, prompt variables that match their template, article bodies that stay inside the article format, and recordings that are `.m4a` and together under 25 MB.

## Rules for files in this folder

- Use relative imports only. The validator loads these modules in plain Node, where `@/` does not resolve.
- `blog/body.ts` reads from disk. Import it from server components only.

## Article format

A body is a small, explicit subset of Markdown, defined in [blog/markdown.ts](blog/markdown.ts). Nothing is inferred from wording.

| Write | Get |
| :--- | :--- |
| `## Section` | A numbered section, listed in the table of contents |
| `### Sub-section`, `#### Label` | Lower headings |
| `- item` or `* item` | Bulleted list |
| `1. item` | Numbered list |
| `> quote`, with a last line `> — Name` | Quote with attribution |
| A fenced block | Code |
| `**strong**`, `*emphasis*`, `` `code` ``, `[text](https://…)` | Inline marks |

The first paragraph is set as the lead. Do not repeat the title in the body and do not use `#`: the page title is the only top-level heading. Section ids are positional (`section-2`), so a link to a section works in every language as long as the translations keep the same sections.
