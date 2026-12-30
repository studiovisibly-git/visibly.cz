import Link from "next/link";
import { LinkLabel } from "@/components/LinkLabel";
import { Media } from "@/components/Media";
import { PrintConfigLink } from "./PrintConfigLink";
import { bannerConfigHref, bannerOrder, defaultBanner } from "@/lib/banner-order";
import { boardOrder, defaultBoard } from "@/lib/board-order";
import { defaultSolvent, solventOrder } from "@/lib/solvent-order";
import s from "./tisk-overview.module.css";

// Jde o výslovně zvolené příklady. Do obecné poptávky se jejich údaje nepřenášejí.
const fence = {
  ...defaultBanner, width: "300", quantity: "2", height: "100",
  spacing: "poradit", delivery: "doprava", ostrava: true,
} as const;
const banner = bannerOrder(fence)!;
const film = solventOrder({ ...defaultSolvent, width: "200", height: "100", quantity: "2", finish: "mat", delivery: "montaz" })!;
const board = boardOrder({ ...defaultBoard, width: "120", height: "80", quantity: "5", material: "dibond", thickness: "3" })!;

const examples = [
  {
    title: "Plachty na plot",
    photo: "vzorek-oko",
    alt: "Kovové oko ve zpevněném lemu reklamní plachty",
    order: { count: banner.count, size: banner.size, total: banner.area, editHref: bannerConfigHref(fence) },
    text: "Dvě plachty s oky po obvodu a dopravou do Ostravy. Rozteč ok doporučíme podle plotu.",
    action: "Upravit plachty",
    process: "Rolový UV tisk do 3,2 m",
    href: "/technologie/rolovy-uv-tisk",
  },
  {
    title: "Fólie na výlohu",
    photo: "solvent-role-media",
    alt: "Role bílé fólie se zeleným potiskem",
    order: film,
    text: "Dvě skla vedle sebe. Motiv vytiskneme na samolepicí fólii, ochráníme matnou laminací a nalepíme.",
    action: "Upravit fólie",
    process: "Solventní tisk na Epsonu",
    href: "/technologie/solventni-tisk",
  },
  {
    title: "Cedule na fasádu",
    photo: "vzorek-sendvicove-desky",
    alt: "Detail hrany dvou potištěných sendvičových desek",
    order: board,
    text: "Pět cedulí pro pobočky vytiskneme přímo na Dibond o tloušťce 3 mm. Vyzvednete si je v Opavě.",
    action: "Upravit desky",
    process: "UV tisk na desky",
    href: "/technologie/uv-tisk-na-desky",
  },
];

export function PrintExamples() {
  return (
    <section className={`container ${s.examples}`} id="velkoplosny-tisk" aria-labelledby="priklady">
      <div className={s.intro} data-pilot-sequence="reading">
        <h2 className="h2" data-pilot-enter="heading" id="priklady">Velkoplošný tisk</h2>
        <p data-pilot-enter>Vyberte si vzorovou zakázku. Rozměry, počty i provedení si v dalším kroku upravíte podle sebe.</p>
      </div>
      <div className={s.series} data-pilot-sequence="reading">
        {examples.map(({ title, photo, alt, order, text, action, process, href }) => (
          <article key={title} data-pilot-enter>
            <PrintConfigLink href={order.editHref} prefetch={false} className={s.sample}>
              <Media media={{ label: title, variant: "wide", src: `/images/technologie/${photo}.webp`, alt }}
                sizes="(max-width: 720px) 92vw, (max-width: 1440px) 31vw, 430px" />
              <h3>{title}</h3>
              <p>{text}</p>
              <span className={s.size}>
                <span>{order.count} ks · {order.size}</span>
                <strong><span className="sr-only">Celkem </span>{order.total} m²</strong>
              </span>
              <span className="btn"><LinkLabel>{action}</LinkLabel></span>
            </PrintConfigLink>
            <Link href={href} prefetch={false} className="arrow-link"><LinkLabel>{process}</LinkLabel></Link>
          </article>
        ))}
      </div>
    </section>
  );
}
