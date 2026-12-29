import Link from "next/link";
import { SectionHead, WorkCard } from "./Sections";
import { InquiryButton } from "./FinalCta";
import { LinkLabel } from "./LinkLabel";
import { ObjectPicker } from "./ObjectPicker";
import { PhotoViews } from "./PhotoViews";
import { PrintPair, ProductChoices, ProductIndex } from "./ServiceDetail";
import { SizeStudy } from "./SizeStudy";
import { agencyPriceUrl } from "@/lib/agency-order";
import hub from "./ServiceHub.module.css";
import type { LinkItem } from "@/lib/types";
import styles from "./PrintDetailSections.module.css";

const products = [
  { label: "Plachty", note: "Na plot nebo fasádu", href: "/tisk/bannery-a-plachty",
    src: "/images/realizace-andante-hero-optimized.jpg", alt: "Svislý banner na fasádě hotelu" },
  { label: "Fólie", note: "Na sklo výlohy i na auto", href: "/tisk/samolepky-a-folie",
    src: "/images/realizace-reformlab-polep-optimized.jpg", alt: "Tištěná fotografie na výloze studia ReformLab" },
  { label: "Plakáty", note: "Do rámu i na výlep", href: "/tisk/plakaty",
    src: "/images/plakaty/ram.webp", alt: "Zarámovaný jazzový plakát s kontrabasistou" },
  { label: "Cedule", note: "Na zeď nebo ke vchodu", href: "/reklama/reklamni-cedule",
    src: "/images/realizace-ribenhouse-cedulky-optimized.jpg", alt: "Čísla apartmánů vytištěná přímo na dibondu" },
];

export function LargeFormatSections({ quote }: { quote: LinkItem }) {
  return (
    <>
      <ProductChoices title="Co chcete vytisknout?" items={products}
        extra={{ label: "Tisk pro billboardy a citylighty", href: "/tisk/billboardy-a-citylighty" }} />

      <SizeStudy />

      <section className={`container ${hub.handover}`} id="realizace" data-pilot-sequence="reading">
        <SectionHead circleMotion title="Zblízka i přes ulici" />
        <div className="stagger-gallery">
          <WorkCard circleMotion href="/realizace/rezani-betonu" eyebrow="Řezání betonu · Opava"
            title="Cedule u vchodu"
            text="Na betonové stěně vynikne černá deska s bílým písmem. Stejnou značku jsme pro opavskou firmu přenesli i na banner u silnice."
            media={{ label: "Řezání betonu", src: "/images/realizace-rezani-betonu-hero-optimized.jpg",
              variant: "square", alt: "Černá cedule Řezání betonu na distančních úchytech na betonové zdi" }} />
          <WorkCard circleMotion href="/realizace/hotel-andante" eyebrow="Hotel Andante · Praha"
            title="Jedenáct metrů na nároží"
            text="Na úzký roh domu jsme navrhli svislý banner. Vyrobili jsme i držák na míru a plachtu zavěsili za provozu hotelu."
            media={{ label: "Hotel Andante", src: "/images/realizace-andante-hero-optimized.jpg",
              variant: "square", alt: "Hnědá reklamní plachta Hotelu Andante přes několik pater domu v Praze" }} />
        </div>
      </section>

      <section className={`container ${hub.handover}`} id="cena" data-pilot-sequence="reading">
        <SectionHead circleMotion title="Kolik stojí velkoplošný tisk?" />
        <div className={hub.places}>
          <div data-pilot-enter>
            <h3>Od plochy k hotovému kusu</h3>
            <p>U plachty 4 × 2 m na plot počítáme 8 m² tisku, 12 metrů zpevněného lemu a kovová oka. U stejného motivu na výloze naceníme fólii, ořez a nalepení. U cedule si můžete vybrat <Link href="/pruvodce/uv-tisk-na-desku-nebo-polep">přímý tisk na desku nebo polep fólií</Link>.</p>
            <Link className="arrow-link" href="/tisk/bannery-a-plachty#uchyceni"><LinkLabel>Jak vybrat uchycení plachty</LinkLabel></Link>
            <Link className="arrow-link" href="/pruvodce/co-dat-na-vylohu-provozovny"><LinkLabel>Co dát na výlohu a co na dveře</LinkLabel></Link>
          </div>
          <div data-pilot-enter>
            <h3>Vyzvednutí, doprava a montáž</h3>
            <p>Tisk si vyzvednete v Opavě na Komárovské 2662/2. Dovezeme ho i do Ostravy a dalších měst v Moravskoslezském kraji. Cenu montáže ovlivní i výběr <Link href="/pruvodce/jaky-material-na-reklamni-ceduli">materiálu desky</Link>. Grafiku, dopravu a montáž naceníme zvlášť.</p>
            <Link className="arrow-link" href="/tiskarna-ostrava"><LinkLabel>Jak dodáváme tisk do Ostravy</LinkLabel></Link>
          </div>
        </div>
        <div className={styles.request} data-pilot-enter>
          <InquiryButton {...quote} />
        </div>
        <aside className={`${hub.advice} ${styles.partner}`} id="agentury" aria-labelledby="partner-title" data-pilot-sequence="reading">
          <div data-pilot-enter>
            <h3 id="partner-title">Tisk pro agentury a grafická studia</h3>
            <p>Pošlete nám tisková data. Hotovou zakázku můžeme doručit přímo vašemu klientovi v neutrálním balení s vaším dodacím listem. Pro více adres přiložte <Link href="/pruvodce/partnersky-tisk-pro-agentury">rozpis kusů pro jednotlivé pobočky</Link>.</p>
          </div>
          <div className={hub.actions} data-pilot-enter>
            <Link className="btn" href={agencyPriceUrl}>Chci partnerský ceník</Link>
            <Link className="arrow-link" href="/pro-agentury"><LinkLabel>Jak spolupráce funguje</LinkLabel></Link>
          </div>
        </aside>
      </section>
    </>
  );
}

