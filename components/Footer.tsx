import { CircleMotion } from "@/components/CircleMotion";
import { LinkLabel } from "@/components/LinkLabel";
import Link from "next/link";
import {
  ADDRESS_FULL,
  COMPANY_LEGAL,
  EMAIL,
  EMAIL_HREF,
  MAPS_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
} from "@/lib/site";

const sitemapLinks = [
  { label: "Realizace", href: "/realizace" },
  { label: "Technologie", href: "/technologie" },
  { label: "O nás", href: "/o-nas" },
  { label: "Průvodce", href: "/pruvodce" },
  { label: "Pro agentury", href: "/pro-agentury" },
  { label: "Reklamní plochy Opava", href: "/reklamni-plochy-opava" },
  { label: "Kontakt", href: "/kontakt" },
];

const pusobnostLinks = [
  { label: "Tiskárna Ostrava", href: "/tiskarna-ostrava" },
  { label: "Polepy Ostrava", href: "/polepy-ostrava" },
  { label: "Reklama Ostrava", href: "/reklama-ostrava" },
  { label: "Moravskoslezský kraj", href: "/moravskoslezsky-kraj" },
];

/** Minimální, tichá patička podle vzoru šablony. */
export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <CircleMotion className="footer__grid">
          <div className="footer__brand" data-pilot-enter="footer">
            <Link href="/" className="footer-logo" aria-label="Visibly — úvodní stránka">
              <img src="/visibly-logo.svg" alt="Visibly" width={64} height={64} />
            </Link>
            <p>
              Jsme tiskárna a reklamní studio z Opavy. Na montáže jezdíme po Moravskoslezském kraji,
              tiskoviny posíláme do celého Česka.
            </p>
          </div>

          <nav className="footer__sitemap" data-pilot-enter="footer" aria-label="Mapa webu">
            <h3>Sitemap</h3>
            <ul>
              <li>
                <Link href="/tisk">Tisk</Link>
              </li>
              <li>
                <Link href="/polepy">Polepy</Link>
              </li>
              <li>
                <Link href="/reklama">Reklama</Link>
              </li>
              {sitemapLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav data-pilot-enter="footer" aria-label="Působnost">
            <h3>Působnost</h3>
            <ul>
              {pusobnostLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__contact" data-pilot-enter="footer">
            <h3>Kontakt</h3>
            <ul>
              <li>
                <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
              </li>
              <li>
                <a href={EMAIL_HREF}>{EMAIL}</a>
              </li>
              <li>
                <a href={MAPS_URL} target="_blank" rel="noopener">
                  <LinkLabel>{ADDRESS_FULL}</LinkLabel>
                </a>
              </li>
            </ul>
          </div>
        </CircleMotion>

        <div className="footer__legal">
          <span>
            © {new Date().getFullYear()} {COMPANY_LEGAL} ·{" "}
            <Link href="/cookies" className="underline-slide">Cookies</Link> ·{" "}
            <Link href="/mapa-webu" className="underline-slide">Mapa webu</Link>
          </span>
          {/* Web je sám ukázka práce — drobná nabídka v patě, ne velký blok. */}
          <Link href="/webdesign" className="footer__pitch">
            <LinkLabel>Líbí se vám náš web? Navrhneme i ten váš.</LinkLabel>
          </Link>
        </div>
      </div>
    </footer>
  );
}
