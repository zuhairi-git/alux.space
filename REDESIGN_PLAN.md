# alux.space redesign plan

**Status:** proposal for review, 26 December 2026. Nothing on the site has changed.

## 1. The idea

**Every world on alux.space already opens like a door. The redesign lets people walk through it.**

When someone changes world today, Hextech opens as a hexagonal iris, Multiverse prints itself in dot by dot, Nebula opens as a ring of light, and Trisolaris opens from a signal line. It lasts about a second. Then the world becomes wallpaper: a pattern fixed behind the page, with flat cards scrolling over it.

In the redesign, the page itself becomes a wall and the frame around your portrait becomes a real opening in it. The first screen looks almost the same as it does now. Then you scroll, the opening grows, you pass through its thickness, and you are standing in that world. The live products, the case studies, your career and the contact card are places further along the same path.

It also suits the subject. The headline promises to turn complex systems into products people trust, and the site would show that by being an unusual space that is easy to find your way in.

## 2. Decisions I need from you

| # | Question | My recommendation |
|---|---|---|
| 1 | Is "the page is a wall, walk through the door" the right direction? | Yes. It grows out of the portals you already have, and the first screen stays familiar. |
| 2 | Should Original get a place to walk into as well? It is the only world with no background scenery today. | Yes, and it matters most, because every new visitor starts there. It gets the quietest scene of the five (section 3). |
| 3 | Layered CSS 3D, or a full 3D engine (WebGL)? | Layered CSS 3D. It is lighter, keeps all text as real text, and recolours itself for every world. The trade-off: you walk past and through things, but you can't circle around an object. |
| 4 | Today every card and line of text fades in as it arrives and fades out as it leaves. Should that stop where there is a walk? | Yes. Two scroll effects at once would fight each other. Pages without a walk keep it. |
| 5 | Should I fix the existing problems in section 13 as part of this? | Yes, first and as a separate change. Two are serious: case studies that stay blank until JavaScript loads, and 164 pages that repeat English text under other languages' addresses. |
| 6 | Which product figures are real? Home shows "92% Copilot Adoption" and "4.9★ Analyst Usability" with no label, while the Portfolio page marks figures as "Illustrative". | Label them on Home now. The redesign puts these figures in the spotlight, so they need to be right first. Only you know which were measured. |

If you approve, I would start with one proof: the first two stops of the home page in Original, light and dark, on desktop and phone, plus the same two stops in Trisolaris. You try it on your own phone before anything else is built.

## 3. Visual direction

### The five worlds

Names, stories, palettes, fonts and shapes are unchanged. What is new is that each world has a wall, a door, a floor, a light source and things that stand in it.

| World | Wall | Door | Beyond it |
|---|---|---|---|
| **Original** | A sheet of warm paper; in dark, a slab of black stone | A clean cut in the sheet, around your portrait | An architect's paper model: white planes, wide steps, a long horizon. In dark, the same model in black with emerald edges. |
| **Nebula** | The night side of a hull | The ring of light it already opens with | Cloud banks and stars at different distances, with the aurora behind them |
| **Multiverse** | A printed comic page | An inked panel you step through | A paper city in layers of halftone print, each layer slightly out of register |
| **Hextech** | An engraved metal plate | The hexagonal iris it already opens with | A tall workshop hall, with an arc-blue core at the far end |
| **Trisolaris** | The hull of an observatory | A round porthole | An observation deck facing the three bodies. The live simulation you already have moves outside the window. |

| World | Light | Panels stand as | Path between stops | Movement |
|---|---|---|---|---|
| **Original** | One tall window; soft, long shadows | Sheets of card standing upright | A thin ruled line | Measured, 400ms |
| **Nebula** | The aurora, from behind | Glass, lit from behind | A trail of light | A slow drift, 400ms |
| **Multiverse** | Flat ink; hard offset shadows | Inked panels with thick edges | The white gutter between panels | Springy, drawn at 12 frames a second, 340ms |
| **Hextech** | The blue core, with brass catching the edges | Engraved plates on stands | A brass inlay in the floor | Heavy and cinematic, 600ms |
| **Trisolaris** | Three bodies; the tint shifts as they move | Glass instruments on the deck | An orbit line | Calm and calculated (see problem 22) |

