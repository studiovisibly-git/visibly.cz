import Link from "next/link";
import { RegionalLink } from "@/components/RegionalLink";
import { memo, type MouseEvent } from "react";
import { groupedNav, studioLinks } from "@/lib/nav";
import type { LinkItem } from "@/lib/types";
import { CircleDisclosure } from "./CircleDisclosure";
import { LinkLabel } from "./LinkLabel";
import { Media } from "./Media";
import { PhoneLink } from "./PhoneLink";

const pages = groupedNav.filter(item => !item.groups);
const extra = [
  { label: "Průvodce", href: "/pruvodce" },
  { label: "Pro agentury", href: "/pro-agentury" },
];

// Změříme jen výchozí a cílovou polohu. I posun pod pevnou hlavičku
// je součástí jednoho pohybu, bez dalšího rolování po rozbalení.
function toggleCategory(event: MouseEvent<HTMLElement>) {
  const details = (event.target as Element).closest("summary")?.parentElement;
  if (!(details instanceof HTMLDetailsElement)) return;
  event.preventDefault();

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rows = reduced ? [] : Array.from(event.currentTarget.children);
  const before = rows.map(row => row.getBoundingClientRect().top);
  // Při rychlém přepnutí pokračujeme tam, kde se řádky právě nacházejí.
  for (const row of rows) {
    for (const motion of row.getAnimations()) {
      if (motion.id === "menu-row") motion.cancel();
    }
  }

  details.open = !details.open;
  if (details.open) details.parentElement?.scrollIntoView({ block: "nearest", behavior: "instant" });
  const offsets = rows.map((row, i) => before[i] - row.getBoundingClientRect().top);
  rows.forEach((row, i) => {
    if (Math.abs(offsets[i]) < 0.5) return;
    row.animate({ translate: [`0 ${offsets[i]}px`, "0 0"] }, {
      id: "menu-row", duration: 260, easing: "cubic-bezier(.22, 1, .36, 1)",
    });
  });
}

export const MobileNav = memo(function MobileNav({ pathname, poptat, inquirySubject }: { pathname: string; poptat: string; inquirySubject: string }) {
  function link({ label, href }: LinkItem) {
    return (
      <Link key={href} href={href} prefetch={false} aria-current={pathname === href ? "page" : undefined}>
        <span className="link-label">{label}</span>
      </Link>
    );
  }

  return (
    <nav className="mobile-nav" aria-label="Mobilní navigace" onClick={toggleCategory}>
      {groupedNav.map(item => item.groups && (
        <div className="mobile-nav__category" key={item.href}>
          <Link href={item.href} className="mobile-nav__hub" prefetch={false}
            aria-current={pathname === item.href ? "page" : pathname.startsWith(`${item.href}/`) ? "location" : undefined}
          >
            <Media media={{ label: item.label, variant: "circle", src: item.photo, alt: "" }} sizes="76px" />
            <span className="link-label">{item.label}</span>
          </Link>
          <CircleDisclosure name="mobile-services" label={<span className="sr-only">Nabídka – {item.label}</span>}>
            <div className="mobile-nav__groups">
              {item.groups.map(({ title, links }) => (
                <div className="mobile-nav__group" key={title}>
                  <div className="eyebrow">{title}</div>
                  <div className="mobile-menu__sub" role="group" aria-label={title}>{links.map(link)}</div>
                </div>
              ))}
            </div>
          </CircleDisclosure>
        </div>
      ))}
      <div className="mobile-nav__shortcuts">
        <div className="mobile-nav__studio">
          {studioLinks.map(({ href, shortLabel, photo }) => (
            <Link key={href} href={href} prefetch={false} aria-current={pathname === href ? "page" : undefined}>
              <Media media={{ label: shortLabel, variant: "circle", src: photo, alt: "" }} sizes="56px" />
              <span className="link-label">{shortLabel}</span>
            </Link>
          ))}
        </div>
        <div className="mobile-nav__pages">{pages.map(link)}</div>
        <div className="mobile-nav__extra">{extra.map(link)}</div>
        <div className="mobile-nav__actions">
          <RegionalLink href={poptat} prefetch={false} className="btn btn--solid"><LinkLabel>Poptat {inquirySubject}</LinkLabel></RegionalLink>
          <PhoneLink />
        </div>
      </div>
    </nav>
  );
});
