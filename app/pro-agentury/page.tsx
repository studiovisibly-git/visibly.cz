import Link from "next/link";
import { LinkLabel } from "@/components/LinkLabel";
import { PhotoViews } from "@/components/PhotoViews";
import { SectionHead, WorkCard } from "@/components/Sections";
import { ProductChoices, ProductIndex, ServiceDetail } from "@/components/ServiceDetail";
import hub from "@/components/ServiceHub.module.css";
import { agencyInquiryUrl, agencyPriceUrl } from "@/lib/agency-order";
import { buildMetadata } from "@/lib/seo";
import { ADDRESS_FULL, MAPS_URL } from "@/lib/site";
import type { AgencyDetailPage } from "@/lib/types";
import { PrintIllustration } from "./PrintIllustration";
import s from "./AgencyPrint.module.css";
import { AgencyPrint } from "./AgencyPrint";

const page: AgencyDetailPage = {
  slug: "pro-agentury",
  hub: null,
  navLabel: "Tisk pro reklamní agentury a grafická studia",
  metaTitle: "Tisk pro agentury a grafická studia | Opava a Ostrava | Visibly",
  metaDescription: "Velkoplošný tisk pro agentury a grafická studia. Vložte rozpis z Excelu, spočítejte m² plachet i fólií a rozdělte zakázku mezi Opavu, Ostravu a celý kraj.",
  eyebrow: "Partnerská tiskárna v Opavě",
  h1: "Tisk pro\nagentury",
  intro: "Plachty na plot, fólie do výloh i cedule pro celou síť prodejen. Stačí nám jeden rozpis z Excelu. V Opavě vše vytiskneme a na pobočky doručíme pod vaší značkou.",
  heroMedia: {
    label: "Tisk z role v Opavě",
    src: "/video/epson-tisk-mini.mp4",
    webm: "/video/technologie/prehled-stroj.webm",
    poster: "/images/technologie/prehled-stroj.webp",
    alt: "Pohled do tiskárny Epson při barevném tisku na roli",
    variant: "wide",
  },
  hint: "Kalkulaci běžného tisku pošleme obvykle do 24 hodin v pracovním týdnu.",
  scroll: { label: "Sestavit rozpis", href: "#zadani" },
  guides: [
    { label: "Jak předat tisková data", href: "/pruvodce/jak-pripravit-data-pro-tisk" },
    { label: "Vzor rozpisu pro pobočky", href: "/pruvodce/partnersky-tisk-pro-agentury" },
    { label: "Jak si ověřit tiskárnu před první zakázkou", href: "/pruvodce/jak-poznat-dobrou-tiskarnu-reklamni-vyrobu" },
  ],
  faqTitle: "Než pošlete první zakázku",
  faq: [
    {
      q: "Jak do jedné nabídky dostanu různé výrobky a pobočky?",
      a: "V Excelu označte sloupce Výrobek, Šířka, Výška, Kusy a Pobočka. Zkopírujte je a vložte do rozpisu. Každý řádek patří jednomu rozměru pro jednu pobočku. Můžete přidat i materiál, dokončení a počet motivů. Před odesláním uvidíte, kolik metrů čtverečních připadá na každý materiál a kam který balík pošleme.",
    },
    {
      q: "Tisknete i pro samostatné grafiky?",
      a: "Ano. Stačí první konkrétní práce, třeba jedna plachta pro místní obchod. Partnerské ceny platí automaticky od druhé spolupráce. Předem se nemusíte zavázat k měsíčnímu odběru.",
    },
    {
      q: "Co potřebujete k nacenění tisku?",
      a: "Pošlete hotový rozměr, celkový počet kusů, počet motivů, způsob použití a termín předání. U více verzí přidejte počty ke každému souboru. Když zatím neznáte materiál, napište, kam tisk přijde a jak dlouho tam má vydržet.",
    },
    {
      q: "Můžu poptat cenu ještě před schválením grafiky?",
      a: "Ano. Podle rozměrů a provedení připravíme kalkulaci, hotová data doplníte později. Běžnou nabídku posíláme v pracovním týdnu obvykle do 24 hodin. Termín výroby potvrdíme zvlášť podle materiálu, dokončení a dodání finálních dat.",
    },
    {
      q: "Jak připravit PDF pro velkoformátový tisk?",
      a: "Uveďte výsledný rozměr a měřítko. Když má být plachta široká 3 metry a soubor má 300 mm, připište měřítko 1 ∶ 10. Před exportem vám podle provedení upřesníme přesahy, odstup textu od ok nebo přípravu ořezové křivky a bílé barvy.",
    },
    {
      q: "Může jít zásilka přímo klientovi?",
      a: "Ano. Pošlete nám rozpis balíků a svůj dodací list. Použijeme neutrální balení bez značky Visibly. Nabídku, schválení dat i případné změny řešíme výhradně s vámi.",
    },
    {
      q: "Zajistíte kromě tisku i montáž?",
      a: "Podle domluvy nalepíme grafiku na výlohu, zavěsíme banner nebo namontujeme cedule. K zadání přiložte fotku místa a adresu. Dopředu si řekneme, kdo nás na místě převezme a pod jakou značkou vystoupíme.",
    },
  ],
  finalTitle: "Co právě naceňujete?",
  finalText: "Pošlete nám rozměry, počty kusů a termín, který potřebujete slíbit klientovi. Tisk, dokončení a dopravu vám rozepíšeme zvlášť.",
  finalCta: "Nacenit zakázku pro klienta",
};

