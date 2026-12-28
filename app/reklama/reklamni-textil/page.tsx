import Link from "next/link";
import { InquiryButton } from "@/components/FinalCta";
import { LinkLabel } from "@/components/LinkLabel";
import { Media } from "@/components/Media";
import { PrintPair, ProductIndex, ServiceDetail, type TextileDetailPage } from "@/components/ServiceDetail";
import { SectionHead } from "@/components/Sections";
import { TextileCard } from "@/components/TextileCard";
import { TextileSelection } from "@/components/TextileSelection";
import { CATALOG_PATH, getCatalog } from "@/lib/malfini";
import { displayColor, featuredTextiles, textileCategories } from "@/lib/textile-range";
import { getCatalogIndex } from "@/lib/malfini-index";
import { catalogCodebooks } from "@/lib/katalog-url";
import { poptavkaUrl } from "@/lib/poptavka";
import { reklamaServices } from "@/lib/services-reklama";
import { buildMetadata } from "@/lib/seo";
import hub from "@/components/ServiceHub.module.css";
import detail from "@/components/ServiceDetail.module.css";
import s from "./textile-service.module.css";

const path = "/reklama/reklamni-textil";
const service = reklamaServices.find(item => item.slug === "reklamni-textil")!;
const page: TextileDetailPage = {
  slug: "reklamni-textil",
  hub: "reklama",
  printLayout: "textile",
  navLabel: "Potisk textilu",
  metaTitle: service.metaTitle,
  metaDescription: service.metaDescription,
  eyebrow: "Reklamní textil",
  h1: "Potisk textilu\ns vaším logem.",
  intro: "Firemní trička a mikiny, čepice na závody i tašky na veletrh. Dodáme je do Ostravy, Opavy i celého Moravskoslezského kraje.",
  hint: "Výběr textilu i schválení náhledu vyřídíte online.",
  scroll: { label: "Katalog MALFINI", href: CATALOG_PATH },
  heroMedia: {
    variant: "square", label: "Firemní textil z Opavy",
    src: "/images/visibly-service-textil-optimized.jpg",
    alt: "Modrá mikina a potištěná trička PS GREEN a BBQ ART na pracovním stole v Opavě",
  },
  faqTitle: "Než zadáte potisk",
  faq: [
    { q: "Můžu k tričkům přidat i tašky a čepice?",
      a: "Ano. V katalogu přidejte každou variantu tlačítkem plus. Pak zvolte „Poptat výběr“. U tašek stačí počet kusů, u triček můžete rozepsat i velikosti." },
    { q: "Co když ještě nevím, který model vybrat?",
      a: "Napište, kdo bude oblečení nosit, při jaké práci a jak často se bude prát. Podle toho doporučíme materiál, střih i způsob potisku." },
    { q: "Jak doobjednáme trička pro nové kolegy?",
      a: "Pošlete číslo nebo datum původní zakázky a počty triček podle velikostí. Připište, jestli chcete zachovat barvu triček, velikost loga i jeho umístění." },
    { q: "Můžete potisknout naše vlastní oblečení?",
      a: "Pošlete fotku místa pro potisk a štítku se složením látky. Nejdřív ověříme, jestli materiál a švy dovolí požadovaný potisk." },
    { q: "V jakém formátu poslat logo?",
      a: "Ideální je logo v křivkách v PDF. Máte jen obrázek? Pošlete ho v největším rozlišení, které máte. Zkontrolujeme, jak velký potisk z něj půjde připravit." },
    { q: "Jak objednáme potisk triček z Ostravy?",
      a: "V katalogu vyberte trička a doplňte počty kusů a velikosti. Logo můžete poslat e-mailem. Náhled schválíte online a hotová trička vám doručíme do Ostravy. Do dílny jezdit nemusíte." },
    { q: "Dodáte textil i do dalších měst v kraji?",
      a: "Ano, po celém Moravskoslezském kraji, od Krnova přes Havířov až po Třinec. Do poptávky napište místo a požadovaný termín. Dopravu zahrneme do nabídky. Osobní odběr si můžete domluvit v Opavě na Komárovské 2662/2." },
  ],
  guides: [
    { label: "Jak vybrat potisk textilu", href: "/pruvodce/jak-vybrat-potisk-textilu-pro-firmu" },
    { label: "Tisk pro firmy v Ostravě", href: "/tiskarna-ostrava" },
    { label: "Dodání po celém kraji", href: "/moravskoslezsky-kraj" },
    { label: "Kde nás v Opavě najdete", href: "/kontakt#studio" },
  ],
  finalTitle: "Co ponese vaše logo?",
  finalText: "Třeba „Pro kavárnu v Ostravě potřebujeme 12 černých triček a 50 plátěných tašek. Na trička malé logo na hrudi, na tašky velké přes celou šířku.“",
  finalCta: "Nacenit potisk",
};
const quote = { label: page.finalCta, href: poptavkaUrl(page.slug) };
export const metadata = buildMetadata({
  title: page.metaTitle, description: page.metaDescription, path, image: page.heroMedia.src,
});

