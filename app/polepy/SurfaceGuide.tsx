import Link from "next/link";
import { LinkLabel } from "@/components/LinkLabel";
import { ServicePreviewList } from "@/components/ServicePreviewList";
import { poptavkaUrl } from "@/lib/poptavka";
import type { LinkItem } from "@/lib/types";
import styles from "./polepy.module.css";

const surfaces = [
  {
    title: "Polepy aut",
    slug: "polepy-aut",
    label: "Poptat polep auta",
    text: "Logo na dveře, nebo grafiku přes celý bok? Návrh uvidíte na fotce svého vozu ještě před výrobou.",
    src: "/images/realizace-ps-green-optimized.jpg",
    alt: "Logo, telefon a motiv lesa na dveřích bílého vozu PS GREEN",
    crop: "translate(-1%, 91%) scale(2.84)",
  },
  {
    title: "Dodávky a flotily",
    slug: "polepy-dodavek",
    label: "Poptat polep dodávky",
    text: "Jeden návrh přizpůsobíme všem modelům. Vozy polepíme v Opavě postupně, aby rozvoz běžel dál.",
    src: "/images/realizace-rezani-betonu-dodavka-760.jpg",
    alt: "Bílá dodávka s výrazným červeným logem a názvem firmy přes boční dveře",
  },
  {
    title: "Polepy výloh",
    slug: "polepy-vyloh",
    label: "Poptat polep výlohy",
    text: "Co má být vidět z ulice a kde chcete soukromí? Pošlete fotku výlohy, rozměry skel a město.",
    src: "/images/visibly-service-polepy-optimized.jpg",
    alt: "Výloha LineaLux s logem na průhledném skle a tmavým pásem u země",
    crop: "translate(-57%, 24%) scale(2.2)",
    more: { label: "Montáž v Ostravě", href: "/polepy-ostrava" },
  },
  {
    title: "Interiérové polepy",
    slug: "interierove-polepy",
    label: "Poptat polep interiéru",
    text: "Od loga na recepci po mléčný pruh na skle zasedačky. S výběrem fólie nám pomůže fotka povrchu zblízka.",
    src: "/images/realizace-andante-recepce-optimized.jpg",
    alt: "Bílé logo hotelu Andante na tmavém recepčním pultu",
    crop: "translateY(-19%) scale(1.48)",
  },
  {
    title: "Řezané nápisy",
    slug: "rezana-grafika",
    label: "Poptat řezaný nápis",
    text: "Logo nebo otevírací dobu vyřežeme z fólie bez pozadí. Menší nápisy dodáme i s návodem k nalepení.",
    src: "/images/realizace-andante-dvere-optimized.jpg",
    alt: "Nápis Andante vyřezaný z pískované fólie na skle vstupních dveří",
    crop: "translate(48%, 5%) scale(2.6)",
  },
].map(({ slug, label, ...item }) => ({
  ...item,
  href: `/polepy/${slug}`,
  cta: { label, href: poptavkaUrl(slug) },
}));

export function SurfaceGuide({ inquiry }: { inquiry: LinkItem }) {
  return (
    <section className={`container ${styles.guide}`} id="rozcestnik" aria-labelledby="vyber">
      <h2 className="h2" id="vyber">Jaký polep hledáte?</h2>
      <ServicePreviewList items={surfaces} />
      <div className={styles.advice}>
        <p>Nejste si jistí výběrem? Vyfoťte plochu a napište, co na ní má být vidět. Doporučíme fólii a spočítáme cenu.</p>
        <div className={styles.actions} data-inline-inquiry="">
          <Link className="btn btn--solid" href={inquiry.href}>{inquiry.label}</Link>
          <Link className="arrow-link" href="/tisk/samolepky-a-folie">
            <LinkLabel>Samolepky a fólie bez montáže</LinkLabel>
          </Link>
        </div>
      </div>
    </section>
  );
}
