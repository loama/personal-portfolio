import Link from "next/link";
import { MenuLinks } from "./menu-links";
import { homeCopy } from "@/lib/home-copy";
import { LOCALES, type Locale } from "@/lib/site";

export function HomeHeader({ locale }: { locale: Locale }) {
  const copy = homeCopy[locale];
  const links = [
    { href: "#work", label: copy.links.work },
    { href: "#path", label: copy.links.path },
    { href: "#agents", label: copy.links.agents },
    { href: "#contact", label: copy.links.contact },
  ];
  const languages = <nav aria-label={copy.language} className="home-languages">
    {LOCALES.map((lang) => <Link prefetch={false} key={lang} href={`/${lang}`} hrefLang={lang} lang={lang} aria-current={lang === locale ? "page" : undefined}>{lang.toUpperCase()}</Link>)}
  </nav>;

  return <header className="home-header">
    <Link prefetch={false} href={`/${locale}`} className="home-wordmark">
      <span>Eduardo López</span>
      <em>{copy.nickname}</em>
    </Link>
    <nav aria-label={copy.navigation} className="home-nav">
      {links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
    </nav>
    <div className="home-header-end">
      {languages}
      <button type="button" className="home-menu-button" popoverTarget="home-menu">{copy.menu}</button>
    </div>
    <div id="home-menu" popover="auto" className="home-menu">
      <div className="home-menu-top">
        <p>Eduardo López</p>
        <button type="button" className="home-menu-close" popoverTarget="home-menu" popoverTargetAction="hide">{copy.close}</button>
      </div>
      <MenuLinks label={copy.menu} links={links} menuId="home-menu" />
    </div>
  </header>;
}
