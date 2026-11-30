# Redesign directions for eduardo-lopez.com

Four visual directions, each with a home page sketch, a second page sketch, references and tradeoffs. This is research only: nothing here touches the live site. Open the HTML files in `mocks/` (they read fonts and the portrait from `public/`), or the renders in `shots/`.

## Where the site is today

- **Live site** (`eduardo-lopez.com`, 2026-11-30): a white, orange and black résumé page. Sk Modernist headings, VCR OSD Mono labels, an orange-framed portrait, Supervisor and Constructor cards, then an expandable experience list. It reads as a CV, and it shares its tokens with trysupervisor.com. Source: `src/app/globals.css`, `README.md`.
- **Second design** (`/en/v2`): a dark, monochrome, eight chapter page that copies albinanikiforova.com on Eduardo's request (`docs/content-sources.md`, "Visual assets"). It is already a different language from the live site, so any redesign also has to say what happens to v1 and v2.
- **What the content can carry**: `content/profile.json` holds the only claims the site may make, each with a source in `docs/content-sources.md`, in English and Spanish. `AGENTS.md` forbids inferred revenue, customer counts or impact. The site also ships PDF and JSON résumés, `/api/resume`, `/mcp` and `/en/agents`. These constraints apply to all four directions.
- **Voice**: "you can call me edu" under the wordmark, "Hi, I'm Edu." in v2, first person and plain in the résumé text ("I built the first version of every product, then hired a team"). No hype words, no dashes.
- **Gaps in what the site shows**: Duo (with-duo.com, "A digital coworker, always available for you.") and Live Transit's current numbers. Live Transit was added to the site in PR 15 (2026-11-06). Its place on the site is open for all four directions (decision 2).

## Evidence for the sketches

| Claim in a mock | Source |
|---|---|
| Role, summary, dates, amiloz, Nixtla, freelance, earlier roles | `content/profile.json`, live site |
| Supervisor and Constructor one-liners | `profile.json` projects, trysupervisor.com, useconstructor.com |
| Duo tagline, "Hey, I'm Duo!", the one-line description and the device look | with-duo.com, 2026-11-30 |
| Live Transit description | livetransit.vercel.app, 2026-11-30 |
| Nixtla PR 855, merged 2026-08-10, author `loama` | `gh api repos/Nixtla/nixtla/pulls/855` |
| Nixtla docs commit `e9a8c4b`, 2026-08-07, author `loama` | `gh api repos/Nixtla/docs/commits/e9a8c4b88fe67e19673a459ae564697030ab12df` |
| Live Transit added to this site, 2026-11-06 | `loama/personal-portfolio` PR 15 |