Original, Multiverse, Hextech and Trisolaris each get a day and a night version. Nebula stays night only, as now. That makes nine looks.

All scenery is original drawing. As today, there are no characters, logos or scenes from the films and series that inspired the worlds.

### Your portrait

The photo stands in the doorway with the world behind it. Its quick facts, the Helsinki clock and the small explanations keep working. As you walk, the photo steps aside and fades before the frame passes the screen. The photo itself is never altered.

### What creates the depth

Tilting cards is the usual shortcut, and it wears thin quickly. This design relies on the things that make real spaces read as deep:

1. **Overlap.** A step covers the foot of a panel. A column passes in front of the light. This does the most work.
2. **Different speeds.** Near things move a lot as you walk; the horizon barely moves.
3. **One light source per world.** Every shadow and lit edge follows it, on every page.
4. **Haze.** Distant layers fade toward the horizon colour.
5. **Thickness.** Walls and panels have a visible edge.
6. **Ground.** Things stand on something. Nothing floats without a reason.

### The layers

Every scene uses the same seven layers, from back to front. That keeps five worlds and 21 case studies consistent.

| Layer | Holds | Movement as you walk |
|---|---|---|
| 1. Sky | Gradient, stars, paper tone | None |
| 2. Far | The three bodies, the core, the horizon | Barely |
| 3. Middle | Columns, city layers, cloud banks | Slow |
| 4. Ground | Steps, deck, floor | Medium |
| 5. **Content** | Headlines, panels, controls (always real text) | Arrives, settles, stays still while you read |
| 6. Foreground | The edge in front of the panels; the wall and its door | Fast |
| 7. Controls | Header, path marker, audio player, phone dock | Fixed to the screen |

### Type and colour

- **Fonts stay** as each world has them, and the changes already agreed in `TYPOGRAPHY_PLAN.md` still apply.
- **The smallest text stays at 12px.** I found nothing smaller on the pages I measured, apart from 11px inside the phone prototypes, which is correct there.
- **Headlines sit in open sky or on the wall,** never over busy scenery.
- **All palettes keep their values.** New scene colours (sky, ground, haze, shadow) are added beside them. The one exception is the darker button colour you already agreed (problem 18).

## 4. Layout, page by page

### Home: one walk, seven stops

| Stop | Existing content | What you experience |
|---|---|---|
| **1. The door** | Name, three roles, headline, description, two buttons, search field, portrait, four experience figures | The wall, with the world visible behind your portrait. Scrolling moves you toward it, the headline slides away beside you, and the frame passes around the screen. |
| **2. Live products** | "Don't just read case studies—test the live applications." with Workflow, Market Intelligence and Career Coach | You arrive in the open. The three products stand in front of you. The switcher turns the chosen one to face you, with its figures, highlights and launch links. |
| **3. Case studies** | Six cards and the link to all studies | Six panels standing on the ground in two rows. |
| **4. The career path** | "From Damascus to Helsinki", current role, three career steps, capabilities, tools | A path leads into the distance with a marker for each job. The newest stands closest and the older ones wait further along, in the order they have today. |
| **5. Writing and podcast** | Featured article and featured episode | A sheltered corner. The episode card stays the one brightly coloured thing in view. |
| **6. Voices and contact** | Endorsements, the closing card, LinkedIn, design system | The path ends. The world goes quiet and the card stands still in front of you. |
| **7. Way out** | Footer, all links | The door you came in by, seen small and far behind you. |

**Length.** Home is already long: 6,849px on a 1440×900 screen and 12,389px on a phone (375×812). So only stops 1, 2 and 4 hold the screen while you walk through them, and the rest scroll normally. I would cap the new page at 1.25 times today's length on desktop, and at **no longer than today** on a phone.

### Portfolio: four halls

The page has four groups: 3 flagships, 3 strategy studies, 5 AI studies and 10 games. Each group becomes a hall with its own depth and the same light.

The covers are ready for this. Each one is drawn in four strengths, from faint to strong, and those become four distances. A cover opens up slightly as you come near.