const examples = [
  {
    title: "Stříbrný potisk pro BBQ ART",
    src: "/images/realizace-bbqart-textil-optimized.jpg",
    alt: "Černé tričko obsluhy se stříbrným logem BBQ ART na hrudi",
    text: "Stříbrný burger na černém tričku ladí se zrcadlovým food truckem. Motiv jsme vyřezali z nažehlovací fólie. Když do týmu přibude někdo nový, sáhneme po uloženém návrhu.",
    link: { label: "Od trička po food truck", href: "/realizace/bbq-art" },
  },
  {
    title: "Dvě barvy triček pro PS GREEN",
    src: "/images/realizace-ps-green-textil-tiskoviny-optimized.jpg",
    alt: "Zelené a bílé tričko PS GREEN s kontrastním logem vedle firemních tiskovin",
    text: "Na zeleném tričku je nápis bílý, na bílém tmavý. Červený strom zůstává stejný. Obě verze loga jsme v Opavě přenesli na trička a mikiny termolisem.",
    link: { label: "Celá zakázka pro PS GREEN", href: "/realizace/ps-green" },
  },
];

export default async function TextileServicePage() {
  const catalog = await getCatalog();
  const categories = catalog && catalogCodebooks(catalog).category;
  const index = catalog && await getCatalogIndex(catalog);
  const models = new Map(catalog?.groups.flatMap(g => g.products.map(p => [p.code, p] as const)));
  const samples = featuredTextiles.flatMap(([code]) => models.get(code) ?? []).slice(0, 3);

  return (
    <ServiceDetail page={page} quote={quote}
      crumbs={[{ label: "Reklama", href: "/reklama" }, { label: page.navLabel, href: path }]}
      aside={
        <figure className={detail.installation} data-pilot-sequence>
          <Link href={CATALOG_PATH} className={s.heroPhoto} data-pilot-enter aria-label="Vybrat textil v katalogu MALFINI">
            <Media media={page.heroMedia} priority sizes="(max-width: 800px) 92vw, 44vw" />
          </Link>
          <figcaption className={s.categories} data-pilot-enter>
            {textileCategories.map(([code, label]) => (
              <Link key={code} className="arrow-link" href={`${CATALOG_PATH}?typ=${categories?.toSlug.get(code) ?? code}#katalog`} prefetch={false}>
                <LinkLabel>{label}</LinkLabel>
              </Link>
            ))}
          </figcaption>
        </figure>
      }>
      <ProductIndex items={[
        { label: "Modely", href: "#katalog" }, { label: "Cena", href: "#cena" },
        { label: "Realizace", href: "#realizace" }, { label: "Otázky", href: "#otazky" },
      ]} />

      <section id="katalog" className={`container ${hub.handover}`}>
        <SectionHead title="Na co dáme vaše logo?" circleMotion="reading"
          text="Barvu vyberete v detailu. Tlačítkem plus přidáte model rovnou do poptávky. Ceny jsou za kus bez potisku a DPH." />
        {catalog && index && samples.length > 0 && (
          <div className={s.samples} data-pilot-sequence>
            {samples.map(product => {
              const color = displayColor(product);
              return <div key={product.code} data-pilot-enter>
                <TextileCard product={product} color={color} colorName={catalog.colors[color]?.name ?? color}
                  brand={index.brands[product.code]} preview />
              </div>;
            })}
          </div>
        )}
        <div data-inquiry-clearance="">
          <TextileSelection />
          <div className={s.catalogLink} data-pilot-enter>
            {models.size > 0 && <p>V katalogu najdete {models.size} modelů od batohů po pracovní bundy.</p>}
            <Link className="btn btn--solid" href={CATALOG_PATH}><LinkLabel>Celý katalog MALFINI</LinkLabel></Link>
          </div>
        </div>
      </section>

      <section className={`container ${hub.handover} ${s.price}`} id="cena" data-pilot-sequence="reading">
        <div>
          <h2 className="h2" data-pilot-enter="heading">Jak počítáme cenu 30 triček s logem?</h2>
          <p className="hero__sub" data-pilot-enter>K ceně triček připočteme přípravu motivu, potisk a případnou dopravu. Když součet bez DPH vydělíte 30, získáte cenu za kus.</p>
          <div data-pilot-enter><InquiryButton {...quote} /></div>
        </div>
        <dl>
          <div data-pilot-enter>
            <dt>Příklad poptávky</dt>
            <dd>„Potřebujeme 30 černých pracovních triček (6× M, 14× L a 10× XL). Vlevo na hrudi chceme bílé logo široké 9 cm. Podklady posíláme v PDF. Prosíme o doručení do Ostravy nejpozději 15. května.“</dd>
          </div>
          <div data-pilot-enter>
            <dt>Cena samotných triček</dt>
            <dd>V detailu modelu vyberte černou barvu a otevřete „Ceny podle velikosti“. Použijte ceny bez DPH a sečtěte 6× cenu za M, 14× cenu za L a 10× cenu za XL.</dd>
          </div>
          <div data-pilot-enter>
            <dt>Kolik potisků nacenit?</dt>
            <dd>Při jednom logu na hrudi počítáme 30 potisků. S logem i na zádech už je to 60 potisků. Uveďte proto šířku motivu pro každé místo zvlášť.</dd>
          </div>
        </dl>
      </section>
      <PrintPair id="realizace" title="Jak vypadá hotový potisk?" items={examples} square />
    </ServiceDetail>
  );
}
