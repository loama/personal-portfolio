"use client";

export function MenuLinks({ label, links, menuId }: { label: string; links: { href: string; label: string }[]; menuId: string }) {
  const close = () => document.getElementById(menuId)?.hidePopover();
  return <nav aria-label={label}>
    {links.map((link, index) => <a key={link.href} href={link.href} onClick={close} style={{ "--i": index } as React.CSSProperties}><small>0{index + 1}</small>{link.label}</a>)}
  </nav>;
}
