import Image, { type StaticImageData } from "next/image";
import localFont from "next/font/local";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Soundtrack } from "@/components/home/soundtrack";
import { MenuLinks } from "@/components/home/menu-links";
import { SocialIcon } from "@/components/social-icon";
import { Gate } from "@/components/v3/gate";
import { Listen } from "@/components/v3/listen";
import { getResume, profile } from "@/lib/resume";
import { formatPeriod, getHomeActs, type HomeActId } from "@/lib/home";
import { homeCopy } from "@/lib/home-copy";
import { v3Copy } from "@/lib/v3-copy";
import { blob, tear, TEAR_HEIGHT, TEAR_WIDTH } from "@/lib/v3-shapes";
import { contacts, isLocale, REPOSITORY_URL, resumePath, SITE_URL } from "@/lib/site";
import portrait from "../../../../public/images/eduardo-linkedin.webp";
import outdoors from "../../../../public/images/eduardo.webp";
import fullPortrait from "../../../../public/images/eduardo-portrait.webp";
import heroParachute from "../../../../public/images/v3/hero-parachute.webp";
import landing from "../../../../public/images/v3/landing.webp";
import city from "../../../../public/images/v3/city-2015.webp";
import olive from "../../../../public/images/v3/olive-tree.webp";
import desk from "../../../../public/images/v3/desk-night.webp";
import promenade from "../../../../public/images/v3/promenade.webp";
import tiendita from "../../../../public/images/v3/tiendita.webp";
import fog from "../../../../public/images/v3/fog-bridge.webp";
import signal from "../../../../public/images/v3/signal.webp";
import moon from "../../../../public/images/v3/moon-beach.webp";
import horizon from "../../../../public/images/v3/horizon.webp";
import constructorShot from "../../../../public/images/projects/constructor.webp";
import "../poster-font.css";
import "./v3.css";

const serif = localFont({ src: "../../../../public/fonts/InstrumentSerif-Italic-Latin.woff2", variable: "--font-italic", weight: "400", style: "italic", display: "swap", preload: false });

type Params = Promise<{ lang: string }>;

const ROLE_IMAGES: Record<string, StaticImageData> = { centraal: city, rappi: olive, eiya: desk, zeel: promenade, amiloz: tiendita, supervisor: moon, nixtla: signal };

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const resume = getResume(lang);
  return {
    title: { absolute: `Eduardo López | ${v3Copy[lang].title}` },
    description: resume.basics.summary,
    alternates: {
      canonical: `/${lang}/v3`,
      languages: { en: "/en/v3", es: "/es/v3", "x-default": "/en/v3" },
      types: { "application/json": resumePath(lang, "founder", "json"), "text/plain": "/llms.txt" },
    },
    openGraph: { type: "profile", siteName: "Eduardo López", images: [{ url: "/og.png", width: 1200, height: 630 }], url: `/${lang}/v3`, locale: lang === "es" ? "es_ES" : "en_US" },
  };
}

function Lines({ lines }: { lines: string[] }) {
  return <>{lines.map((line, index) => <span key={line} className="v3-line">{line}{index < lines.length - 1 ? " " : ""}</span>)}</>;
}

