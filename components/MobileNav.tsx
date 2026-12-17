import Link from "next/link";
import { groupedNav, studioLinks } from "@/lib/nav";
import type { LinkItem } from "@/lib/types";
import { CircleDisclosure } from "./CircleDisclosure";
import { LinkLabel } from "./LinkLabel";
import { Media } from "./Media";
import { PhoneLink } from "./PhoneLink";

const pages = groupedNav.filter(item => !item.groups);
const extra = [
  ...studioLinks.map(({ shortLabel, label, href }) => ({ label: shortLabel ?? label, href })),
  { label: "Průvodce", href: "/pruvodce" },
  { label: "Pro agentury", href: "/pro-agentury" },
];

// Při výměně oborů se zároveň zavírá předchozí seznam, někdy nad viditelnou částí.
async function revealCategory(event: React.SyntheticEvent) {
  const details = event.target;
  if (!(details instanceof HTMLDetailsElement) || !details.open) return;
  const menu = details.closest("dialog");
  if (!menu) return;
  const start = menu.scrollTop;
  const animations = details.getAnimations({ subtree: true });
  await Promise.allSettled(animations.map(animation => animation.finished));
  // Kdo už sám pokračuje dolů, tomu seznam nevracíme.
  if (!details.open || menu.scrollTop > start) return;
  details.parentElement?.scrollIntoView({
    block: "nearest",
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
  });
}

export function MobileNav({ pathname, poptat }: { pathname: string; poptat: string }) {
  function link({ label, href }: LinkItem) {
    return (
      <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>
        <span className="link-label">{label}</span>
      </Link>
    );
  }

  return (
    <nav className="mobile-nav" aria-label="Mobilní navigace" onToggle={revealCategory}>
      {groupedNav.map(item => item.groups && (
        <div className="mobile-nav__category" key={item.href}>
          <Link href={item.href} className="mobile-nav__hub"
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
        <div className="mobile-nav__pages">{pages.map(link)}</div>
        <div className="mobile-nav__extra">{extra.map(link)}</div>
        <div className="mobile-nav__actions">
          <Link href={poptat} className="btn btn--solid"><LinkLabel>Poptat výrobu</LinkLabel></Link>
          <PhoneLink />
        </div>
      </div>
    </nav>
  );
}