export function ObjectPrintSections({ quote }: { quote: LinkItem }) {
  return (
    <>
      <ProductIndex items={[
        { label: "Předměty", href: "#varianty" },
        { label: "Tisk a lak", href: "#povrchy" },
        { label: "Sady", href: "#sady" },
        { label: "Cena", href: "#cena" },
      ]} />

      <ProductChoices title="Co všechno potiskneme?" text="Vyberte jeden nebo více předmětů. Přidáme je do poptávky.">
        <ObjectPicker quote={quote} />
      </ProductChoices>

      <section id="povrchy" className={hub.caseStudy} aria-labelledby="primy-tisk">
        <div className={`container ${hub.caseGrid}`} data-pilot-sequence="reading">
          <h2 className="h2" id="primy-tisk" data-pilot-enter="heading">Jedno logo, tři způsoby tisku.</h2>
          <PhotoViews
            name="potisk"
            legend="Porovnat provedení tří pruhů na modrém víku"
            initial="lak"
            views={[
              { id: "lak", label: "Čirý lak", src: "/images/potisk-predmetu-lak.webp",
                alt: "Na matném modrém víku se v bočním světle lesknou tři pruhy čirého laku" },
              { id: "bila", label: "Krycí bílá", src: "/images/potisk-predmetu-bila.webp",
                alt: "Stejné tři pruhy vytištěné sytou bílou na tmavém víku" },
              { id: "barva", label: "Plná barva", src: "/images/potisk-predmetu-barva.webp",
                alt: "Oranžová barva ve třech pruzích na modrém víku přechází do červené" },
            ]}
          />
          <div className={hub.caseText}>
            <p data-pilot-enter>Pod obrázkem si porovnejte tři provedení stejného motivu. Na tiskárně Mutoh XpertJet 461UF umíme vrstvy také kombinovat.</p>
            <dl>
              <div data-pilot-enter>
                <dt>Parciální UV lak</dt>
                <dd>Na matném víku se lesknou jen tři pruhy. Čirým lakem můžeme na diáři zvýraznit iniciály nebo z více vrstev vytvořit jemný reliéf, který ucítíte pod prsty.</dd>
              </div>
              <div data-pilot-enter>
                <dt>Bílá na tmavém i čirém podkladu</dt>
                <dd>Na černém pouzdře vynikne bílý nápis. Na skle nebo plexiskle vytiskneme bílou vrstvu jen pod barevnou část loga. Okolí zůstane průhledné.</dd>
              </div>
              <div data-pilot-enter>
                <dt>Barvy, přechody a fotografie</dt>
                <dd>Na krabičce přechází oranžová do červené. Stejně vytiskneme ilustraci na kryt telefonu nebo fotku na dřevěnou pohlednici. Na fotce můžeme lakem zvýraznit třeba hladinu jezera.</dd>
              </div>
            </dl>
            <div className={hub.actions} data-pilot-enter>
              <Link className="arrow-link" href="/technologie/uv-tisk-na-predmety"><LinkLabel>Jak funguje UV tisk na předměty</LinkLabel></Link>
            </div>
          </div>
        </div>
      </section>

      <PrintPair id="sady" title="Jeden penzion, každý pokoj jiný." items={[
        {
          title: "Od dveří ke klíčům",
          src: "/images/potisk-predmetu-pokoj.webp",
          alt: "Motiv stromů a číslo 12 na zelené cedulce ke dveřím a na průhledné klíčence",
          text: "Číslo 12 na kovové cedulce zopakujeme na přívěsku z plexiskla. Pro další pokoje stačí dodat seznam čísel.",
          link: { label: "Značení celého penzionu", href: "/reklama/orientacni-systemy" },
        },
        {
          title: "Pro každého hosta jiná krabička",
          src: "/images/potisk-predmetu-krabicky.webp",
          alt: "Dřevěné krabičky se stejným motivem stromů a různými jmény Eva a Jan",
          text: "Na víko dárku přidáme ke stejnému motivu jméno hosta. Při potisku na dřevo necháme mezi písmeny vyniknout kresbu víka.",
          link: { label: "Vybrat firemní dárky", href: "/reklama/reklamni-predmety" },
        },
      ]} />

      <section id="cena" className={`container ${hub.handover}`} data-pilot-sequence="reading">
        <SectionHead circleMotion title="Kolik stojí potisk reklamních předmětů?" />
        <div className={hub.places}>
          <div data-pilot-enter>
            <h3>Potisk vlastních předmětů</h3>
            <p>Potisk propisek a metrů naceníme zvlášť, i když na nich bude stejné logo. Každý tvar vyžaduje jiné upevnění. Cenu ovlivní počet kusů, velikost motivu, počet potištěných stran i vrstvy bílé a laku.</p>
            <Link className="arrow-link" href="/technologie/uv-tisk-na-predmety#parametry"><LinkLabel>Rozměry a možnosti tiskárny</LinkLabel></Link>
          </div>
          <div data-pilot-enter>
            <h3>Vzorek a opakované série</h3>
            <p>První kus si můžete prohlédnout i osahat. U výrobních štítků s QR kódy na něm ověříme i čitelnost. K další sérii pošlete nová čísla a odkazy. Polohu a barvu porovnáme se schváleným vzorkem.</p>
            <Link className="arrow-link" href="/pro-agentury"><LinkLabel>Partnerský tisk pro agentury</LinkLabel></Link>
          </div>
        </div>
        <aside className={`${hub.advice} ${styles.partner}`} data-pilot-sequence="reading">
          <div data-pilot-enter>
            <h3>Takto může vypadat vaše poptávka</h3>
            <p>„Máme 80 svinovacích metrů a 200 propisek. Na obojí chceme barevné logo, na metr navíc telefon na servis. V pátek máme den otevřených dveří. Stihneme předem jeden kus na zkoušku?“</p>
          </div>
          <div className={hub.actions} data-inline-inquiry="" data-pilot-enter>
            <InquiryButton {...quote} />
          </div>
        </aside>
      </section>
    </>
  );
}