The filter, the search and the shareable filtered address work exactly as now. Nothing on this page holds the scroll, because people come here to compare and choose.

### Case studies: four kinds, four ways of moving

The cover is the door on every case study. After that, each group gets one movement that suits its subject, so the studies feel related without repeating each other.

| Group | Movement | How it works |
|---|---|---|
| **Flagships** (Workflow, Market Intelligence, Career Coach) | **Into the device** | You walk up to the phone or desktop until the running prototype fills the stage, ready to use. |
| **Strategy and systems** (Healthcare, Inclusive Design System, Game Strategy) | **Around a table** | The decision lies on a table and the evidence stands around it. Choosing one turns the table until it faces you. |
| **AI-native UX** (PromptForge, Axiom, Delegate, Intelligence by Design, Prompt as UX) | **Through, layer by layer** | Request, rules, checks and finished interface become translucent sheets, one behind the other. |
| **Games** (all ten) | **Into the picture** | The key picture grows toward you until you are inside the game's world. The screenshots stand in a row you move along. |

- Each project keeps its own accent colour, cover and chapters.
- One movement per study, near the top. The chapters after it are for reading and scroll normally.
- WarVerse (27 pictures), Hollow County (19) and Cue Masters (14) get a corridor with pictures on both walls. WarVerse needs it most: it is 10,186px long on desktop and 14,258px on a phone.
- Most phone screenshots are 600×1067, so they can grow to about 1.5 times their size before going soft. The effect stays inside that limit.

### Quiet pages: articles, podcast, design system

- **Articles** are for reading. The text sits on one still sheet with the world far behind it. No scroll effects. The table of contents and reading progress stay.
- **Podcast** keeps its five episodes, filters and search. The player at the bottom of the screen is always in front of the scenery and never stops when you walk to another page.
- **Design system** becomes the reference for all of this: the existing sections stay, and it gains specimens for layers, light, panels and movement in every world.

### Tools: AI Lab, prototypes, admin portal

These are for working in, so speed comes first and there are no scroll effects.

- **AI Lab** becomes a workbench. The fields become recessed trays and the prompt lands on the bench. How it works doesn't change.
- **The phone prototypes** (Lanes, Meridian and Stride, each on iOS and Android) are not touched inside the frame. Around it, the device gets a floor to stand on and a shadow.
- **The admin portal** stays exactly as it is. It is a product, not a page of the site.

### Phones

The walk still happens on a phone, in a lighter form:

- Only the door holds the screen. Everything after it scrolls normally.
- The first screen stays as it is now, with name, headline, text and buttons. The doorway comes next, where the portrait is today.
- About half the layers, and shorter walking distances.
- One panel at a time.
- No tilting with the phone's motion sensors.
- If a stop doesn't fit the screen (landscape, large text, zoomed in), it unpins and becomes a normal scrolling section.

### Right-to-left languages

Arabic and Persian get the same walk, mirrored: the door, the path, the light and the path marker all change sides. The three-body simulation does not, because it has no direction.

## 5. Navigation

**The header stays,** with the same links in the same order, the Portfolio menu, search, the light/dark switch, the world switch and the language switch. It keeps a solid enough backing to be readable over any part of a scene. The dock at the bottom of a phone stays too.

**The path marker is something you already have.** Case studies show a chapter list in the margin on wide screens and a chapter bar on smaller ones. The same part comes to Home and shows the seven stops, drawn in the style of the active world. Clicking a stop takes you there. The back-to-top button with its progress ring stays.

**New: doorways between pages.** Opening a case study walks you through its cover, in under half a second. The next page starts loading immediately, so the effect never adds waiting. The browser's Back button walks you back out, to the same spot you left. The world switch already works on the same browser feature. In a browser without it, the page simply opens.

**The World Explorer shows five doors,** each with a live view of its world. Its text, keyboard control, undo and saved choice all stay.

**Always possible:** jumping straight to any section, `Ctrl K` search, using ordinary links, opening in a new tab, and searching the page. Scrolling stays the browser's own. I will not take over the scroll wheel.

## 6. Interactions