function Tear({ seed, className }: { seed: number; className?: string }) {
  const { edge, drops } = tear(seed);
  return <svg className={className ? `v3-tear ${className}` : "v3-tear"} viewBox={`0 0 ${TEAR_WIDTH} ${TEAR_HEIGHT}`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <path d={edge} />
    {drops.map((drop) => <circle key={`${drop.cx}-${drop.cy}`} {...drop} />)}
  </svg>;
}

/** Splits a year from the one before it so only the changing digits roll. */
function Year({ value, previous }: { value: string; previous?: string }) {
  let shared = 0;
  while (previous && shared < value.length && value[shared] === previous[shared]) shared++;
  if (!previous || !/^\d+$/.test(value + previous) || shared === value.length) return <>{value}</>;
  return <>{value.slice(0, shared)}<span className="v3-reel"><span>{previous.slice(shared)}</span><span>{value.slice(shared)}</span></span></>;
}

export default async function PosterPage({ params }: { params: Params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const copy = v3Copy[lang];
  const home = homeCopy[lang];
  const resume = getResume(lang);
  const acts = getHomeActs(lang);
  const roles = Object.fromEntries(acts.flatMap((act) => act.roles).map((role) => [role.id, role]));
  const project = (id: string) => {
    const entry = profile.projects.find((item) => item.id === id);
    if (!entry) throw new Error(`Missing project: ${id}`);
    return entry;
  };
  const local = (text: { en: string; es: string }) => text[lang];
  const menu = [
    { href: "#story", label: copy.nav.story },
    { href: "#founding", label: copy.nav.founding },
    { href: "#supervisor", label: copy.nav.supervisor },
    { href: "#nixtla", label: copy.nav.nixtla },
    { href: "#contact", label: copy.nav.contact },
  ];
  const structured = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${SITE_URL}/${lang}/v3`,
    mainEntity: { "@type": "Person", name: resume.basics.name, jobTitle: resume.basics.label, description: resume.basics.summary, image: `${SITE_URL}/images/eduardo-portrait.webp`, email: contacts.email, sameAs: [contacts.linkedin, contacts.x, contacts.github] },
  };

  const timeline = (act: HomeActId) => {
    const list = acts.find((item) => item.id === act)?.roles ?? [];
    return <ol className="v3-timeline">
      {list.map((role, index) => {
        const year = role.startDate?.slice(0, 4) ?? home.now.toUpperCase();
        const previous = index > 0 ? list[index - 1].startDate?.slice(0, 4) : undefined;
        const image = ROLE_IMAGES[role.id];
        return <li key={role.id} id={`experience-${role.id}`} className="v3-entry">
          <p className="v3-year" aria-hidden="true"><Year value={year} previous={previous} /></p>
          <p className="v3-chapter-label">{copy.chapterLabels[act]}</p>
          <span className="v3-rule" aria-hidden="true" />
          <article className="v3-entry-text" aria-labelledby={`role-${role.id}`}>
            <h3 id={`role-${role.id}`}>{role.url ? <a href={role.url}>{role.name}</a> : role.name} <em>{role.position}</em></h3>
            <p className="v3-period">{formatPeriod(lang, role.startDate, role.endDate)}</p>
            <p>{role.summary}</p>
            {role.highlights.map((item) => <p key={item}>{item}</p>)}
            {role.details.length > 0 && <details>
              <summary>{copy.more}<span className="sr-only"> {copy.roleAt} {role.name}</span></summary>
              {role.details.map((detail) => <section key={detail.title}>
                <h4>{detail.title}</h4>
                {detail.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </section>)}
            </details>}
          </article>
          {image && <figure className="v3-polaroid" aria-hidden="true"><Image src={image} alt="" sizes="(max-width: 760px) 40vw, 14vw" /></figure>}
        </li>;
      })}
    </ol>;
  };

  return <div className={`v3 ${serif.variable}`}>
    <Gate label={copy.enter}>
      <div className="v3-gate-art" aria-hidden="true">
        <span className="v3-monogram">EL</span>
        <Image className="v3-gate-photo" src={fullPortrait} alt="" priority sizes="(max-width: 760px) 70vw, 32vw" />
      </div>
      <p className="v3-gate-note">{copy.enterNote}</p>
    </Gate>

    <header className="v3-header">
      <nav className="v3-header-left" aria-label={home.navigation}>
        <a href={project("supervisor").url}>Supervisor</a>
        <Link prefetch={false} href={`/${lang}/resume/founder`}>{copy.cv}</Link>
      </nav>
      <a className="v3-logo" href="#main" aria-label="Eduardo López">EL</a>
      <div className="v3-header-right">
        <nav aria-label={copy.language} className="v3-language">
          <Link href="/en/v3" lang="en" aria-current={lang === "en" ? "page" : undefined}>EN</Link>
          <Link href="/es/v3" lang="es" aria-current={lang === "es" ? "page" : undefined}>ES</Link>
        </nav>
        <button type="button" className="v3-menu-button" popoverTarget="v3-menu">{copy.menu}</button>
      </div>
    </header>
    <div id="v3-menu" className="v3-menu" popover="auto">
      <button type="button" className="v3-menu-close" popoverTarget="v3-menu" popoverTargetAction="hide">{copy.close}</button>
      <MenuLinks label={copy.menu} links={menu} menuId="v3-menu" />
    </div>

    <main id="main">
      <section className="v3-hero" aria-labelledby="v3-hero-title">
        <Image className="v3-hero-image" src={heroParachute} alt="" priority sizes="100vw" />
        <p className="v3-hero-kicker">{copy.heroKicker}</p>
        <p id="v3-hero-title" className="v3-hero-title">Parachute</p>
        <Listen label={copy.listen} />
      </section>

      <section className="v3-name" aria-labelledby="v3-name-title">
        <div className="v3-name-stage">
          <h1 id="v3-name-title" className="v3-name-title"><span>Eduardo</span> <span>López</span></h1>
          <div className="v3-name-frame" aria-hidden="true">
            <Image className="v3-name-landscape" src={landing} alt="" sizes="100vw" />
            <Image className="v3-name-portrait" src={portrait} alt="" sizes="(max-width: 760px) 50vw, 24vw" />
          </div>
          <nav className="v3-chapters" aria-label={copy.chapters}>
            {acts.map((act) => <a key={act.id} href={`#${act.id}`}>{home.acts[act.id].title} <em>{act.from} → {act.to ?? home.now}</em></a>)}
          </nav>
        </div>
      </section>

      <section className="v3-intro">
        <p>{resume.basics.summary}</p>
      </section>

      <section id="story" aria-labelledby="v3-story-title">
        <h2 id="v3-story-title" className="v3-story-title">{copy.storyTitle}</h2>
        <section id="first-products" aria-label={home.acts["first-products"].title}>{timeline("first-products")}</section>
      </section>

      <section id="founding" className="v3-blob-section" aria-labelledby="v3-amiloz-title">
        <div className="v3-blob-stage">
          <svg className="v3-blob" viewBox="-110 -110 220 220" aria-hidden="true" focusable="false">
            <path d={blob(7)} />
            <path className="v3-blob-ring" d={blob(11, 0.12)} transform="scale(.62)" />
          </svg>
          <h2 id="v3-amiloz-title" className="v3-split" aria-label={copy.amilozSplit.label}>
            {copy.amilozSplit.words.map((word, index) => <span key={word} className={`v3-split-${index}`} aria-hidden="true">{word}</span>)}
          </h2>
        </div>
        <p className="v3-blob-body">{roles.amiloz.summary}</p>
      </section>

      <section className="v3-block v3-red" aria-labelledby="v3-yc-title">
        <Tear seed={3} />
        <p className="v3-kicker">{copy.yc.kicker}</p>
        <h2 id="v3-yc-title" className="v3-statement v3-statement-xl"><Lines lines={copy.yc.lines} /></h2>
        <figure className="v3-polaroid v3-float-left" aria-hidden="true"><Image src={tiendita} alt="" sizes="16vw" /></figure>
        <p className="v3-block-body">{copy.yc.body}</p>
      </section>
      <figure className="v3-bleed" aria-hidden="true"><Image src={fog} alt="" sizes="100vw" /></figure>

      <section className="v3-block v3-paper" aria-labelledby="v3-before-title">
        <p className="v3-kicker">{copy.beforeFundraising.kicker}</p>
        <h2 id="v3-before-title" className="v3-statement"><Lines lines={copy.beforeFundraising.lines} /></h2>
        <p className="v3-block-body">{copy.beforeFundraising.body}</p>
        <section aria-label={home.acts.founding.title}>{timeline("founding")}</section>
      </section>

      <section className="v3-block v3-blue" aria-labelledby="v3-raised-title">
        <Tear seed={19} />
        <p className="v3-kicker">{copy.raised.kicker}</p>
        <h2 id="v3-raised-title" className="v3-statement v3-statement-left"><Lines lines={copy.raised.lines} /></h2>
        <p className="v3-aside"><em>{copy.raised.aside}</em></p>
        <p className="v3-block-body v3-body-right">{copy.raised.body}</p>
      </section>

      <section id="supervisor" className="v3-block v3-red" aria-labelledby="v3-supervisor-title">
        <Tear seed={29} />
        <p className="v3-kicker">{copy.supervisor.kicker}</p>
        <h2 id="v3-supervisor-title" className="v3-statement v3-statement-giant" aria-label="Supervisor"><Lines lines={copy.supervisor.lines} /></h2>
        <p className="v3-block-body">{roles.supervisor.summary} <a href={project("supervisor").url}>trysupervisor.com <span aria-hidden="true">↗</span></a></p>
      </section>
      <figure className="v3-bleed v3-bleed-tall" aria-hidden="true"><Image src={moon} alt="" sizes="100vw" /></figure>

      <section id="building-with-ai" className="v3-block v3-paper" aria-label={home.acts["building-with-ai"].title}>
        {timeline("building-with-ai")}
      </section>

      <section id="nixtla" className="v3-spread" aria-labelledby="v3-nixtla-spread">
        <h2 id="v3-nixtla-spread" className="v3-spread-title"><Lines lines={copy.nixtlaSpread.title} /></h2>
        <p className="v3-spaced"><span className="sr-only">{copy.nixtlaSpread.spaced}</span>{copy.nixtlaSpread.spaced.split("").map((letter) => <span key={letter} aria-hidden="true">{letter}</span>)}</p>
        <p className="v3-block-body">{roles.nixtla.summary}</p>
      </section>

      <section className="v3-block v3-blue" aria-labelledby="v3-nixtla-title">
        <Tear seed={41} />
        <p className="v3-kicker">{copy.nixtla.kicker}</p>
        <h2 id="v3-nixtla-title" className="v3-statement"><Lines lines={copy.nixtla.lines} /></h2>
        <figure className="v3-polaroid v3-float-right" aria-hidden="true"><Image src={signal} alt="" sizes="16vw" /></figure>
        <p className="v3-block-body">{roles.nixtla.highlights[0]}</p>
      </section>

      <section className="v3-block v3-red" aria-labelledby="v3-constructor-title">
        <Tear seed={53} />
        <p className="v3-kicker">{home.projectRole.constructor}</p>
        <h2 id="v3-constructor-title" className="v3-statement v3-statement-giant" aria-label="Constructor"><Lines lines={copy.constructorTitle.lines} /></h2>
        <a className="v3-shot" href={project("constructor").url} aria-label={`${home.visit} Constructor`}><Image src={constructorShot} alt="" sizes="(max-width: 760px) 90vw, 46vw" /></a>
        <p className="v3-block-body">{local(project("constructor").description)}</p>
        <p className="v3-kicker v3-kicker-small">{home.projectRole["live-transit"]}</p>
        <h3 className="v3-statement v3-statement-small"><a href={project("live-transit").url}>Live Transit <span aria-hidden="true">↗</span></a></h3>
        <p className="v3-block-body">{local(project("live-transit").description)}</p>
      </section>

      <section className="v3-credo" aria-labelledby="v3-credo-title">
        <Image className="v3-credo-photo" src={outdoors} alt={home.outdoorsAlt} sizes="(max-width: 760px) 100vw, 50vw" />
        <p className="v3-credo-kicker"><em>({copy.credo.kicker})</em></p>
        <h2 id="v3-credo-title" className="v3-credo-title"><Lines lines={copy.credo.lines} /></h2>
        <Tear seed={67} className="v3-tear-blue" />
      </section>

      <section className="v3-next" aria-labelledby="v3-next-title">
        <p className="v3-kicker"><em>{copy.next.kicker}</em></p>
        <h2 id="v3-next-title" className="v3-next-title"><Lines lines={copy.next.lines} /></h2>
        <p className="v3-block-body v3-body-right">{copy.next.body}</p>
      </section>

      <section className="v3-hero v3-hero-again" aria-label="Parachute">
        <Image className="v3-hero-image" src={heroParachute} alt="" sizes="100vw" />
        <p className="v3-hero-kicker">{copy.heroKicker}</p>
        <p className="v3-hero-title" aria-hidden="true">Parachute</p>
        <Listen label={copy.listen} />
      </section>
    </main>

    <footer id="contact" className="v3-footer">
      <Image className="v3-footer-image" src={horizon} alt="" sizes="100vw" />
      <div className="v3-footer-inner">
        <a className="v3-footer-cta" href={`mailto:${contacts.email}`} data-track="contact_email">{copy.footer.write} <span aria-hidden="true">↗</span></a>
        <ul className="v3-socials">
          <li><a href={`mailto:${contacts.email}`} data-track="contact_email"><SocialIcon platform="email" />{contacts.email}</a></li>
          <li><a href={contacts.whatsapp} data-track="contact_whatsapp"><SocialIcon platform="whatsapp" />WhatsApp</a></li>
          <li><a href={contacts.linkedin} data-track="social_linkedin"><SocialIcon platform="linkedin" />LinkedIn</a></li>
          <li><a href={contacts.x} data-track="social_x"><SocialIcon platform="x" />X</a></li>
          <li><a href={contacts.github} data-track="social_github"><SocialIcon platform="github" />GitHub</a></li>
        </ul>
        <nav className="v3-agents" aria-label={copy.footer.agents}>
          <Link prefetch={false} href="/llms.txt">llms.txt</Link>
          <Link prefetch={false} href="/api/openapi">OpenAPI</Link>
          <a href={resumePath(lang, "founder", "json")} download>JSON</a>
          <a href={resumePath(lang, "founder", "pdf")} download data-track="download_pdf">PDF</a>
          <Link prefetch={false} href={`/${lang}/agents`}>MCP</Link>
        </nav>
        <p className="v3-signature" aria-hidden="true">Eduardo López</p>
        <nav className="v3-legal" aria-label={copy.footer.links}>
          <Link prefetch={false} href={`/${lang}`}>{copy.footer.home}</Link>
          <Link prefetch={false} href={`/${lang}/resume/founder`}>{copy.cv}</Link>
          <Link prefetch={false} href={`/${lang}/v2`}>{home.storyVersion}</Link>
          <Link prefetch={false} href={`/${lang}/privacy`}>{home.privacy}</Link>
          <a href={REPOSITORY_URL} target="_blank" rel="noopener noreferrer" data-track="view_source">{home.source}</a>
          <a href="#main">{home.backToTop} ↑</a>
        </nav>
        <p className="v3-footnote">{copy.footer.images}</p>
      </div>
    </footer>

    <Soundtrack locale={lang} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structured).replace(/</g, "\\u003c") }} />
  </div>;
}