export const metadata = buildMetadata({
  title: page.metaTitle, description: page.metaDescription, image: page.heroMedia.poster, path: "/pro-agentury",
});

export default function AgencyPage() {
  return (
    <ServiceDetail page={page} crumbs={[{ label: "Pro agentury", href: "/pro-agentury" }]}
      quote={{ label: page.finalCta, href: agencyInquiryUrl(null) }}>
      <ProductIndex items={[
        { label: "Jak tiskneme", href: "#cesta" },
        { label: "Co vytiskneme", href: "#co-vyrobite" },
        { label: "Rozpis z Excelu", href: "#zadani" },
        { label: "Naše práce", href: "#realizace" },
        { label: "Partnerské ceny", href: "#predani" },
      ]} />

      <AgencyPrint scene={<PrintIllustration />}>
        <ProductChoices id="co-vyrobite" title="Co pro vás vytiskneme v Opavě?" items={[
          { label: "Bannery a plachty", note: "Na Agfě tiskneme z role široké až 3,2 m. Při výpočtu započítáme i rezervu na lem.",
            href: "/tisk/bannery-a-plachty", src: "/images/technologie/vzorek-oko.webp", alt: "Zpevněný roh plachty s kovovým okem" },
          { label: "Fólie a samolepky", note: "Epson vytiskne motivy na roli. Na plotru Roland je vyřízneme do tvaru nebo připravíme na archy.",
            href: "/tisk/samolepky-a-folie", src: "/images/technologie/arch-po-vyrezu.webp", alt: "Kruhové samolepky po náseku na archu" },
          { label: "Tisk na desky", note: "Na Agfě tiskneme přímo na dibond, PVC i plexisklo. Pod barvu na čiré desce umíme přidat krycí bílou.",
            href: "/technologie/uv-tisk-na-desky", src: "/images/technologie/vzorek-sendvicove-desky.webp", alt: "Detail hrany potištěné sendvičové desky" },
          { label: "Papír a tiskoviny", note: "Rozdělíme plakáty, letáky a vizitky podle poboček. Ke každé sadě můžeme přibalit i stojánky na pult.",
            href: "/tisk/tiskoviny", src: "/images/plakaty/serie.webp", alt: "Dvě barevné verze plakátu pro Opavu a Ostravu" },
        ]} extra={{ label: "Stroje, materiály a tiskové šířky", href: "/technologie" }} />
      </AgencyPrint>

      <section className={`container ${hub.handover}`} id="realizace" data-pilot-sequence="reading">
        <SectionHead title="Co už prošlo naší tiskárnou" />
        <div className="stagger-gallery">
          <WorkCard href="/realizace/hotel-andante" eyebrow="Hotel Andante · Praha" title="Jedenáct metrů na výšku"
            text="Na úzké nároží hotelu jsme vytiskli svislý banner. K plachtě jsme vyrobili držák na míru a z lešení ji zavěsili na fasádu."
            media={{ label: "Hotel Andante", src: "/images/realizace-andante-hero-optimized.jpg", variant: "square",
              alt: "Svislý banner hotelu Andante přes několik pater na nároží domu" }} />
          <WorkCard href="/realizace/witwit" eyebrow="WIT WIT" title="Ceník, který se vejde do ruky"
            text="Hosté hotelů a apartmánů si ve skládaném letáku vyberou službu prádelny. Vedle samotného tisku tu záleží i na přesném skladu, aby ceny zůstaly u správných položek."
            media={{ label: "WIT WIT", src: "/images/realizace-witwit-letaky-optimized.jpg", variant: "square",
              alt: "Skládané letáky prádelny WIT WIT s ceníkem pro ubytované hosty" }} />
        </div>
      </section>

      <section className={hub.caseStudy} data-inquiry-clearance="">
        <div className={`container ${hub.caseGrid}`} data-pilot-sequence="reading">
          <h2 className="h2" data-pilot-enter="heading">Z archu rovnou na kartičku</h2>
          <PhotoViews name="agentury-bbq" legend="Samolepky a věrnostní kartičky BBQ ART" initial="arch" views={[
            { id: "arch", label: "Arch", src: "/images/realizace-bbqart-samolepky-optimized.jpg", alt: "Aršík černých kulatých samolepek se žlutými a růžovými burgery" },
            { id: "karta", label: "Kartička", src: "/images/realizace-bbqart-vernostni-optimized.jpg", alt: "Černá věrnostní kartička s barevnými body BBQ ART" },
          ]} project={{ label: "BBQ ART · Opava", href: "/realizace/bbq-art" }} />
          <div className={hub.caseText}>
            <p data-pilot-enter>U výdejního okénka má obsluha na přidání věrnostního bodu jen chvilku. Pro opavské BBQ ART jsme proto vytiskli na fólii barevné burgery a kolem každého vyřízli kruh.</p>
            <p data-pilot-enter>Podklad zůstal vcelku. Stačí odlepit jeden bod a přenést ho na věrnostní kartičku. Při objednání samolepek pro svého klienta zvolte v zadání „Násek na archu“.</p>
            <div className={hub.actions} data-pilot-enter>
              <Link className="arrow-link" href="/realizace/bbq-art"><LinkLabel>Celá zakázka BBQ ART</LinkLabel></Link>
            </div>
          </div>
        </div>
      </section>

      <section className={`container ${hub.handover}`} id="predani" data-inquiry-clearance="" data-pilot-sequence="reading">
        <SectionHead title="Vy jednáte s klientem. My tiskneme." />
        <div className={hub.places}>
          <div data-pilot-enter>
            <h3>Partnerské ceny od druhé zakázky</h3>
            <p>Pro grafická studia a reklamní agentury z Opavy, Ostravy i okolí máme partnerský ceník. Pošlete nám příklad zakázky, kterou tisknete pravidelně. Ukážeme vám, kolik stojí samotný tisk a kolik přidá laminace či balení po sadách.</p>
            <Link href={agencyPriceUrl} className="arrow-link"><LinkLabel>Chci partnerský ceník</LinkLabel></Link>
          </div>
          <div data-pilot-enter>
            <h3>Vaše jméno na dodacím listu</h3>
            <p>Tisk si vyzvednete v Opavě, nebo ho pošleme přímo klientovi v neutrálním obalu s vaším dodacím listem. Podle vašeho rozpisu rozešleme balíky na pobočky po celém Moravskoslezském kraji i do dalších míst v Česku.</p>
            <a href={MAPS_URL} className="arrow-link"><LinkLabel>{ADDRESS_FULL}</LinkLabel></a>
          </div>
        </div>
        <nav className={s.more} aria-label="Další služby k tisku" data-pilot-enter>
          <h3>K tisku umíme přidat</h3>
          <Link href="/polepy/polepy-vyloh" className="arrow-link"><LinkLabel>Polepy výloh</LinkLabel></Link>
          <Link href="/reklama/reklamni-cedule" className="arrow-link"><LinkLabel>Cedule s montáží</LinkLabel></Link>
          <Link href="/reklama/reklamni-textil" className="arrow-link"><LinkLabel>Reklamní textil</LinkLabel></Link>
          <Link href="/tisk/potisk-predmetu" className="arrow-link"><LinkLabel>Potisk předmětů</LinkLabel></Link>
        </nav>
      </section>
    </ServiceDetail>
  );
}
