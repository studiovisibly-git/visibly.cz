import { ServiceGuide } from "@/components/ServiceHub";
import { byMenuOrder } from "@/lib/nav";
import { poptavkaUrl } from "@/lib/poptavka";
import type { LinkItem } from "@/lib/types";

const surfaces = [
  {
    title: "Polepy aut",
    slug: "polepy-aut",
    label: "Poptat polep auta",
    configurator: { label: "Konfigurátor polepu auta", href: "/polepy/polepy-aut#varianty" },
    text: "Logo na dveře, nebo grafiku přes celý bok? Návrh uvidíte na fotce svého vozu ještě před výrobou.",
    src: "/images/realizace-ps-green-optimized.jpg",
    alt: "Logo, telefon a motiv lesa na dveřích bílého vozu PS GREEN",
    crop: "translate(-1%, 91%) scale(2.84)",
  },
  {
    title: "Polepy dodávek",
    slug: "polepy-dodavek",
    label: "Poptat polep dodávky",
    configurator: { label: "Konfigurátor polepu dodávky", href: "/polepy/polepy-dodavek#varianty" },
    text: "Jeden návrh přizpůsobíme všem modelům. Vozy polepíme v Opavě postupně, aby rozvoz běžel dál.",
    src: "/images/realizace-rezani-betonu-dodavka-760.jpg",
    alt: "Bílá dodávka s výrazným červeným logem a názvem firmy přes boční dveře",
  },
  {
    title: "Polepy výloh",
    slug: "polepy-vyloh",
    label: "Poptat polep výlohy",
    configurator: { label: "Konfigurátor polepu výlohy", href: "/polepy/polepy-vyloh#varianty" },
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
    configurator: { label: "Konfigurátor polepu interiéru", href: "/polepy/interierove-polepy#zadani" },
    text: "Od loga na recepci po mléčný pruh na skle zasedačky. S výběrem fólie nám pomůže fotka povrchu zblízka.",
    src: "/images/realizace-andante-recepce-optimized.jpg",
    alt: "Bílé logo hotelu Andante na tmavém recepčním pultu",
    crop: "translateY(-19%) scale(1.48)",
    more: { label: "Vyzkoušet fólie na skle", href: "/polepy/interierove-polepy#soukromi" },
  },
  {
    title: "Řezaná grafika",
    slug: "rezana-grafika",
    label: "Poptat řezaný nápis",
    configurator: { label: "Konfigurátor řezané grafiky", href: "/polepy/rezana-grafika#cena" },
    text: "Logo nebo otevírací dobu vyřežeme z fólie bez pozadí. Menší nápisy dodáme i s návodem k nalepení.",
    src: "/images/realizace-andante-dvere-optimized.jpg",
    alt: "Nápis Andante vyřezaný z pískované fólie na skle vstupních dveří",
    crop: "translate(48%, 5%) scale(2.6)",
  },
].map(({ slug, label, ...item }) => ({
  ...item,
  href: `/polepy/${slug}`,
  cta: { label, href: poptavkaUrl(slug) },
})).sort(byMenuOrder("/polepy"));

export function SurfaceGuide({ inquiry }: { inquiry: LinkItem }) {
  return (
    <ServiceGuide
      title="Jaký polep hledáte?"
      detailLabel="Detail služby"
      items={surfaces}
      advice="Nejste si jistí výběrem? Vyfoťte plochu a napište, co na ní má být vidět. Doporučíme fólii a spočítáme cenu."
      inquiry={inquiry}
      secondary={{ label: "Samolepky a fólie bez montáže", href: "/tisk/samolepky-a-folie" }}
    />
  );
}