Not sourced, so illustrative only: the Constructor dashboard numbers (sample data like the product site's demo), the hero lines, the chat answers in direction D (they paraphrase `profile.json`), and the narrative, aside and diff block in direction B's note page. `profile.json` does not list Duo, so Duo in the mocks is illustrative until decision 2 below is made. "A little over three years" at Nixtla is `profile.json`'s wording as of October 2026.

## Directions

### A. The shelf

**Idea:** keep the Supervisor family look and turn the home page into a shelf of four live product fragments: Supervisor, Constructor, Duo, Live Transit.

- Home: [mock](mocks/a-shelf-home.html), [desktop](shots/a-shelf-home-desktop.png), [mobile](shots/a-shelf-home-mobile.png). Project page: [mock](mocks/a-shelf-work.html), [desktop](shots/a-shelf-work-desktop.png).
- References: [trysupervisor.com](https://trysupervisor.com), [useconstructor.com](https://useconstructor.com), [with-duo.com](https://with-duo.com), [linear.app](https://linear.app), [vercel.com](https://vercel.com).
- Effort: lowest. Same tokens, fonts and components as today. The new work is four small product fragments and a project page template.
- Phone: good. The shelf is a single column of cards.
- Ages: tied to the products. It stays current while the products ship, and goes stale when one is renamed or retired. Visually it is the least distinctive, since it matches the company sites.
- Tradeoff: strongest brand coherence, weakest sense of a person. It sells the products more than Eduardo.

### B. Field notes

**Idea:** a text-first personal site: a short intro, a "Now" box, and a dated log of what shipped, each entry linking to its source.

- Home: [mock](mocks/b-notes-home.html), [desktop](shots/b-notes-home-desktop.png), [mobile](shots/b-notes-home-mobile.png). Note page: [mock](mocks/b-notes-note.html), [desktop](shots/b-notes-note-desktop.png).
- References: [paco.me](https://paco.me), [brianlovin.com](https://brianlovin.com), [maggieappleton.com](https://maggieappleton.com), [robinsloan.com](https://www.robinsloan.com).
- Effort: medium. A content model for notes (MDX or JSON next to `profile.json`), an RSS feed, bilingual entries. Entries can start from the real public work already in the repo: the three entries in the home mock link to real public work, and only the note page's narrative is illustrative.
- Phone: best of the four. One column of text.
- Ages: best, if it is fed. A log with no new entries reads as abandoned, so the plan needs a cadence, or entries generated from merged public PRs.
- Tradeoff: it fits the repo's rule that every claim cites a source, and it carries Eduardo's voice better than any layout. It gives up visual spectacle and needs writing.

### C. The desk

**Idea:** a warm, tactile pinboard: a polaroid portrait, sticky notes, cards for each product, Duo's device in the corner.

- Home: [mock](mocks/c-desk-home.html), [desktop](shots/c-desk-home-desktop.png), [mobile](shots/c-desk-home-mobile.png). CV sheet: [mock](mocks/c-desk-cv.html), [desktop](shots/c-desk-cv-desktop.png).
- References: [with-duo.com](https://with-duo.com) (the cork board is already Duo's), [lynnandtonic.com](https://lynnandtonic.com), [poolsuite.net](https://poolsuite.net), [joshwcomeau.com](https://www.joshwcomeau.com), [teenage.engineering](https://teenage.engineering).
- Effort: highest. Illustration and object quality decide whether it works, and each object needs real craft to avoid reading as clip art.
- Phone: needs its own stacked layout (the mock shows one), and the scattered feel is mostly lost.
- Ages: worst. It is a style that dates, and it borrows Duo's cork board, which blurs the line between his personal site and the Duo brand.
- Tradeoff: the most memorable and the most "Edu". It also puts the least weight on credibility, which a fundraising or hiring reader checks first.

### D. Ask Edu

**Idea:** the home page is one prompt box. Visitors ask about his work and get short answers with a source chip on each, while the CV stays one click away.

- Home: [mock](mocks/d-ask-home.html), [desktop](shots/d-ask-home-desktop.png), [mobile](shots/d-ask-home-mobile.png). CV with a docked chat: [mock](mocks/d-ask-cv.html), [desktop](shots/d-ask-cv-desktop.png).
- References: [trysupervisor.com](https://trysupervisor.com) (its hero is already "Ask questions"), [perplexity.ai](https://perplexity.ai), [linear.app](https://linear.app), [useconstructor.com](https://useconstructor.com).
- Effort: high. It needs retrieval over `profile.json` only, a refusal path for anything outside it, a rate limit and model cost, plus the full static CV as a fallback. `/mcp` and `/api/resume` already exist, which is the starting point.
- Phone: good. A prompt box and chips fit a phone.
- Ages: the interface ages well. The risk is correctness: one invented claim breaks the repo's evidence rule, so answers must be quoted or templated from the record, not generated freely.
- Tradeoff: it is the most on-brand for a founder building agents, and a visitor who wants one fact gets it in one step. Crawlers and skimmers need the static content in the page, and a recruiter who just wants the CV must not have to ask for it.

## Comparison

| | A. Shelf | B. Field notes | C. Desk | D. Ask Edu |
|---|---|---|---|---|
| Reads as | company | person who writes | person who plays | founder who builds agents |
| Effort | low | medium | high | high |
| Phone | good | best | needs a variant | good |
| Ages | with the products | best, if fed | worst | well, if answers stay sourced |
| Fits the evidence rule | yes | yes, by design | yes | at risk without guardrails |
| Distinct from today | least | clearly | clearly | clearly |

## Recommendation

Start with **B**, wearing **A**'s tokens: Sk Modernist headings, the orange accent and VCR labels over a paper background and a serif body. It is cheap to build on the existing app, works best on a phone, and it is the only direction that makes the repo's "every claim has a source" rule visible to a reader. It also gives Eduardo's voice a place to live, which the current résumé layout does not.

Treat **D** as a later layer on B, since the content record, `/mcp` and `/api/resume` already exist. Skip **C** unless delight matters more than credibility, and keep Duo's cork board for Duo. A is the fallback if the goal is only a lower-risk polish of today's site.

## Decisions for Eduardo

1. Is this site mainly a credential for hiring and fundraising, or a home for his writing and products?
2. Does Duo appear on the site, and under which wording?
3. What happens to v1 and v2: replaced, or one kept as the CV view?
4. Would he write notes, or should entries come from merged public PRs?

## Unverified

- Mobile renders are a 390 px wide Chromium capture, not tested on an iPhone.
- Mock fonts for B use a system serif. A real build needs a licensed or OFL serif chosen with Eduardo.
- No performance, accessibility or Lighthouse check was run on the mocks.
- The Duo and Live Transit descriptions were read from the live sites on 2026-11-30 and will change.
- Spanish copy was not drafted for any direction.
