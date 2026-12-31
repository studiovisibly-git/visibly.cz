import Image from "next/image";
import { ConfigLink } from "@/components/ConfigLink";
import { LinkLabel } from "@/components/LinkLabel";
import { ProductDirectory, type DirectoryGroup } from "@/components/ProductDirectory";
import type { LinkItem } from "@/lib/types";
import s from "./polepy.module.css";

function VehicleCalculator() {
  return (
    <div className={s.calculator} data-pilot-enter>
      <ConfigLink href="/pruvodce/kolik-stoji-polep-auta#kalkulacka" prefetch={false}>
        <div>
          <h4>Kalkulačka polepu vozů</h4>
          <p>Vyberte typ vozu, rozsah polepu a počet stejných aut nebo dodávek.</p>
          <span className="btn"><LinkLabel>Spočítat cenu polepu</LinkLabel></span>
        </div>
        <Image src="/images/polepy/skoda-octavia-castecny.webp" alt="" width={1024} height={472}
          sizes="(max-width: 960px) 140px, 220px" />
      </ConfigLink>
    </div>
  );
}

const groups: DirectoryGroup[] = [
  {
    title: "Vozidla", id: "vozidla",
    items: [
      {
        title: "Polepy aut",
        href: "/polepy/polepy-aut",
        text: "Logo na dveře, grafika přes bok nebo celopolep vozu.",
        src: "/images/realizace-ps-green-polep-480.jpg",
        alt: "Bílý pick-up PS GREEN s logem na dveřích a motivem lesa na boku",
        tools: [{ label: "Vybrat rozsah polepu", anchor: "varianty" }],
      },
      {
        title: "Polepy dodávek",
        href: "/polepy/polepy-dodavek",
        text: "Kontakt na zadních dveřích i velký motiv přes bok dodávky.",
        src: "/images/realizace-rezani-betonu-dodavka-480.jpg",
        alt: "Bílá dodávka s červeným logem a názvem firmy na boku",
        tools: [{ label: "Vybrat rozsah polepu", anchor: "varianty" }],
      },
    ],
    supplement: <VehicleCalculator />,
  },
  {
    title: "Výlohy a interiéry", id: "vylohy-a-interiery",
    items: [
      {
        title: "Polepy výloh",
        href: "/polepy/polepy-vyloh",
        text: "Otevírací doba, mléčné pruhy i fotografie přes celou výlohu.",
        src: "/images/vylohy-ostrava/montaz.webp",
        alt: "Lepení bílého loga kavárny na sklo výlohy",
        tools: [
          { label: "Porovnat fólie", anchor: "varianty" },
          { label: "Zadat rozměry", anchor: "cena" },
        ],
      },
      {
        title: "Interiérové polepy",
        href: "/polepy/interierove-polepy",
        text: "Soukromí v zasedačce, logo na recepci i grafika na stěnu.",
        src: "/images/realizace-andante-recepce-optimized.jpg",
        alt: "Bílé logo hotelu Andante na tmavém recepčním pultu",
        tools: [
          { label: "Porovnat fólie", anchor: "soukromi" },
          { label: "Vybrat povrch", anchor: "zadani" },
        ],
      },
      {
        title: "Řezaná grafika",
        href: "/polepy/rezana-grafika",
        text: "Logo, symbol nebo otevírací doba z fólie bez pozadí.",
        src: "/images/realizace-andante-dvere-optimized.jpg",
        alt: "Nápis Andante vyřezaný z pískované fólie na skle vstupních dveří",
        tools: [{ label: "Vybrat motiv a barvu", anchor: "cena" }],
      },
    ],
  },
];

export function SurfaceGuide({ inquiry }: { inquiry: LinkItem }) {
  return (
    <ProductDirectory
      title="Co chcete polepit?"
      groups={groups}
      inquiry={inquiry}
      advice={<>Nejste si jistí výběrem?<br /><span className={s.note}>Pošlete nám fotku plochy a napište, co na ní má být vidět. Doporučíme fólii a způsob montáže.</span></>}
      secondary={{ label: "Samolepky a fólie bez montáže", href: "/tisk/samolepky-a-folie" }}
    />
  );
}
