import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { HomeHeader } from "@/components/home/header";
import { Soundtrack } from "@/components/home/soundtrack";
import { CompanyLogo } from "@/components/company-logo";
import { SocialIcon } from "@/components/social-icon";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { getResume, profile } from "@/lib/resume";
import { formatPeriod, getHomeActs } from "@/lib/home";
import { homeCopy } from "@/lib/home-copy";
import { contacts, isLocale, REPOSITORY_URL, resumePath, SITE_URL } from "@/lib/site";
import portrait from "../../../public/images/eduardo-linkedin.webp";
import outdoors from "../../../public/images/eduardo.webp";
import fullPortrait from "../../../public/images/eduardo-portrait.webp";
import supervisorShot from "../../../public/images/projects/supervisor.webp";
import constructorShot from "../../../public/images/projects/constructor.webp";
import liveTransitShot from "../../../public/images/projects/live-transit.webp";
import "./poster-font.css";
import "./home.css";

const serif = localFont({ src: "../../../public/fonts/InstrumentSerif-Italic-Latin.woff2", variable: "--font-italic", weight: "400", style: "italic", display: "swap", preload: false });

const shots: Record<(typeof profile.projects)[number]["id"], StaticImageData> = { supervisor: supervisorShot, constructor: constructorShot, "live-transit": liveTransitShot };

type Params = Promise<{ lang: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const resume = getResume(lang);
  return {
    title: { absolute: `Eduardo López | ${resume.basics.label}` },
    description: resume.basics.summary,
    alternates: {
      canonical: `/${lang}`,
      languages: { en: "/en", es: "/es", "x-default": "/en" },
      types: { "application/json": resumePath(lang, "founder", "json"), "text/plain": "/llms.txt" },
    },
    openGraph: { type: "profile", siteName: "Eduardo López", images: [{ url: "/og.png", width: 1200, height: 630 }], url: `/${lang}`, locale: lang === "es" ? "es_ES" : "en_US" },
  };
}