| You do this | This happens | Keyboard and touch |
|---|---|---|
| Move the mouse | The view shifts slightly, as if you leaned. Text you are reading stays still. | Not on touch |
| Point at a panel | It steps toward you, its shadow lengthens, its edge catches the light | Same on keyboard focus; touch gets a press |
| Choose a case study | You walk into its cover and arrive on its page | Enter, or tap |
| Switch product at stop 2 | The products turn until the chosen one faces you | Enter, arrow keys, tap |
| Change world | The door closes and opens onto the new world, at the same stop | Existing World Explorer keys |
| Switch light/dark | The light moves and the world goes from night to day in just under a second. Nebula has no day. | Enter |
| Change language | Works as now, and keeps you at the same stop | Existing keys |
| Play the episode | The corner lights up while it plays | Same |
| Move the mouse over the background | Hextech's sparks still scatter and Trisolaris's bodies still bend toward you | Not on touch |

## 7. Animation

**Rules**

1. **You move, the page doesn't.** Walking only happens when you scroll. Nothing travels on its own.
2. **Text is still when you read it.** Panels face you and stop. In an arc, the outer ones may turn up to about 12°.
3. **One main movement at a time.**
4. **Each world moves in character,** using the speeds already in its definition.
5. **Nothing is hidden waiting for an animation.** Text is there from the first moment. The site breaks this rule today (problem 1).

| Movement | Duration |
|---|---|
| Hover, focus, press | The world's own speed |
| Doorway between pages | Up to 450ms |
| World change | About a second, as now |
| Day/night change | Under a second |
| Walking | Follows your scroll exactly, with a slight settle |
| Background life (bodies, sparks, clouds) | Slow loops, paused when off screen |

**Three levels of motion**

| Level | Who gets it | What it is |
|---|---|---|
| **Full** | Desktop with a mouse | Everything above |
| **Light** | Phones and tablets, or when the device struggles | Fewer layers, shorter walks |
| **Still** | Anyone whose device asks for reduced motion, or who turns motion off | Each stop is a composed still scene. No camera and no loops. All the content and depth, none of the movement. |

