import { LinkLabel } from "@/components/LinkLabel";
import { Media } from "@/components/Media";
import { bannerConfigHref, bannerOrder, defaultBanner } from "@/lib/banner-order";
import { boardOrder } from "@/lib/board-order";
import { printSign, printSignHref } from "@/lib/sign-order";
import { printPane, printStorefrontHref, storefrontInquiry } from "@/lib/storefront";
import { PrintConfigLink } from "./PrintConfigLink";
import s from "./tisk-overview.module.css";

// Stejné údaje pro součty na kartách a pro předvyplnění konkrétního výrobku.
const fence = {
  ...defaultBanner, width: "300", quantity: "2", height: "100",
  spacing: "poradit", delivery: "doprava", ostrava: true,
} as const;
const banner = bannerOrder(fence)!;
const windows = storefrontInquiry("tistena", [printPane]);
const board = boardOrder(printSign)!;

const examples = [
  {
    title: "Plachty a bannery",
    photo: "vzorek-oko",
    alt: "Kovové oko ve zpevněném lemu reklamní plachty",
    count: banner.count, size: banner.size, total: banner.area,
    text: "Dvě plachty na plot se zpevněným lemem a oky po obvodu. Dovezeme je do Ostravy.",
    action: "Sestavit plachtu",
    href: bannerConfigHref(fence),
  },
  {
    title: "Fólie a výlohy",
    photo: "solvent-role-media",
    alt: "Role bílé fólie se zeleným potiskem",
    count: windows.count, size: `${printPane.width} × ${printPane.height} cm`, total: windows.area,
    text: "Dvě skla vedle sebe. Tištěnou fólii ochráníme matnou laminací a nalepíme na výlohu.",
    action: "Navrhnout polep",
    href: printStorefrontHref,
  },
  {
    title: "Cedule a desky",
    photo: "vzorek-sendvicove-desky",
    alt: "Detail hrany dvou potištěných sendvičových desek",
    count: board.count, size: board.size, total: board.total,
    text: "Pět cedulí pro pobočky vytiskneme přímo na Dibond o tloušťce 3 mm. Vyzvednete si je v Opavě.",
    action: "Sestavit ceduli",
    href: printSignHref,
  },
];

export function PrintExamples() {
  return (
    <section className={`container ${s.examples}`} id="velkoplosny-tisk" data-inquiry-clearance="" aria-labelledby="priklady">
      <div className={s.intro} data-pilot-sequence="reading">
        <h2 className="h2" data-pilot-enter="heading" id="priklady">Velkoplošný tisk</h2>
        <p data-pilot-enter>Vyberte si vzorovou zakázku. Rozměry, počty i provedení si upravíte v dalším kroku.</p>
      </div>
      <div className={s.series} data-pilot-sequence="reading">
        {examples.map(({ title, photo, alt, count, size, total, text, action, href }) => (
          <article key={title} data-pilot-enter>
            <PrintConfigLink href={href} data-print-example="" prefetch={false} className={s.sample}>
              <Media media={{ label: title, variant: "wide", src: `/images/technologie/${photo}.webp`, alt }}
                sizes="(max-width: 720px) 92vw, (max-width: 1440px) 31vw, 430px" />
              <h3>{title}</h3>
              <p>{text}</p>
              <span className={s.size}>
                <span>{count} ks · {size}</span>
                <strong><span className="sr-only">Celkem </span>{total} m²</strong>
              </span>
              <span className="btn"><LinkLabel>{action}</LinkLabel></span>
            </PrintConfigLink>
          </article>
        ))}
      </div>
      <div className={s.check} data-pilot-enter>
        <p>Vejde se váš motiv do jednoho kusu?</p>
        <PrintConfigLink className="arrow-link" href="/tisk/velkoformatovy-tisk#rozmer">
          <LinkLabel>Ověřit rozměr</LinkLabel>
        </PrintConfigLink>
      </div>
    </section>
  );
}
