# ALUX.SPACE — Comprehensive Ecosystem Redesign Masterplan

> **Scope:** Main Website · Design System · Editorial Blog · Audio & Podcast Hub · Prompt Lab · Portfolio Hub · All 12 Case Studies · Mobile Case Study Apps (iOS 26 & Android 16) · Desktop Case Study Applications  
> **Stack:** Next.js 15 (Static Export) · React 19 · TypeScript 5 · Tailwind CSS v4 · Framer Motion 12  
> **Languages & Direction:** English (`en`, LTR) · Suomi (`fi`, LTR) · العربية (`ar`, RTL)  
> **Themes:** Daylight Paper (`light`) · Obsidian Emerald (`dark`) · Cosmic Aurora (`colorful`)

---

## 1. Executive Vision & North Star

`alux.space` already contains an unusually rich body of work: a multi-theme design system, two homepage variants, a bilingual blog, an audio/podcast library, a prompt gallery, twelve portfolio case studies, six mobile OS prototypes (iOS & Android across three products), a full desktop collaboration/admin portal, and an executive presentation exporter.

However, because these surfaces evolved across different iterations, **the craft is fragmented**:
- Visitors encounter competing visual languages (calm bento on `HomeModern` vs. heavy neon glass on `HomeClassic`, `AudioLibrary`, and `AdminPortal`).
- Case studies read like uniform deliverable checklists rather than high-stakes product leadership narratives, while five AI-focused studies sit behind `coming-soon` states.
- The interactive prototypes—your strongest proof of seniority—open in detached browser tabs, wrap Android 16 inside an iPhone Dynamic Island frame, and share nearly identical layouts beneath swapped CSS classes.
- Several core surfaces live in 50 KB–171 KB monolithic files with inline English/Finnish strings that block full Arabic (`ar`) RTL rollout and long-term maintainability.

### The North Star: *"Editorial Precision Meets Living Systems"*

Redesign `alux.space` into **one cohesive, studio-grade product & editorial ecosystem** that positions **Ali Al-Zuhairi** at the intersection of **Product Strategy, AI-Native UX, and Design Systems Leadership**:

1. **Editorial Calm on Reading Surfaces:** Typography-first hierarchy, generous whitespace, disciplined color accents, and effortless scannability across Home, Blog, and Case Study prose.
2. **Authentic Platform Fidelity on Interactive Surfaces:** True-to-platform **iOS 26 Liquid Glass**, **Android 16 Material 3 Expressive**, and **Linear/Vercel-caliber Desktop Workbenches** inside case study applications.
3. **Show, Don't Just Tell:** Embed live, interactive miniature and full-stage prototypes *directly inside* the homepage and case studies—with guided UX annotations explaining *why* decisions were made.
4. **Token-Pure, Zero-Monolith Architecture:** Every component consumes semantic CSS variables from `tokens.css` (zero manual `isLight ? ... : isColorful ? ...` class soup), and every file stays modular (<350 LOC).
5. **Trilingual & RTL-Native by Default:** Complete parity across `en`, `fi`, and `ar` using typed content schemas and CSS logical properties (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`).

---

## 2. Current-State Diagnostic (Grounded in Repository Audit)

| Surface | Key Files Today | Core UX & Architectural Bottlenecks |
| :--- | :--- | :--- |
| **Global Shell & Routing** | `src/app/layout.tsx`, `Navigation.tsx` (32 KB), `Footer.tsx`, `src/app/{blog,admin,prompt,coming-soon}` | Duplicate non-locale routes alongside `src/app/[locale]/*`; complex nav dropdowns with hash-link coupling; no `Cmd+K` global navigation; no persistent audio mini-player across route transitions. |
| **Main Homepage** | `HomePage.tsx`, `HomeModern.tsx` (45 KB), `HomeClassic.tsx` (32 KB), `HomeDesignSwitch.tsx` | Maintaining two divergent homepages doubles maintenance; `HomeModern` hardcodes `COPY` in TSX (`en`/`fi` only, blocking `ar`); portfolio preview cards are static rather than interactive. |
| **Design System & `/design`** | `design-system/tokens.css` (49 KB), `tokens.ts`, `app/design/page.tsx` (156 KB) | Strong token foundation exists, yet downstream pages bypass it with hardcoded theme ternaries; `/design` is a single 156 KB file rather than a modular, linkable living system studio. |
| **Blog** | `app/blog/posts/data.ts` (54 KB), `ClientBlogPage.tsx`, `BlogContent.tsx` (18 KB), `BlogPostHeader.tsx` | All posts & translations live in one 54 KB TS file; category translations hardcoded in `ClientBlogPage.tsx`; confusing `Standard/Overlay` toggle; lacks sticky TOC, rich callouts/diagrams, essay audio sync, and `ar` content. |
| **Audio & Podcast** | `PodcastPlayer.tsx` (57 KB), `ui/AudioPlayer.tsx` (49 KB), `AudioLibrary.tsx` (17 KB) | >106 KB of duplicated player logic across two separate components; manual gray/theme ternaries; playback stops when navigating to read a blog post or case study. |
| **Prompt Lab** | `components/prompt/PromptGallery.tsx` (43 KB) | English-only archive of historical site-refactoring prompts; disconnected from your AI UX case studies (*PromptForge*, *Prompt as UX*, *Delegate*). |
| **Portfolio & 12 Case Studies** | `app/[locale]/portfolio/page.tsx`, `PortfolioClient.tsx`, 11 `*Client.tsx` files (11 KB–64 KB each) | Narrative copy hardcoded inside TSX; 5 AI case studies stuck in `coming-soon` (with `fi` copy-pasted from `en` in `AxiomClient.tsx` etc.); `/portfolio/collaboration` duplicates `/portfolio/workflow`; formulaic "100% progress bar" sections instead of trade-offs and interactive proof; prototypes open only via `target="_blank"`. |
| **Mobile Apps (3 Apps × 2 OS)** | `app/mobile/layout.tsx`, `shared/themes.ts`, `MarketIntelligenceApp.tsx` (89 KB), `workflow/DashboardView.tsx` (62 KB), `jobseeking/**` | `mobile/layout.tsx` puts an iPhone Dynamic Island frame & `'Market Intelligence Pro'` title on *all* apps (including Android 16!); iOS and Android share identical DOM structure with only class swaps; mandatory 4-step intro gate on every load; heavy view duplication across apps. |
| **Desktop Case Study Apps** | `app/[locale]/portfolio/workflow/admin/page.tsx` (171 KB / 2,047 lines), `task/app/presentation/page.tsx` (68 KB + 56 KB) | `admin/page.tsx` disables design-system lint rules and packs 8 views + modals + mock data into 2,047 lines; lacks URL state, deep table/drawer interactions, and responsive ergonomics; `presentation` deck is isolated from the design system and light-mode-only. |

---

## 3. Architecture Overview

```mermaid
flowchart TB
    subgraph Foundations["Layer 1 · Alux Foundations (Design System 2.0)"]
        Tokens["Semantic Tokens (CSS Vars + TS)\nLight · Dark · Cosmic · Elevation Tiers"]
        Type["Editorial + UI + Mono + Arabic Type Scale\nFluid clamp() · Tabular Numerals · RTL Logical CSS"]
        Primitives["Token-Pure UI & Editorial Primitives\nZero Theme Ternaries · WCAG 2.2 AA · Motion Presets"]
    end

    subgraph Shell["Layer 2 · Unified App Shell & Content Engine"]
        Nav["Adaptive Glass Header + Cmd+K Omnibar"]
        AudioDock["Global Persistent Mini-Player & Transcript Sheet"]
        ContentSchemas["Typed Trilingual Content Layer (en · fi · ar)\nMDX Essays · Structured Case Studies · Prompt Specs"]
    end

    subgraph Surfaces["Layer 3 · Redesigned Public Surfaces"]
        Home["Single Iconic Homepage\nEditorial Hero · Live Bento Previews · Impact Ledger"]
        Editorial["Blog Magazine + Audio Studio + AI Prompt Lab"]
        Portfolio["Tiered Portfolio Hub + 12 Story-Driven Case Studies\nInline Interactive Prototype Stages"]
        DSStudio["/design Living System & Token Inspector"]
    end

    subgraph Apps["Layer 4 · Case Study Applications (Alux Device Studio)"]
        MobileApps["3 Dual-OS Mobile Apps\nWorkflow · Market Intelligence · Career Coach\niOS 26 Liquid Glass vs Android 16 M3 Expressive"]
        DesktopApps["Desktop Product Workbenches\nWorkflow Collaboration Portal · Healthcare Prioritization Sim\nPromptForge Studio · Axiom Inspector"]
    end

    Foundations --> Shell --> Surfaces --> Apps
```

---

## 4. Part I — Design System 2.0 ("Alux Foundations") & Global Shell

### 4.1 Typography & Optical Hierarchy
Move away from the generic `Poppins + Roboto` pairing toward a sharper editorial + product-UI system:
- **Display & Editorial Headings (`--font-display`):** **Plus Jakarta Sans** or **Instrument Sans** (tight tracking `-0.025em` to `-0.04em` on hero/H1, crisp geometric authority).
- **UI & Long-Form Body (`--font-sans`):** **Inter** (with `cv02`, `cv03`, `cv04`, `cv11` OpenType features enabled for high-legibility interfaces and dense mobile/desktop apps).
- **Data, Metrics, Prompts & Financial Tickers (`--font-mono`):** **JetBrains Mono** (`font-variant-numeric: tabular-nums` enforced on all KPIs, stock prices, timestamps, reading progress, and prompt variables).
- **Arabic (`ar` RTL) Pairing (`--font-arabic`):** **IBM Plex Sans Arabic** (or tuned **Tajawal** with matched `line-height: 1.75` and optical scale multiplier `1.06x` so Arabic headings and UI labels feel native alongside Latin).
- **Fluid Type Tokens:** Define `--text-display`, `--text-h1`..`--text-h4`, `--text-body-lg`, `--text-body`, `--text-caption`, and `--text-micro` using `clamp()` in `src/design-system/tokens.css`.

### 4.2 Surface Elevation & Three-Theme Refinement
Keep the signature three-theme identity, but enforce a **strict 4-tier surface hierarchy** (`--bg-canvas`, `--bg-surface-1`, `--bg-surface-2`, `--bg-surface-floating`) so components never write `if (theme === 'light') ... else if (theme === 'colorful')`:

| Theme | Aesthetic Direction | Canvas (`--bg-canvas`) | Surface 1 (`--bg-surface-1`) | Primary Accent (`--primary`) | Signature Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Daylight Paper (`light`)** | Warm architectural paper, ink-sharp contrast, subtle hairline borders, zero muddy shadows | `#FAF9F6` (warm alabaster) | `#FFFFFF` with `1px solid rgba(15,23,42,0.08)` | Indigo `#4338CA` (AA+ contrast) | Editorial reading, executive clarity |
| **Obsidian Emerald (`dark`)** | Deep carbon-slate surfaces, subtle top-edge specular highlight, precision emerald signal | `#090B0E` | `#11141B` with `1px solid rgba(255,255,255,0.07)` | Emerald `#34D399` | Technical depth, financial & admin density |
| **Cosmic Aurora (`colorful`)** | Deep nocturnal indigo canvas where aurora violet/magenta/cyan gradients appear *only* on focal accents & hero moments | `#080716` | `#100E24` with `1px solid rgba(167,139,250,0.14)` | Violet `#A78BFA` + Aurora mesh | Signature brand identity (default) |

> **Key Rule — Reserve Gradient Energy for Focal Points:** At most **one** cosmic/aurora surface per viewport. Every supporting card sits on quiet `--bg-surface-1` with crisp hairline borders so primary CTAs and interactive stages command immediate attention.

### 4.3 Motion Choreography
Standardize motion into two distinct modes in `src/design-system/tokens.ts`:
- **Editorial Mode (Home, Blog, Case Study Prose):** Calm opacity + `8px–12px` vertical settle (`cubic-bezier(0.22, 1, 0.36, 1)`, `280ms–420ms`), zero gratuitous bouncing or floating background orbs that compete with reading.
- **Application Mode (Mobile & Desktop Prototypes):** Tactile spring physics (`stiffness: 380, damping: 32`), shared-element `layoutId` pills, gesture-driven sheets, and instant `120ms` press feedback.
- **Accessibility Guarantee:** Respect `prefers-reduced-motion: reduce` globally via `SmoothMotionProvider`—collapsing spatial translations to instant cross-fades.

### 4.4 Global Shell, Navigation & Routing Consolidation
1. **Adaptive Top Bar (`Navigation.tsx` refactor):**
   - Clean, single-row floating capsule header on desktop: **Brand Mark** · **Work** (clean mega-popover showing the 3 Flagship Prototypes with live thumbnails + Case Study categories) · **Writing** (Blog) · **Listening** (Audio/Podcast) · **Lab** (Prompts & Design System) · **`Cmd+K` Search Trigger** · **Theme & Language (`EN / FI / ع`) Switchers**.
   - Mobile navigation: Bottom-anchored thumb-friendly sheet or crisp full-screen editorial drawer with zero nested accordion clutter.
2. **Global `Cmd+K` / `Ctrl+K` Command Palette (`<CommandMenu />`):**
   - Instant keyboard/touch search across all 12 case studies, 9 prototype routes (iOS/Android/Desktop), blog articles, podcast episodes, prompt templates, and quick actions (*Switch to Dark/Light/Cosmic*, *Switch to Suomi/Arabic/English*, *Copy Email*, *Open LinkedIn*).
3. **Persistent Global Audio Mini-Player:**
   - Starting an episode in `/audio` or clicking *"Listen to Essay"* in `/blog/[slug]` mounts a sleek, non-intrusive bottom mini-player docked above the viewport edge that persists across client-side navigation.
4. **Route Cleanup:**
   - Consolidate duplicate non-locale routes (`src/app/blog`, `src/app/prompt`, `src/app/admin`, `src/app/coming-soon`, `src/app/portfolio/workflow/admin`) so `src/app/[locale]/*` is the single canonical source of truth, using lightweight `LocaleRedirect` wrappers only where legacy external links require them.

---

## 5. Part II — Main Website Redesign

### 5.1 Unifying the Homepage (`src/components/home/`)
Retire `HomeClassic.tsx` and `HomeDesignSwitch.tsx` in favor of **one definitive, high-craft Homepage** that combines the editorial restraint of `HomeModern` with live interactive product proof:

1. **Section 1 — Editorial Hero (Above the Fold):**
   - Subtle status pill (*"Product Owner & Design Leader · Webropol, Helsinki"* + live availability indicator).
   - High-impact typographic statement: *"Turning complex enterprise & AI systems into products people trust."*
   - Refined portrait card paired with live-derived experience metrics (`ExperienceStats`) and two clear CTAs: **Explore Selected Work** (primary) and **Launch Live Prototypes** (secondary, jumps directly to interactive switcher).
2. **Section 2 — Flagship Interactive Work Stage (New Signature Moment):**
   - Instead of static thumbnail cards, showcase the **3 Flagship Product Ecosystems** (*Workflow Platform*, *Market Intelligence*, *Job Seeker*) as full-width/bento **Live Interactive Cards**:
     - Hovering or tapping lets the visitor toggle `iOS 26` · `Android 16` · `Web Portal` previews inline, see 3 quantified impact metrics, and click **Read Case Study** or **Try Live App**.
3. **Section 3 — Strategic & AI-UX Case Study Index:**
   - Clean 2×3 editorial list/grid highlighting *Healthcare Prioritization*, *Inclusive Design System*, *Axiom*, *PromptForge*, *Delegate*, and *Game Strategy* with role tags and decision summaries.
4. **Section 4 — Leadership & Craft Bento ("At a Glance"):**
   - **Career Trajectory:** Interactive timeline (Webropol, Reslink Solutions) with expandable impact bullets rather than a multi-step wizard modal.
   - **Operating Model:** Product Strategy × AI Architecture × Design Systems × Cross-Team Delivery.
   - **Trilingual & Global Context:** English, Finnish, Arabic fluency + international multi-team leadership.
5. **Section 5 — Writing & Voice (Integrated Editorial Strip):**
   - Side-by-side feature of the **Latest Essay** (from `/blog`) and **Featured Audio Episode** (from `/audio`, playable inline in 1 click).
6. **Section 6 — Executive Endorsements & High-Trust Footer:**
   - Replace `TestimonialWordCloud.tsx` with a high-trust **Editorial Quote Ledger** (`TestimonialCarousel` refined with colleague role, company context, and highlighted key phrase) leading into a clean contact & social colophon.

### 5.2 `/design` → Living Design System Studio
Refactor `src/app/design/page.tsx` (currently 156 KB in one file) into modular route/tab views (`tokens`, `typography`, `surfaces`, `components`, `motion`, `rtl-accessibility`):
- Live **Theme × Direction Matrix** (preview any component simultaneously in `Light`, `Dark`, `Cosmic`, and `LTR` / `RTL`).
- Real-time computed contrast ratio badges (WCAG AA/AAA) read directly from active CSS variables.
- Direct cross-link with the **Axiom** and **Inclusive Design System** case studies as live proof of systems engineering.

---

## 6. Part III — Content Ecosystem: Blog, Audio & Prompt Lab

### 6.1 Blog Redesign (`/[locale]/blog` & `/[locale]/blog/[slug]`)
1. **Modular Content Layer (Retiring `posts/data.ts` 54 KB Monolith):**
   - Move articles into `src/content/blog/<slug>/{en,fi,ar}.mdx` (or structured TypeScript content blocks per slug) with strict typed frontmatter: `title`, `subtitle`, `publishedAt`, `updatedAt`, `readTime`, `category`, `tags`, `audioSlug`, `relatedCaseStudies`, `featured`, and `coverImage`.
   - Move all category/tag labels into `src/locales/{en,fi,ar}/common.json`.
2. **Blog Index (`/[locale]/blog`) — Magazine Layout:**
   - **Lead Editorial Hero Card** for the featured essay (2-column asymmetric split with cover art, thesis summary, reading time, and *"Listen · 6 min"* badge if audio exists).
   - **Topic Filter Pills + Instant Search** (retiring the `Standard / Overlay` view toggle that obscured descriptions).
   - Clean typographic article rows/cards grouped by topic or year.
3. **Article Reading Experience (`/[locale]/blog/[slug]`):**
   - **3-Column Desktop Editorial Grid:** Left margin (back link + share + audio trigger), Center `65ch` optimal reading measure, Right sticky **Table of Contents** with scroll-spy active section indicator + reading time remaining.
   - **Rich Editorial Blocks:** `<Callout variant="insight|warning|framework" />`, `<PullQuote />`, `<InteractiveDiagram />`, `<CodeAndPromptBlock />`, and `<MarginNote />`.
   - **Audio-Essay Sync:** One-click *"Listen to this article"* bar at the top of the post that hands off to the global persistent audio dock.
   - **Contextual Conversion Footer:** Author bio card + *"Related Case Study"* bridge card (e.g., an AI essay links directly into *PromptForge* or *Workflow Platform*) + Next/Previous article navigation.

### 6.2 Audio & Podcast Studio (`/[locale]/audio`)
1. **Single Unified Audio Engine:**
   - Merge `PodcastPlayer.tsx` (57 KB) and `ui/AudioPlayer.tsx` (49 KB) into one token-pure architecture:
     - `AudioContext` (global playback state, queue, current timestamp, playback speed `0.8x–2x`, sleep/mute, active chapters).
     - `<GlobalMiniPlayer />` (persistent slim bottom bar across the site when playing).
     - `<AudioStudioPlayer />` (full episode view on `/[locale]/audio/[slug]` with interactive waveform scrubber, chapter markers, and **time-synced clickable transcript**).
2. **Curated Show Format:**
   - Organize audio into clear series (*AI & Product Leadership*, *Case Study Deep-Dives*, *Essay Narrations*) with language badges (`EN`, `FI`, `AR`).

### 6.3 AI Prompt & Agent UX Lab (`/[locale]/prompt`)
Transform `/prompt` from a static list of old website-building prompts into a **Signature AI UX Pattern Library**:
- Curate real, reusable prompts & system instructions across **Product Discovery**, **Design Critique**, **Design Token Generation**, **Agent Guardrails**, and **UX Microcopy**.
- **Interactive Prompt Workbench Card:** Variable chips (`{{persona}}`, `{{constraint}}`) that visitors can edit live, one-click copy, model compatibility notes, and a preview tab showing the structured output or UI artifact produced.
- Localized UI chrome across `en`, `fi`, and `ar` (while keeping technical prompt code blocks copyable in canonical form with localized explanations).

---

## 7. Part IV — Portfolio Hub & All 12 Case Studies Redesign

### 7.1 Portfolio Information Architecture & Curation
Organize the 12 case studies into three clear, intentional tiers on `/[locale]/portfolio` (and canonicalize `/portfolio/collaboration` → `/portfolio/workflow` to eliminate duplicate content):

| Tier | Projects | Format & Differentiator |
| :--- | :--- | :--- |
| **Tier 1 · Flagship Product Ecosystems** | 1. **Workflow Platform** (`iOS` + `Android` + `Web Portal`)<br>2. **AI Market Intelligence** (`iOS` + `Android` + `Architecture`)<br>3. **Career Coach / Job Seeker** (`iOS` + `Android`) | Full executive narrative + **inline interactive multi-platform stage** + full-screen Device/Desktop Studio. |
| **Tier 2 · Strategy, Governance & Systems** | 4. **Healthcare Product Prioritization** (+ *Interactive Trade-off Simulator & Executive Deck*)<br>5. **Inclusive Design System** (+ *Live Accessibility Audit Sandbox*)<br>6. **Game Development Strategy** (+ *Retention & Economy Model Visuals*) | Deep product management & systems narratives with interactive decision models, frameworks, and measurable business outcomes. |
| **Tier 3 · AI-Native UX Series** *(Graduating all 5 from `coming-soon` to Published)* | 7. **PromptForge** (+ *Desktop Prompt-to-UI Workbench*)<br>8. **Axiom** (+ *AI Token & Contrast Inspector*)<br>9. **Delegate** (*Human-in-the-Loop Agentic Trust Patterns*)<br>10. **Intelligence by Design** (*Live Product AI Impact Telemetry*)<br>11. **Prompt as UX** (*Conversational Ergonomics & Failure Recovery*) | Concise, high-signal **Interactive Design Essays & Mini-Labs** (1,200–1,800 words + 1 interactive pattern demo each) so zero portfolio items remain dead-end `coming-soon` placeholders. |

### 7.2 New Case Study Anatomy (Replacing the Generic Checklist Template)
Refactor all `*Client.tsx` monoliths into data-driven pages (`src/content/portfolio/<slug>/{en,fi,ar}.ts`) rendered through a modular **Editorial Case Study Kit**:

```mermaid
flowchart LR
    A["01 · Executive Brief\nRole · Scope · 3 Headline Metrics\n'Jump to Live Prototype'"] --> B["02 · Problem & Stakes\nUser Pain · Business/Compliance\nConstraints · Why Now"]
    B --> C["03 · Strategic Trade-offs\nOptions Considered · Key Architecture\n& Prioritization Decisions"]
    C --> D["04 · Live Interactive Stage\nEmbedded iOS / Android / Desktop\nPrototype + Guided Hotspots"]
    D --> E["05 · Craft & System Details\nAI Trust UX · Edge Cases · Tokens\nAccessibility & RTL Proof"]
    E --> F["06 · Impact & Retrospective\nMeasured Outcomes · Learnings\nNext Case Study Bridge"]
```

- **Retire Fake "100% Progress Bars":** Replace generic *"Delivery Phase: Documentation 100%, QA 100%"* bars with authentic artifacts: **Decision Matrices**, **Before / After UI Comparisons** (`<BeforeAfterSlider />`), **System Architecture Explorers** (upgrading `AppArchitectureModal` into an inline interactive diagram), and **Annotated UI Callouts**.
- **Sticky Chapter Rail (`CaseStudyProgress` 2.0):** Left/top minimal chapter scrubber + reading progress + persistent **"Try Prototype"** pill button.

---

## 8. Part V — Case Study Applications Redesign (Mobile & Desktop)

This is where `alux.space` becomes unforgettable to hiring executives, founders, and design leaders.

### 8.1 "Alux Device Studio" — Unified Mobile Prototype Wrapper
Replace `src/app/mobile/layout.tsx` and `MobileIntroScreen.tsx` with a studio-grade presentation shell:

1. **Platform-Accurate Hardware Frames (Desktop Viewports `>= 768px`):**
   - **iOS 26 Routes (`/mobile/*/ios`):** Precision **iPhone Pro Titanium Frame** (`393×852` viewport, `52px` corner radius, interactive **Dynamic Island** that expands softly on live alerts/AI activity, status bar with live clock/signal/battery, bottom home indicator).
   - **Android 16 Routes (`/mobile/*/android`):** Precision **Pixel Pro Hardware Frame** (`412×892` logical proportion scaled cleanly, `36px` corner radius, centered **pinhole camera cutout**, Android status bar icons on left/right, M3 gesture navigation bar).
   - **Real Mobile Devices (`< 768px`):** **Zero fake phone bezel!** Render edge-to-edge `100dvh` with `env(safe-area-inset-*)` so opening any prototype on an actual phone feels like an installed native app.
2. **External Studio Control Bar (Outside the Bezel on Desktop, Floating Mini-Pill on Mobile):**
   - **Live OS Switcher:** Toggle `iOS 26 Liquid Glass` ↔ `Android 16 M3 Expressive` **while preserving the current tab/screen state** so reviewers can compare your cross-platform design craft side by side!
   - **Side-by-Side Compare Mode (Desktop XL):** Optional 1-click split view rendering **iOS 26 on the left and Android 16 on the right simultaneously**—an extraordinary portfolio differentiator.
   - **Theme Switcher:** Instant `Light` · `Dark` · `Cosmic` toggle synced with the studio background.
   - **Guided UX Tour Toggle:** Highlights 4–5 numbered pins explaining UX choices (e.g., *"Why citations are inline rather than footnotes"*, *"How M3 tonal elevation replaces iOS blur"*).
   - **Frictionless Entry:** Make onboarding a **non-blocking 1-click "Tour" button** (or skippable on step 1 with `sessionStorage` memory) so visitors reach the live dashboard immediately.
   - **Per-App Dynamic Metadata:** Proper `<title>` and OG metadata per app (*Workflow Platform*, *Market Intelligence*, *Job Seeker*) instead of hardcoded `'Market Intelligence Pro'`.

### 8.2 True Platform Differentiation: iOS 26 vs. Android 16
Go far beyond swapping border-radius classes in `src/app/mobile/shared/themes.ts`—differentiate **chrome, navigation mechanics, surface physics, and ergonomics**:

| Dimension | iOS 26 — *Liquid Glass* | Android 16 — *Material 3 Expressive* |
| :--- | :--- | :--- |
| **Surface Physics** | Multi-layer translucent glass (`backdrop-blur-2xl saturate-180`), `0.5px` inner specular top/left rim highlight, subtle background refraction tinting as content scrolls underneath. | Solid **tonal surface containers** (`surface-container-lowest` → `highest`) with dynamic primary-tinted elevation; crisp contrast without heavy background blur. |
| **Top Navigation** | **iOS Large Title** that smoothly collapses into a centered inline frosted navigation bar on scroll; trailing circular glass action pills. | **M3 Expressive Top App Bar** (left-aligned headline collapsing cleanly on scroll, avatar + tonal icon actions, integrated M3 search bar pill). |
| **Bottom Navigation** | **Floating Liquid Glass Capsule Tab Bar** hovering `16px` above bottom edge with specular pill lens sliding across active tabs; collapses to compact pill when scrolling down. | **Full-width M3 Navigation Bar** with wide stadium active indicator (`64×32px` tonal pill), expressive icon fill swap, plus contextual **M3 Extended FAB** on primary action screens. |
| **Sheets & Modals** | iOS stacked card sheet (`rounded-t-[38px]`) with background scale-down (`scale(0.94)` parent) and grabber detent snap. | M3 Modal Bottom Sheet (`rounded-t-[28px]`) with tonal surface header, drag handle, and spring-driven expansion. |
| **Controls & Motion** | iOS segmented sliding glass picker, iOS spring toggle, swipe-to-action list rows. | M3 Filter/Assist Chips with morphing corner radii on selection (`rounded-xl` → `rounded-full`), M3 expressive spatial springs. |

### 8.3 Redesigning Each of the 3 Mobile Case Study Applications
Extract shared modular primitives (`src/app/mobile/shared/primitives/` — `<CopilotChat />`, `<CitationCard />`, `<InteractiveChart />`, `<PlatformHeader />`, `<PlatformTabBar />`, `<PlatformSheet />`) and elevate each app's domain depth:

1. **App 1 — Workflow Platform Mobile (`/mobile/workflow/{ios,android}`):**
   - Break up `DashboardView.tsx` (62 KB) into focused modules.
   - **Home / Briefing:** Interactive AI Morning Digest where tapping *"3 overdue design reviews"* opens an inline triage drawer to approve, delegate, or ask Copilot—updating badge counts live.
   - **Workspaces:** Filterable active spaces with live sprint burndown sparklines; tapping a workspace opens a **full nested Workspace Detail screen** (Tasks Kanban/List, Docs with AI summary, Active Members, Activity Timeline).
   - **Copilot:** Multi-turn streaming assistant with **interactive workspace action cards** (e.g., *"Create blocker summary"*, *"Draft sprint retro"*) and clickable document citations.
   - **Alerts & Profile:** Priority-triaged notifications (Urgent / Mentions / AI Insights) with swipe-to-resolve + personal focus-time & contribution telemetry.

2. **App 2 — AI Market Intelligence Mobile (`/mobile/market-intelligence/{ios,android}`):**
   - Break up `MarketIntelligenceApp.tsx` (89 KB single file) into `views/{BriefingView,MarketsView,TickerDetailSheet,CopilotView,AlertsView,PortfolioSpaceView}.tsx`.
   - **Institutional Mobile Polish:** Tabular monospace pricing (`JetBrains Mono`), zero visual clutter, high-trust financial hierarchy inspired by Bloomberg / Perplexity Finance / Fey.
   - **Interactive Ticker Deep-Dive:** Tapping any asset (`NVDA`, `AAPL`, `MSFT`, `ASML`) opens a rich detail sheet with **scrubbable timeframe charts (`1D · 1W · 1M · 1Y · ALL`)**, live price/delta readout under finger/cursor, AI Bull vs. Bear thesis synthesis, and expandable **Source-Grounded Citations** (10-K, Q4 Earnings Call transcript snippet with confidence badge).
   - **AI Research Copilot:** Prompt presets (*"Compare NVDA vs AMD gross margin guidance"*, *"Summarize macro rate impact on Nordic SaaS"*) rendering structured comparison tables + cited inline sources right inside the chat stream.
   - **Smart Alert Builder:** Interactive threshold & natural-language alert creator (*"Alert me if NVDA drops >3% or mentions supply constraints in filings"*).

3. **App 3 — Career Coach / Job Seeker Mobile (`/mobile/jobseeking/{ios,android}`):**
   - **Home & Match Feed:** Personalized readiness score + transparent **"Why You Match (94%)"** explainable AI breakdown (Skills overlap · Commute distance · Shift fit · Pay range).
   - **Jobs Discovery:** Interactive filter chips (Immediate start, Weekend, Remote/Hybrid, English-friendly Helsinki gigs), saved-jobs bookmarking with live state, and **1-Tap Smart Apply Sheet** that previews a tailored AI cover note editable before submission.
   - **AI Career Coach (Copilot):** Switchable modes—*CV Critiquer*, *Cover Letter Tailor*, and **Interactive Mock Interview** (poses a role-specific question, lets user pick/type an answer, and scores clarity).
   - **Living CV Profile:** Interactive skill tags, weekly availability grid toggle, and application pipeline tracker (*Applied → Viewed → Interview*).

---

### 8.4 Redesigning Desktop Case Study Applications

```mermaid
flowchart TB
    subgraph DesktopSuite["Desktop Case Study Applications Suite"]
        WP["1 · Workflow Collaboration Portal\n/[locale]/portfolio/workflow/admin\nEnterprise Workspace + Docked AI Copilot"]
        HC["2 · Healthcare Prioritization Workbench\n/[locale]/portfolio/healthcare-prioritization\nRICE / Clinical Risk Simulator + Deck Exporter"]
        PF["3 · PromptForge Desktop Studio\n/[locale]/portfolio/promptforge\nSplit-Pane Prompt → Tokenized UI Builder"]
        AX["4 · Axiom System & A11y Inspector\n/[locale]/portfolio/axiom & /design\nAI Token Naming + Live WCAG Remediation"]
    end
```

#### 1. Workflow Collaboration & Admin Portal (`/[locale]/portfolio/workflow/admin`)
Decompose `src/app/[locale]/portfolio/workflow/admin/page.tsx` (**171 KB / 2,047 lines**) into `src/apps/workflow-portal/` with zero ESLint bypasses:
- **Shell Architecture (Linear / Vercel / Raycast Aesthetic):**
  - Crisp 3-zone desktop workspace: **Collapsible Left Rail** (`240px` ↔ `64px` icon rail) · **Fluid Main Stage** with sticky breadcrumb/filter toolbar · **Resizable/Toggleable Right Copilot & Inspector Drawer** (`360px`).
  - **Studio Top Bar:** Context indicator (*"Workflow Collaboration Portal · Interactive Case Study App"*), `Back to Case Study` link, `Cmd+K` Omnibar, Theme (`Light / Dark / Cosmic`) & Locale switcher.
  - **URL-Synced Navigation:** Sync active section (`?tab=dashboard|workspaces|users|copilot-logs|alerts|analytics|settings`) so deep links work and browser Back/Forward behaves naturally.
- **Upgraded Interactive Views:**
  - **Executive Overview (`start` / `dashboard`):** Live KPI strip with period comparison (`7d / 30d / QTD`), interactive workspace health matrix, and bottleneck triage queue that mutates shared portal state.
  - **Workspaces & Users:** Real client-side search, multi-column sort, role/status filter pills, bulk selection bar, and **slide-over detail drawer** to edit permissions, inspect activity, or trigger AI workspace summaries.
  - **Copilot Audit & Telemetry Logs (`copilot-logs`):** Enterprise AI governance view—inspect prompt/response traces, token latency, citation confidence scores, guardrail flags, and user thumbs-up/down feedback.
  - **Alerts & Automation Builder (`alerts-config`):** Visual `IF trigger → THEN channel + AI summary` rule configurator with live test-fire toast.
  - **Responsive Tablet/Mobile Ergonomics:** Clean off-canvas sidebar + stacked data cards below `1024px` so the desktop app never breaks on smaller screens.

#### 2. Healthcare Prioritization Workbench & Executive Deck (`/[locale]/portfolio/healthcare-prioritization`)
Unify `HealthcarePrioritizationClient.tsx` and the standalone `src/task/app/presentation/` (124 KB) into a cohesive executive experience:
- **Interactive Backlog Trade-Off Simulator (Embedded Desktop App):** Visitors can adjust strategic weights (*Patient Safety & Compliance*, *Clinical UX Impact*, *Engineering Debt Reduction*, *ARR Growth*) via sliders and watch backlog items re-rank in real time with conflict-resolution rationale.
- **Theme-Aware Executive Slide Mode + Export:** Modernize the Buddy Healthcare presentation viewer to use `Alux Foundations` tokens (supporting Light/Dark/Cosmic + keyboard arrow navigation + fullscreen presenter view) while preserving 1-click **PDF / PPTX / DOCX export** (`exportUtils.ts`).

#### 3. PromptForge Desktop Studio (`/[locale]/portfolio/promptforge`)
Bring *PromptForge* out of `coming-soon` with an embedded **Desktop Split-Pane Studio**:
- **Left Pane:** Structured prompt composer (Intent, Target Persona, Platform `iOS / Android / Web`, Density, Tone, Guardrails) + Preset Scenarios.
- **Right Pane:** Live rendered UI wireframe/high-fidelity component preview + inspectable design-token JSON & generated accessibility checklist.

#### 4. Axiom Token & Accessibility Workbench (`/[locale]/portfolio/axiom`)
Bring *Axiom* out of `coming-soon` with an embedded **AI Design System Inspector**:
- Select any UI primitive (`Button`, `Card`, `Modal`, `Input`, `Alert`), simulate vision/motor/RTL states (`Protanopia`, `Low Contrast`, `200% Text Zoom`, `Arabic RTL`), and inspect automated WCAG 2.2 AA remediation diffs.

---

## 9. Trilingual (`en` · `fi` · `ar`) & RTL Engineering Plan

`src/i18n.ts` and `src/app/layout.tsx` already lay thoughtful groundwork (pre-paint `lang`/`dir` bootstrap, `ar-u-nu-latn` Western numerals, `machineTranslated` disclosure badge). To complete full 3-language parity across the redesigned site:

1. **Zero Inline Copy in TSX Components:**
   - Extract all remaining hardcoded strings in `HomeModern`, `PortfolioClient`, `ClientBlogPage`, `AudioLibrary`, `PromptGallery`, and all 11 `*Client.tsx` files into typed dictionaries (`src/locales/{en,fi,ar}/`) and per-slug content files (`src/content/{blog,portfolio}/`).
2. **Logical CSS Audit (Enforced via ESLint):**
   - Replace remaining physical directional classes (`ml-*`, `mr-*`, `pl-*`, `pr-*`, `left-*`, `right-*`, `text-left`, `text-right`, `rounded-l-*`, `rounded-r-*`, `border-l`, `border-r`) with logical equivalents (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`, `text-end`, `rounded-s-*`, `rounded-e-*`, `border-s`, `border-e`).
3. **Directional Motion & Iconography:**
   - Add a `useDirection()` hook (`dir === 'rtl' ? -1 : 1`) so horizontal tab slides, carousels, swipe gestures in `MobileIntroScreen` / mobile tabs, and directional icons (`arrow_forward`, `chevron_right`, breadcrumbs) mirror naturally in Arabic.
   - Keep code snippets, URLs, financial tickers (`$NVDA +4.2%`), and terminal logs explicitly `dir="ltr"`.
4. **Automated Build Gate:**
   - Extend `scripts/validate-locales.js` and `scripts/seo-build.js` to validate `en`, `fi`, and `ar` key completeness, `hreflang` alternates, and localized sitemaps on every `npm run precommit` and `npm run build`.

---

## 10. Performance, Accessibility & Quality Budgets

Because `next.config.js` uses `output: 'export'` (`images: { unoptimized: true }`), image and bundle discipline must happen at build/authoring time:

- **Pre-Optimized Asset Pipeline:** Add a lightweight build/asset script (`scripts/optimize-images.mjs`) converting large `.jpg`/`.png` covers in `public/images/**` into responsive `.webp`/`.avif` variants with explicit `width`/`height` to guarantee `CLS < 0.02`.
- **Code-Splitting Heavy Interactive Apps:** Lazy-load embedded prototype stages (`next/dynamic` with lightweight skeleton frames) so case study prose paints instantaneously (`LCP < 1.6s`) and desktop/mobile app bundles load only when scrolled into view or interacted with.
- **File Modularity Guardrail:** Target `< 350 lines` per component file (eliminating all 50 KB–171 KB single-file monoliths) and `0` `eslint-disable design-system/no-raw-html-elements` suppressions.
- **WCAG 2.2 AA Compliance:**
  - Minimum `4.5:1` contrast for normal text and `3:1` for UI borders/icons across **all three themes** (`light`, `dark`, `colorful`).
  - Full keyboard operability (`Tab`, `Escape`, arrow-key roving tabindex on tabs/menus, `FocusTrap` on modals/drawers, visible `:focus-visible` rings).
  - Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<article>`, `<aside>`, `<footer>`) and `LiveRegion` announcements for filter changes and AI Copilot responses.

---

## 11. Phased Execution Roadmap

> **Progress (7 Dec 2026):** the roadmap was re-baselined in [REDESIGN_STRATEGY.md §9](REDESIGN_STRATEGY.md#9-roadmap), which puts foundations ahead of surfaces. Progress is tracked there: Phases 0 (Stabilise) and 2 (Content layer) are done, Phase 1 (Type and foundations) is built and awaiting review, Phase 3 (Reading surfaces) is built, with its mobile performance target not yet met, and Phase 4 (Portfolio) is in progress: the case-study kit, the hub and the Workflow study are done. Phase 5 (Mobile apps) is in progress too: the device kit, the studio and the Workflow app are done. In terms of the phases below, that covers the typography and token half of Phase 1, the homepage consolidation in Phase 2, the move of blog, portfolio, audio and prompt content out of components, and the blog, audio and Prompt Lab work in Phase 2 below.

Each phase is scoped to ship cleanly, pass `npm run precommit` and `npm run build`, and leave the site in a deployable state at every milestone.

| Phase | Milestone | Key Deliverables & Target Directories | Verification Gate |
| :--- | :--- | :--- | :--- |
| **Phase 1** | **Alux Foundations 2.0 & Global Shell** | • Upgrade typography (`Plus Jakarta Sans` / `Inter` / `JetBrains Mono` / `IBM Plex Sans Arabic`), fluid type scale, and 4-tier surface tokens in `src/design-system/`<br>• Build unified `Navigation.tsx`, global `Cmd+K` `<CommandMenu />`, and `<GlobalMiniPlayer />` shell<br>• Consolidate non-locale duplicate routes & complete logical CSS (`RTL`) rules | All 3 themes pass WCAG 2.2 AA contrast audit; `Cmd+K` navigates every route; `en`/`fi`/`ar` shell renders zero hydration or RTL layout shifts. |
| **Phase 2** | **Main Website & Living Design System** | • Unify homepage into a single iconic `HomePage` (retiring `HomeClassic` & `HomeDesignSwitch`) with live interactive flagship previews & localized `en/fi/ar` copy<br>• Modularize `src/app/design/page.tsx` (156 KB → modular studio views with live token/contrast/RTL inspector) | Lighthouse ≥ 96 on `/[locale]/`; zero inline strings in `src/components/home/*`; `/design` bundle reduced by >65%. |
| **Phase 3** | **Editorial Ecosystem (Blog, Audio, Prompt Lab)** | • Migrate `blog/posts/data.ts` (54 KB) to modular `src/content/blog/<slug>/` with trilingual schema<br>• Redesign Blog Index + 3-column Article Reader with sticky TOC, rich callouts, and essay-audio handoff<br>• Merge `PodcastPlayer` + `AudioPlayer` (106 KB) into unified `<AudioEngine />`<br>• Redesign `/prompt` into interactive AI UX Pattern Lab | Every article renders sticky TOC, OG metadata, and structured data; audio persists cleanly while navigating between `/audio` and `/blog`. |
| **Phase 4** | **Portfolio Hub & All 12 Case Studies** | • Extract all 11 `*Client.tsx` narratives into typed `src/content/portfolio/<slug>/{en,fi,ar}.ts`<br>• Build reusable Editorial Case Study Kit (`<DecisionMatrix />`, `<InteractivePrototypeStage />`, `<BeforeAfterSlider />`, `<ArchitectureExplorer />`)<br>• Redesign Portfolio Hub into Tier 1/2/3 showcase; graduate all 5 `coming-soon` AI studies into published interactive essays; redirect `/collaboration` → `/workflow` | Zero `coming-soon` dead ends; all 12 case studies share cohesive editorial rhythm while highlighting unique domain artifacts. |
| **Phase 5** | **Mobile Case Study Apps & Device Studio (`iOS 26` & `Android 16`)** | • Build `<AluxDeviceStudio />` in `src/app/mobile/layout.tsx` (accurate iPhone Pro vs. Pixel Pro frames, side-by-side OS compare mode, guided UX tour, frameless `100dvh` on real phones)<br>• Implement authentic **iOS 26 Liquid Glass** vs. **Android 16 M3 Expressive** nav/sheet/surface mechanics in `src/app/mobile/shared/`<br>• Modularize & upgrade **Workflow**, **Market Intelligence** (89 KB split), and **Job Seeker** mobile apps | Side-by-side iOS 26 vs. Android 16 comparison demonstrates distinct native chrome, motion, and ergonomics; all 6 mobile routes score ≥ 95 mobile usability. |
| **Phase 6** | **Desktop Case Study Applications Suite** | • Refactor `workflow/admin/page.tsx` (171 KB) into modular `src/apps/workflow-portal/` with URL state, sortable tables, detail drawers, and docked AI Copilot<br>• Build interactive **Healthcare Prioritization Simulator** + theme-aware Executive Slide/PDF/PPTX Exporter<br>• Ship **PromptForge Studio** & **Axiom Inspector** desktop mini-apps inside their case studies | Zero files >350 LOC; zero raw-HTML ESLint suppressions; full keyboard (`Cmd+K`, `Esc`, table navigation) and tablet responsiveness. |
| **Phase 7** | **Trilingual Polish, Image Optimization & Final QA** | • Complete `ar` (Arabic RTL) and `fi` (Finnish) translation review & native directional QA across all surfaces<br>• Run WebP/AVIF asset optimization & bundle audit<br>• Full end-to-end `npm run precommit`, `seo:audit`, keyboard/screen-reader sweep, and static export verification | `npm run precommit` & `npm run build` pass with 0 warnings; Lighthouse ≥ 95 across Performance, Accessibility, Best Practices, and SEO in `en`, `fi`, and `ar`. |

---

## 12. Key Strategic Decisions to Confirm Before Phase 1

1. **Homepage Consolidation:** Confirm retiring `HomeClassic` and the `HomeDesignSwitch` floating toggle so `alux.space` presents **one authoritative flagship homepage**.
2. **Default Theme Impression:** Keep **Cosmic Aurora (`colorful`)**—refined with calmer editorial surfaces and reserved focal gradients—as the default first-visit theme, or default to **Obsidian (`dark`)** / **System Preference (`light`/`dark`)** with Cosmic as a signature option?
3. **Arabic (`ar`) Rollout Scope:** Ship `ar` (RTL) across **all public pages + blog + case study narratives** while keeping simulated enterprise mock data inside mobile/desktop app prototypes in English (with localized Studio controls), or localize internal prototype mock data as well?
4. **5 `Coming-Soon` AI Case Studies:** Confirm graduating all five (*PromptForge*, *Axiom*, *Delegate*, *Intelligence by Design*, *Prompt as UX*) into **published concise interactive essays/labs** during Phase 4 & 6 rather than keeping a `Coming Soon` tab on `/portfolio`.