**The motion switch already exists.** Scenes that move by themselves for more than five seconds beside other content must be pausable ([WCAG 2.2.2](https://www.w3.org/WAI/WCAG21/Understanding/pause-stop-hide)), and "Ambient motion" in the World Explorer does that. It would now switch the walk to Still as well. It is hard to find there, so I would also offer it in the `Ctrl K` menu.

## 8. The overall experience

**A first visit.** The headline is readable at once, on a calm wall, with something alive behind your portrait. The first scroll answers the obvious question: yes, you can go in. The live products appear within one more scroll. A recruiter in a hurry has the header, the path marker and search at every moment.

**A return visit** opens in the saved world, appearance and language.

**Accessibility**

- Reading order, headings and landmarks follow the content, not the scenery. Scenery is invisible to screen readers.
- Moving through the page with Tab brings each stop into view before its contents get focus.
- Text contrast is at least 4.5:1, checked over the scene's worst moment in all nine looks.
- The rule you already have still holds: decoration stays out from behind text. More contrast or forced colours removes the scenery.

**Speed limits I will hold to**

| | Today | Limit after redesign |
|---|---|---|
| Home page JavaScript, compressed | 285 KB | 300 KB |
| Styles, compressed | 104 KB on every page, with all five worlds included | 115 KB |
| Scene artwork, compressed | – | 60 KB for a full world, only the active one |
| Icon font | 561 KB on every page | Only the icons in use; I confirm the new size in phase 0 |
| Main content visible on a slow phone | 3.0 to 3.3 seconds on Home | 2.5 seconds |
| Page jumping while it loads, slow phone | 0.79 on Home, 0.60 on WarVerse | Under 0.1 |
| Full-screen layers at once | – | 12 on desktop, 6 on phones |
| Smoothness | – | 60 frames a second on desktop and on your phone |

I measured the two phone rows on this morning's build with a simulated slow phone (processor slowed four times, 1.6 Mbit/s). On a fast connection the same pages load in under a second and don't jump.

**This is the biggest practical risk in the plan.** The site is already heavy on phones: `REDESIGN_STRATEGY.md` records mobile performance scores of 40 to 62 out of 100. Depth can't be added on top of that, so the speed fixes come first, in phase 0.

## 9. Found by search engines and AI

**The requirement:** everything a visitor can read, a search engine or an AI app can read too, without running any code, scrolling or clicking. The 3D scenery is decoration around normal web pages, never a container for the content.

### Where the site stands today

I checked all 359 built pages. 98 of them are listed in the sitemap as meant to be found. Much of the work is already done.

| Already good | Not good yet |
|---|---|
| All 98 pages point to themselves as the real version, and have one main heading, a description and a marked main area | **164 more pages repeat English text under another language's address, and each claims to be the original.** For example, the German address of WarVerse is in English. 130 are case studies and 34 are podcast pages. I confirmed one on the live site. |
| Every image has a text description or is marked as decorative | The 21 case studies and 5 episodes have no structured data of their own. The code for case studies and breadcrumbs exists, but nothing uses it. |
| The articles and nearly all case-study text are in the HTML file itself | On Home, two of the three live products and one of the two endorsements are not in the page at all until someone clicks |
| `robots.txt` welcomes AI crawlers by name, and `llms.txt` exists | The six phone prototypes have no title, description or heading in their HTML, and 20 other pages skip a heading level |
| You, the website and the articles have structured data | 4 pages have no working preview picture when shared, and 32 use the same general one |

The first row on the right matters most. Search engines see the same English page up to eight times and have to guess which one to show. Your articles already do this correctly: where there is no translation, they point to the English original. The case studies and podcast pages should do the same.

### Rules for the redesign

1. **All text is in the HTML from the start, and visible from the start.** That includes text behind a switch, a tab or a later stop on the walk. This matters most for AI apps: [a 2024 study by Vercel](https://vercel.com/blog/the-rise-of-the-ai-crawler) found that none of the major AI crawlers run JavaScript.
2. **Nothing waits for a scroll or a click.** Google's crawler [does not interact with pages](https://developers.google.com/search/docs/crawling-indexing/javascript/lazy-loading).
3. **One copy of every text.** Desktop, phone and Still versions share the same words in the same place, in every world.
4. **No words inside pictures or scenery.** Headlines, labels and numbers are real text.
5. **Reading order matches the walk.** One main heading per page, no skipped heading levels, and proper landmarks.
6. **Doors and path markers are ordinary links** with real addresses. Every stop on Home gets its own link target, the same in all eight languages.
7. **Scenes have a maximum height.** Google's crawler opens pages in a very tall window, which would otherwise stretch a full-screen scene and push the content far down.

**On every page**

| Item | Requirement |
|---|---|
| Own address | Points to itself, or to the English original when the page isn't translated |
| Title and description | Unique, plain, in the page's own language |
| Preview picture and share details | A working picture made for that page or section, with that page's own address |
| Breadcrumb | For example: Ali Al-Zuhairi, Portfolio, WarVerse |
| Sitemap | Every page meant to be found, with its true last-changed date |

**Structured data** states facts in a form machines read directly. Each record repeats what the page visibly says, and nothing is invented: no ratings, reviews or figures that are only illustrative.

| Pages | Described as |
|---|---|
| All | You and the website (exists) |
| Articles | An article (exists) |
| 11 product case studies | A piece of creative work, and your role in it |
| 10 games | A video game: genre, platforms, store link |
| 5 podcast episodes | An audio recording, with its length and language |

### How it is checked

A check already runs on every build (`scripts/seo-build.js`), and it passes with all the faults above. I would extend it so the build fails when a page breaks a rule: wrong address, missing title, missing from the sitemap, broken preview picture, skipped heading, dead link, or text hidden until JavaScript runs. That way, later phases can't quietly undo it.

**Two things only you can do:**

- Check that the site is in Google Search Console and Bing Webmaster Tools, and submit the sitemap again after phase 0.
- Check in your Cloudflare account that blocking of AI crawlers is off. `robots.txt` welcomes them, but a Cloudflare setting can still turn them away.

This removes what is holding the site back. It can't promise a position in results or a mention in an AI answer, because those services decide that themselves.

## 10. How it would be built

**Technique.** Layers placed at real distances with CSS 3D, driven by the scroll position. The scenery is vector drawing coloured by each world's own values. `framer-motion`, already installed, handles the scroll link. No new libraries, and the site still exports as static files.

**Why not a 3D engine.** It would allow truly solid objects. It would also mean building every scene as a 3D model, handling text separately, and loading a whole 3D library on top of today's 285 KB. If the proof feels too flat to you, this is the decision to reopen.

**Lessons from the test frames for the Center UX plan,** which used the same technique:

- Shadows on their own layer cut visibly through the panels. They need to be painted onto the ground.
- Panels only look planted when something in front covers their foot.
- With graphics acceleration off, the browser silently left out a full-screen layer in one frame. That is why there is a hard limit on layers, and I will test with acceleration off.

I have not drawn frames for alux.space yet. I can do that before the proof if you want to see the worlds first.

**Where things go**

| Area | Change |
|---|---|
| `src/design-system/space/` (new) | The shared parts: stage, layer, stop, panel, doorway |
| `src/worlds/scenes/` (new) | One scene per world, loaded only when that world is active, the same way `src/worlds/effects/` works now |
| `src/worlds/types.ts`, `registry.ts` | Each world's definition gains a scene. Trisolaris's simulation becomes its far layer. |
| `src/design-system/worlds/*.css` | Scene colours and depth values added |
| `src/worlds/transitions.ts` | Doorways between pages, beside the world and language transitions |
| `src/components/home/` | Same words, new layout |
| `CaseStudyHero`, `CaseStudyArticle`, `ProjectCover` | The cover becomes the door, for all 21 studies at once |
| `ChapterRail` | Becomes the path marker for Home too |
| `ScrollState` | Steps aside on pages that have a walk |
| `Navigation`, `Footer`, `WorldExplorer` | As described in sections 4 and 5 |
| `scripts/seo-build.js`, `seo/`, `src/app/sitemap.ts` | The fixes and the stricter check from section 9 |

Two rules from your world guide (`src/docs/WORLD_ENGINE.md`) still hold: worlds never change the layout, and no component checks which world is active. The walk is the same in every world. Only the scenery, light and movement differ.

**How this fits with your other plans**

| Document | What happens to it |
|---|---|
| `REDESIGN_MASTERPLAN.md` | Still describes what each page is for. This plan changes how pages look and move, not what they contain. |
| `REDESIGN_STRATEGY.md` | One open item becomes a requirement. Ten studies still use their own page code instead of the shared kit. They need to move first, or every movement would be built many times over. |
| `TYPOGRAPHY_PLAN.md` | Its decisions stand. Its colour and size fixes should land in phase 0, so scenes are checked against the final values. |

## 11. What stays exactly the same

- Every word on every page, in all eight languages.
- Five worlds in nine looks, with their palettes, fonts, shapes and stories. The agreed button colour in problem 18 is the only exception.
- Every project's accent, cover and chapters.
- The six phone prototypes and the admin portal, inside their frames.
- The podcast player, search, the filters and their shareable addresses.
- All page addresses and analytics events. Titles and descriptions change only where section 13 lists a fault, or where you approve better wording.
- What is deliberately kept out of search: the design system, the admin portal and the old addresses that only redirect.

**How I will prove it.** Before starting, I record the visible text and links of every built page. After each phase I compare. The only differences allowed are ones you approved. For the look, the repository already has a tool that photographs pages in every world and language (`npm run snapshots:baseline`), and I would use that. New words so far: a name for the path marker on Home that only screen readers announce, and the motion switch in the `Ctrl K` menu. Both need all eight languages.

## 12. Order of work

Each phase is a separate change that leaves the site working. You look at it before the next one starts.

| Phase | What gets done | What you decide |
|---|---|---|
| **0. Groundwork** | Fixes from section 13 that you approve, starting with the blank case studies, the repeated English pages and phone speed; the text record; the stricter check | Which fixes to include |
| **1. Proof** | Home stops 1 and 2 in Original (light and dark) and Trisolaris, in English and Arabic, on desktop and phone, plus the Still version | **Does it feel like walking in?** Continue, adjust or stop. |
| **2. Home** | All seven stops in all five worlds, day and night | Whether each world feels right |
| **3. Portfolio and navigation** | The four halls, path marker, doorways, World Explorer | – |
| **4. Product case studies** | The ten remaining studies move to the shared kit; doors and movements for all 11 | The three movements |
| **5. Games** | The ten game studies, with corridors for the three largest | – |
| **6. Quiet pages and tools** | Articles, podcast, design system, AI Lab, the space around the prototypes | – |
| **7. Final check** | Every page in every world and language, by keyboard, zoomed in, with reduced motion, and with JavaScript off | Go live |

Phase 1 is deliberately small. If the idea doesn't work on your phone, we find out there. I can check desktop browsers and phone-sized windows myself; how it feels on a real phone has to come from you.

### Risks

| Risk | How it is handled |
|---|---|
| Slow on phones, where the site is already heavy | Speed fixes first, only the door on phones, layer limits, and an automatic step down when frames drop |
| The effect gets between a recruiter and the work | Direct jumps from the path marker and search, length caps, and no scroll-holding on Portfolio |
| Five worlds multiply the work | One layout for all. A world supplies only scenery, light and movement. |
| Motion makes some people queasy | Movement only follows your own scroll, plus the Still level and the motion switch |
| Text blurs when a layer is enlarged | Text is drawn at its natural size at the moment you read it; scenery fades before it gets too close |
| It looks like five effects demos | One layer system, one set of rules, one light per world |
| Longer words break the layout in Finnish or German | Every stop is checked in all eight languages. The Finnish headline already ran out of its column once. |
| A redesign can cost search ranking | Addresses and text don't change, the search faults are fixed first, and the check runs in every phase |

## 13. Existing problems I found

None of these come from the redesign. I would fix them in phase 0 if you agree. Items marked * need your answer or your information.

**Visible to visitors**

1. **All 21 case studies hide most of their text until JavaScript has loaded.** In the English versions, 64% to 100% of the text is invisible until then. Market Intelligence and Career Coach show no content at all. The same happens to the live product and the endorsement on Home, and to the article list.
2. On a slow phone, Home and WarVerse jump while loading: the footer flashes into view and disappears again.
3. Home says "View All 11 Case Studies" in every language. There are 21.
4. Home shows product figures without the "Illustrative" label that the Portfolio page gives them. *
5. The footer says "EN · FI · AR (RTL)". The site has eight languages.
6. The page for wrong addresses is unstyled and English only.
7. `www.alux.space` doesn't lead anywhere. Only the address without "www" works. This is set where your domain is managed. *
8. LinkedIn is the only way to contact you. An email address, `hello@alux.space`, is in the site's settings but appears nowhere. Do you want it shown? *

**Search and sharing** (details in section 9)

9. 164 pages repeat English text under another language's address and claim to be the original. **This is the most serious search problem.**
10. The Healthcare study's preview picture doesn't exist, and the Game Strategy study has none set (4 pages, English and Finnish).
11. The Portfolio and AI Lab pages share with the home page's address instead of their own, in all eight languages (16 pages).
12. Case studies and podcast episodes have no structured data of their own.
13. The six phone prototypes and the design system send no title to search engines. For the design system, the "keep out of search" setting gets lost too.
14. 20 pages skip a heading level.
15. The five AI studies have the same browser title in English and Finnish.
16. The sitemap says every case study changed on the day of the last build.
17. On Home, the text of Market Intelligence, Career Coach and the second endorsement is missing from the page until someone clicks, so most AI crawlers never see it.

**Accessibility**

18. White text on Original's main button is too faint: 4.47:1 in light and 3.77:1 in dark. The minimum is 4.5:1. You agreed the darker colours on 11 December, but they aren't in the code yet.

**Privacy**

19. Google Analytics loads without asking. A consent banner exists in the code but is never shown, and it refers to a privacy policy the site doesn't have. In the EU this usually needs consent, so please check what applies to you. *

**Behind the scenes**

20. The icon font is 561 KB and loads on every page.
21. 17 pictures in `public/images` are not used anywhere, about 7.3 MB in total.
22. Trisolaris has two different speeds: 600ms in its definition and 240ms in its styles. They are meant to match. *