export default async function Home({ params }: { params: Params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const copy = homeCopy[lang];
  const resume = getResume(lang);
  const acts = getHomeActs(lang);
  const api = `${SITE_URL}/api/resume?lang=${lang}&version=founder`;
  const mcp = JSON.stringify({ mcpServers: { eduardo: { url: `${SITE_URL}/mcp` } } }, null, 2);
  const structured = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${SITE_URL}/${lang}`,
    inLanguage: lang,
    dateModified: profile.updated,
    mainEntity: {
      "@type": "Person",
      name: resume.basics.name,
      alternateName: "Edu",
      jobTitle: resume.basics.label,
      description: resume.basics.summary,
      url: SITE_URL,
      image: `${SITE_URL}/images/eduardo-portrait.webp`,
      email: `mailto:${contacts.email}`,
      sameAs: [contacts.linkedin, contacts.x, contacts.github],
      knowsLanguage: ["en", "es"],
      knowsAbout: profile.skills,
      worksFor: profile.projects.filter((project) => project.id === "supervisor").map((project) => ({ "@type": "Organization", name: project.name, url: project.url })),
      alumniOf: profile.education.map((item) => ({ "@type": "Organization", name: item.institution })),
    },
  };
  const marquee = [...profile.projects.map((project) => project.name), "Y Combinator W22", "Platanus 2023", "amiloz", "Nixtla"];

  return <div className={`home ${serif.variable}`}>
    <HomeHeader locale={lang} />
    <main id="main">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-meta">
          <p>{copy.role}</p>
          <p className="hero-since">{copy.since}</p>
        </div>
        <h1 id="hero-title" className="hero-name">
          <span className="hero-word hero-first">Eduardo</span>{" "}
          <span className="hero-photo" aria-hidden="true">
            <Image src={portrait} alt="" priority sizes="(max-width: 760px) 46vw, 18vw" />
          </span>{" "}
          <span className="hero-word hero-last">López</span>
        </h1>
        <div className="hero-foot">
          <nav className="hero-chapters" aria-label={copy.chapters}>
            {acts.map((act) => <a key={act.id} href={`#${act.id}`}>
              <span>{copy.acts[act.id].title}</span>
              <em>{act.from} → {act.to ?? copy.now}</em>
            </a>)}
          </nav>
          <div className="hero-summary">
            <p className="hero-nickname">{copy.greeting}</p>
            <p>{resume.basics.summary}</p>
            <div className="hero-actions">
              <a className="poster-button" href={resumePath(lang, "founder", "pdf")} download data-track="download_pdf">{copy.downloadPdf}<span aria-hidden="true">↓</span></a>
              <a className="text-link" href={`mailto:${contacts.email}`} data-track="contact_email">{copy.email}<span aria-hidden="true"> ↗</span></a>
              <Link prefetch={false} className="text-link" href={`/${lang}/resume/founder`} data-track="view_resume">{copy.fullCv}<span aria-hidden="true"> →</span></Link>
            </div>
          </div>
          <ul className="hero-badges" aria-label={copy.programs}>
            <li><Image src="/images/y-combinator.svg" alt="" width={32} height={32} /><span><b>Y Combinator W22</b>{copy.ycNote}</span></li>
            <li><span aria-hidden="true" className="platanus-mark" /><span><b>Platanus Ventures</b>{copy.platanusNote}</span></li>
          </ul>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((copyIndex) => <p key={copyIndex}>{marquee.map((item) => <span key={item}>{item}<i>✳</i></span>)}</p>)}
        </div>
      </div>

      <section className="statement" aria-labelledby="statement-title">
        <figure className="statement-photo">
          <Image src={outdoors} alt={copy.outdoorsAlt} sizes="(max-width: 760px) 80vw, 34vw" />
          <figcaption>{copy.figure}</figcaption>
        </figure>
        <div className="statement-copy">
          <h2 id="statement-title" className="statement-title reveal">{copy.statement[0]} <em>{copy.statement[1]}</em></h2>
          <dl className="stats">
            {copy.stats.map((stat) => <div key={stat.label} className="reveal"><dt>{stat.label}</dt><dd>{stat.value}</dd></div>)}
          </dl>
        </div>
      </section>

      <section id="work" className="work" aria-labelledby="work-title">
        <div className="section-head">
          <p className="kicker">{copy.workKicker}</p>
          <h2 id="work-title" className="drift">{copy.workTitle}</h2>
        </div>
        <ol className="projects">
          {profile.projects.map((project, index) => <li key={project.id} className="project reveal">
            <a className="project-shot" href={project.url} data-track={`project_${project.id}`} aria-label={`${copy.visit} ${project.name}`}>
              <Image src={shots[project.id]} alt="" sizes="(max-width: 900px) 92vw, 52vw" />
            </a>
            <div className="project-copy">
              <p className="project-index">0{index + 1} <em>{copy.projectRole[project.id]}</em></p>
              <h3><a href={project.url} data-track={`project_${project.id}`}>{project.name}<span aria-hidden="true">↗</span></a></h3>
              <p>{project.description[lang]}</p>
            </div>
          </li>)}
        </ol>
      </section>

      <div id="path" className="path">
        <h2 className="visually-hidden">{copy.pathTitle}</h2>
        {acts.map((act) => <section key={act.id} id={act.id} className={`act act-${act.tone}`} aria-labelledby={`${act.id}-title`}>
          <header className="act-head">
            <p className="kicker">{copy.acts[act.id].kicker} <em>{act.from} → {act.to ?? copy.now}</em></p>
            <span className="act-numeral" aria-hidden="true">{act.from}</span>
            <h3 id={`${act.id}-title`}>{copy.acts[act.id].title}</h3>
          </header>
          <div className="act-body">
            {act.id === "founding" && <dl className="act-stats">
              {copy.foundingStats.map((stat) => <div key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>)}
            </dl>}
            <ol className="roles">
              {act.roles.map((role, index) => {
                const year = role.startDate?.slice(0, 4) ?? copy.now;
                const repeat = index > 0 && act.roles[index - 1].startDate?.slice(0, 4) === role.startDate?.slice(0, 4);
                const compact = role.highlights.length === 0 && role.details.length === 0;
                return <li key={role.id} id={`experience-${role.id}`} className={`role reveal${compact ? " is-compact" : ""}`}>
                  <p className="role-year" aria-hidden="true">{repeat ? "" : year}</p>
                  <article className="role-body" aria-labelledby={`role-${role.id}`}>
                    <div className="role-title">
                      <CompanyLogo company={role.name} />
                      <div>
                        <h4 id={`role-${role.id}`}>{role.url ? <a href={role.url} data-track={role.id === "amiloz" ? "project_amiloz" : undefined}>{role.name}</a> : role.name}</h4>
                        <p>{role.position} <span>{formatPeriod(lang, role.startDate, role.endDate)}</span></p>
                      </div>
                    </div>
                    <p className="role-summary">{role.summary}</p>
                    {role.highlights.length > 0 && <ul>{role.highlights.map((item) => <li key={item}>{item}</li>)}</ul>}
                    {(role.details.length > 0 || role.publicWork.length > 0) && <details>
                      <summary>{copy.more}<span className="visually-hidden"> {copy.roleAt} {role.name}</span><span aria-hidden="true" className="role-plus">+</span></summary>
                      <div className="role-details">
                        {role.details.map((detail) => <section key={detail.title}>
                          <h5>{detail.title}</h5>
                          {detail.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                        </section>)}
                        {role.publicWork.length > 0 && <section>
                          <h5>{copy.publicWork}</h5>
                          {role.publicWork.map((item) => <p key={item.url}><a href={item.url}>{item.title}</a> {item.body}</p>)}
                        </section>}
                      </div>
                    </details>}
                  </article>
                </li>;
              })}
            </ol>
          </div>
        </section>)}
      </div>

      <section className="background" aria-labelledby="background-title">
        <h2 id="background-title" className="kicker">{copy.background}</h2>
        <div className="background-grid">
          <div>
            <h3>{copy.programs}</h3>
            <ul className="programs">
              {profile.education.map((item) => <li key={item.institution}><b>{item.institution}</b><span>{item.area[lang]}</span><em>{item.startDate}</em></li>)}
            </ul>
          </div>
          <div>
            <h3>{copy.tools}</h3>
            <ul className="tools">{profile.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
          </div>
          <div>
            <h3>{copy.languages}</h3>
            <ul className="programs">{profile.languages.map((language) => <li key={language.en}><b>{language[lang]}</b></li>)}</ul>
          </div>
        </div>
      </section>

      <section id="agents" className="agents" aria-labelledby="agents-title">
        <div className="agents-copy">
          <p className="kicker">{copy.agentsKicker}</p>
          <h2 id="agents-title">{copy.agentsTitle}</h2>
          <p>{copy.agentsBody}</p>
          <ul className="agents-links">
            <li><Link prefetch={false} href={`/${lang}/agents`}>{copy.agentsGuide}<span aria-hidden="true"> →</span></Link></li>
            <li><Link prefetch={false} href="/llms.txt">llms.txt</Link></li>
            <li><Link prefetch={false} href="/api/openapi">OpenAPI</Link></li>
            <li><a href={resumePath(lang, "founder", "json")} download data-track="download_json">JSON</a></li>
            <li><a href={resumePath(lang, "founder", "pdf", "full")} download data-track="download_pdf_full">PDF+</a></li>
          </ul>
        </div>
        <div className="terminal" role="group" aria-label="REST API & MCP">
          <p className="terminal-bar" aria-hidden="true"><i /><i /><i /><span>~/eduardo</span></p>
          <pre><code><span className="terminal-prompt">$ </span>curl &quot;{api}&quot;{"\n"}<span className="terminal-comment"># MCP, Streamable HTTP</span>{"\n"}{mcp}</code></pre>
        </div>
      </section>
    </main>

    <footer id="contact" className="contact">
      <p className="kicker">{copy.contactKicker}</p>
      <figure className="contact-photo" aria-hidden="true">
        <Image src={fullPortrait} alt="" sizes="(max-width: 760px) 30vw, 18vw" />
        <figcaption>{copy.contactFigure}</figcaption>
      </figure>
      <h2 className="contact-title"><a href={`mailto:${contacts.email}`} data-track="contact_email">{copy.contactTitle}<span aria-hidden="true">↗</span></a></h2>
      <div className="contact-grid">
        <p>{copy.contactBody}</p>
        <ul className="contact-links">
          <li><a href={`mailto:${contacts.email}`} data-track="contact_email"><SocialIcon platform="email" />{contacts.email}</a></li>
          <li><a href={contacts.whatsapp} data-track="contact_whatsapp"><SocialIcon platform="whatsapp" />WhatsApp</a></li>
          <li><a href={contacts.linkedin} data-track="social_linkedin"><SocialIcon platform="linkedin" />LinkedIn</a></li>
          <li><a href={contacts.x} data-track="social_x"><SocialIcon platform="x" />X</a></li>
          <li><a href={contacts.github} data-track="social_github"><SocialIcon platform="github" />GitHub</a></li>
        </ul>
      </div>
      <div className="contact-bottom">
        <p>© 2026 Eduardo López</p>
        <ThemeSwitcher locale={lang} className="home-theme" />
        <nav aria-label={copy.footer}>
          <Link prefetch={false} href={`/${lang}/resume/employee`}>{copy.employeeCv}</Link>
          <Link prefetch={false} href={`/${lang}/v2`}>{copy.storyVersion}</Link>
          <Link prefetch={false} href={`/${lang}/privacy`}>{copy.privacy}</Link>
          <a href={REPOSITORY_URL} target="_blank" rel="noopener noreferrer" data-track="view_source">{copy.source}</a>
          <a href="#main">{copy.backToTop}<span aria-hidden="true"> ↑</span></a>
        </nav>
      </div>
    </footer>
    <Soundtrack locale={lang} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structured).replace(/</g, "\\u003c") }} />
  </div>;
}
