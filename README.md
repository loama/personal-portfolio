# Eduardo López

A bilingual portfolio at [eduardo-lopez.com](https://eduardo-lopez.com), with founder and employee resumes, PDF and JSON downloads, a public resume API, and an MCP endpoint.

The app uses Next.js, React, TypeScript and Bun. Professional claims live in `content/profile.json`; `docs/content-sources.md` records their sources. English and Spanish have equal coverage. Each language has founder and employee resumes, with a one page PDF, a detailed PDF, and JSON containing the full experience record. Web readers can expand the details within each role.

## Run locally

Use Bun 1.4.2. Node 24 must also be on `PATH` for external tools such as React Doctor. The application, build and test commands use Bun.

```sh
bun install --frozen-lockfile
cp .env.example .env.local
bun run dev
```

Open [localhost:3000](http://localhost:3000). Analytics is disabled in the example configuration. See `docs/releasing.md` for production configuration.

## Home page

`/en` and `/es` are the home page, a poster layout inspired by [daddyyankee.com](https://daddyyankee.com/es). It shows the career record from `content/profile.json` as three acts, each opening with its starting year, followed by current projects, background, agent access and contact. The page is server rendered, includes schema.org `ProfilePage` data, and links its JSON and `llms.txt` versions from the document head.

A floating player loads the Spotify embed of [Parachute by Paul Kalkbrenner](https://open.spotify.com/track/3NgAAoUZPkxL5mpvUI7Rl5) only after a click. It controls the embed through its postMessage protocol, so no Spotify script runs on the site and the CSP only allows `open.spotify.com` as a frame. Visitors who are not signed in to Spotify hear a 30 second preview. While the song plays, the hero photo pulses and the marquee speeds up.

The founder and employee résumés remain at `/en/resume/founder` and `/en/resume/employee`.

## Second design

Open `/en/v2` or `/es/v2` for the second design, based on [albinanikiforova.com](https://albinanikiforova.com/). It presents the same career record as eight chapters with interactive isometric drawings. The full portrait keeps its original proportions, and the existing cursor is shared with the original design.

The matching CV pages are `/en/v2/resume/founder` and `/en/v2/resume/employee`, with Spanish versions under `/es/v2/resume/`. They reuse the existing experience details, PDF and JSON downloads, API and MCP. The second design defaults to dark and stores its Device, Light or Dark preference separately. The original résumé is linked from the second design's footer.

## Poster version

Open `/en/v3` or `/es/v3` for the poster version. It follows the structure and motion of [daddyyankee.com](https://daddyyankee.com/): an opening screen that starts Parachute on Enter, the name framed between two giant words, a timeline whose years roll like an odometer, torn paper edges between color blocks, and the hero repeated before the footer. The opening screen shows once per visit, Escape skips it without sound, and the scroll effects use CSS scroll timelines that are off under reduced motion. The landscape images are illustrations, three supplied by Eduardo and eight generated, listed in `docs/content-sources.md`.

## Validate a change

```sh
bun run check
bun run check:react
bun run build
bunx playwright install --with-deps chromium webkit
bun run test:e2e
export CHROME_PATH="$(bun -e 'import { chromium } from "@playwright/test"; console.log(chromium.executablePath());')"
bunx --bun lhci autorun --config=lighthouserc.cjs
git diff --check
```

The checks cover source validation, unit behavior, four JSON and eight PDF exports, browser navigation, responsive layouts, consent behavior, downloads and automated accessibility. React Doctor blocks warnings. Lighthouse requires at least 95 for mobile performance and 100 for accessibility, best practices and SEO on four representative routes, using the median of three runs. These are test thresholds, not a claim about current production PageSpeed scores.

GitHub Actions also requests a structured Azure OpenAI review. It checks every selected source diff without truncation and requires each finding to cite exact text at a reviewed line. Medium, high and critical findings block the workflow. See the release guide for credentials, coverage limits and the trusted code boundary.

## Public interfaces

| Interface | Example |
| --- | --- |
| Resume JSON | `/api/resume?lang=en&version=founder` |
| Resume PDF | `/api/resume?lang=es&version=employee&format=pdf` |
| Detailed PDF | `/api/resume?lang=en&version=founder&format=pdf&length=full` |
| MCP | `/mcp` |
| Agent reading guide | `/en/agents` |
| Text discovery | `/llms.txt` |

The resume API accepts `en` or `es`, and `founder` or `employee`. PDF requests accept `length=short` or `length=full`, defaulting to `short`. JSON always includes expanded experience in `work[].details`, grouped into sections with a `title` and `paragraphs`. Invalid values return an error. The MCP `get_resume` tool accepts the same PDF length options and returns the complete details for JSON and resources. No account is required.

## Releases

Pull requests target `main`. Branch pushes run quality checks. Only a published stable GitHub release triggers the automated production deployment. `vercel.json` disables deployments from Git pushes.

Read [the release guide](docs/releasing.md) before configuring credentials or publishing a release.

## Template license

The original visual template came from Tailwind UI and remains subject to the [Tailwind UI license](https://tailwindui.com/license). Publishing this repository does not grant redistribution rights to that template.
