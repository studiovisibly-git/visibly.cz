import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ConfigLink } from "@/components/ConfigLink";
import { CircleMotion } from "@/components/CircleMotion";
import { ServiceGuides } from "@/components/ServiceGuides";
import { CircleFaq } from "@/components/CircleFaq";
import { JsonLd } from "@/components/JsonLd";
import { LinkLabel } from "@/components/LinkLabel";
import { Media } from "@/components/Media";
import { ServiceOpening } from "@/components/ServiceHub";
import styles from "@/components/ServiceHub.module.css";
import { FinalCta, SectionHead, WorkCard } from "@/components/Sections";
import { poptavkaUrl } from "@/lib/poptavka";
import { serviceSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { ADDRESS_FULL, MAPS_URL, SITE_URL } from "@/lib/site";
import { SurfaceGuide } from "./SurfaceGuide";
import { VehicleViews } from "./VehicleViews";
import local from "./polepy.module.css";

const path = "/polepy";
const title = "Polepy aut, výloh a interiérů.";
const description =
  "Auta a dodávky polepíme v Opavě. Na výlohy a interiéry přijedeme i do Ostravy. Podle fotky navrhneme rozsah polepu a spočítáme cenu.";
const pickup = "/images/realizace-ps-green-polep-optimized.jpg";
const inquiry = { label: "Poptat polep", href: poptavkaUrl("polepy") };

export const metadata = buildMetadata({
  title: "Polepy aut, dodávek a výloh v Opavě | Visibly",
  description,
  path,
  image: pickup,
});

const questions = [
  {
    q: "Co ovlivňuje cenu polepu výlohy?",
    a: "Rozhodují rozměry a počet skel, typ fólie a přístup k výloze. U fotografie přes několik tabulí počítáme i s časem na přesné navázání motivu přes rámy.",
  },
  {
    q: "Musím mít hotovou grafiku?",
    a: "Stačí logo a text, který má být na polepu. Návrh zasadíme do fotky vašeho auta nebo výlohy. Před výrobou si tak můžete zkontrolovat třeba to, jestli do telefonního čísla nezasahuje klika.",
  },
  {
    q: "Co když už je na ploše starý polep?",
    a: "Vyfoťte celou plochu a zblízka okraj staré fólie. Posoudíme, co bude potřeba před lepením odstranit a jak to ovlivní cenu a termín.",
  },
  {
    q: "Kdy má smysl laminace?",
    a: "Na autě nebo na často mytých dveřích chrání průhledná vrstva potištěnou fólii před oděrem. U krátkodobé akce ve výloze ji často můžete vynechat.",
  },
  {
    q: "Mám fotky jen v telefonu. Jak je pošlu?",
    a: "Do formuláře napište, co chcete polepit. Fotky pak přiložte k odpovědi na potvrzovací e-mail. Pokud už máte snímky v úložišti, můžete do poptávky rovnou vložit odkaz.",
  },
];

function Opening() {
  return (
    <ServiceOpening
      lines={["Polepy aut, ", "výloh ", "a interiérů."]}
      lead="Auta a dodávky polepíme v naší dílně v Opavě. Do provozoven jezdíme po celém Moravskoslezském kraji."
      inquiry={inquiry}
      scrollLabel="Vybrat polep"
      hint="Vložte odkaz na fotky nebo je pošlete e-mailem."
    >
      <Link data-pilot-enter className={`hero__example ${styles.example}`} href="/realizace/ps-green">
        <div className={styles.sticker}>
          <Media
            media={{
              label: "PS GREEN",
              variant: "circle",
              src: pickup,
              alt: "Bílý pick-up s logem na dveřích a motivem lesa přes bok vozu",
            }}
            sizes="(max-width: 720px) 84vw, (max-width: 1440px) 42vw, 600px"
            priority
          />
        </div>
        <span className={`arrow-link ${styles.caption}`}><LinkLabel>PS GREEN · Opava</LinkLabel></span>
      </Link>
    </ServiceOpening>
  );
}

function VehicleComparison() {
  return (
    <section className={styles.caseStudy} id="auta" aria-labelledby="rozsah">
      <div className={`container ${styles.caseGrid}`} data-pilot-sequence="reading">
        <h2 className="h2" data-pilot-enter="heading" id="rozsah">Na jak dlouho budete bez auta?</h2>
        <VehicleViews />

        <div className={styles.caseText}>
          <dl>
            <div data-pilot-enter>
              <dt>Logo a kontakt</dt>
              <dd>Několik hodin</dd>
              <dd>Logo a telefon vyřežeme z fólie a nalepíme na dveře nebo záď. Mezi písmeny zůstane vidět lak.</dd>
            </div>
            <div data-pilot-enter>
              <dt>Částečný polep</dt>
              <dd>Obvykle 1 den</dd>
              <dd>U PS GREEN jsme protáhli motiv lesa od předních dveří až k zadnímu kolu. Zbytek vozu zůstal bílý.</dd>
            </div>
            <div data-pilot-enter>
              <dt>Celopolep</dt>
              <dd>1–3 dny</dd>
              <dd>U WIT WIT jsme zakryli původní modrou i na prazích a sloupcích. Na celopolep dodávky si vyhraďte 2–3 dny.</dd>
            </div>
          </dl>
          <p data-pilot-enter>Pro odhad času a ceny pošlete model vozu a fotky obou boků a zádi.</p>
          <div className={styles.actions} data-inline-inquiry="" data-pilot-enter>
            <ConfigLink className="btn btn--solid" href={inquiry.href}>{inquiry.label}</ConfigLink>
            <ConfigLink className="arrow-link" href="/pruvodce/kolik-stoji-polep-auta"><LinkLabel>Orientační ceny polepů aut</LinkLabel></ConfigLink>
          </div>
        </div>
      </div>
    </section>
  );
}

function ShopWindows() {
  return (
    <section className={`container ${local.glass}`} data-pilot-sequence="reading">
      <SectionHead circleMotion title="Kolik má být přes sklo vidět?" indent={1} />
      <div className="stagger-gallery">
        <WorkCard
          circleMotion
          href="/realizace/ribenhouse"
          eyebrow="Riben House · Praha"
          title="Řezaný nápis bez pozadí"
          text="Na sklo nad vchodem jsme nalepili jen název domu a logo. Kolem písmen zůstal volný průhled do haly."
          media={{
            label: "Vstup do Riben House",
            variant: "square",
            src: "/images/realizace-ribenhouse-vstup-optimized.jpg",
            alt: "Světlá písmena na průhledném skle nad vstupem do apartmánového domu",
          }}
        />
        <WorkCard
          circleMotion
          href="/realizace/reformlab"
          eyebrow="ReformLab · Brno"
          title="Tištěná grafika přes celou výlohu"
          text="Fotografie na fólii zakrývá pohled do studia. Lidé v pasáži přitom hned vidí, co se uvnitř cvičí a kudy se jde ke vchodu."
          media={{
            label: "Výloha ReformLab",
            variant: "square",
            src: "/images/realizace-reformlab-polep-optimized.jpg",
            alt: "Tmavá výloha studia ReformLab s fotografií cvičící ženy a šipkou ke vstupu",
          }}
        />
      </div>
      <div className={local.privacy} data-pilot-enter data-inline-inquiry="">
        <p>Chcete soukromí i denní světlo? Mléčná fólie rozostří pohled dovnitř. Často stačí pruh ve výšce očí.</p>
        <div className={styles.actions}>
          <ConfigLink className="btn btn--solid" href={poptavkaUrl("polepy-vyloh")}>Poptat polep výlohy</ConfigLink>
          <ConfigLink className="arrow-link" href="/polepy/polepy-vyloh"><LinkLabel>Možnosti polepu výlohy</LinkLabel></ConfigLink>
        </div>
      </div>
    </section>
  );
}

export default function PolepyPage() {
  return (
    <CircleMotion className={styles.page}>
      <Breadcrumbs items={[{ label: "Polepy", href: path }]} />
      <Opening />
      <SurfaceGuide inquiry={inquiry} />
      <VehicleComparison />
      <ShopWindows />

      <section className={`container ${styles.handover}`} data-pilot-sequence="reading">
        <SectionHead circleMotion title="Kde se potkáme?" />
        <div className={styles.places}>
          <div data-pilot-enter>
            <h3>Vůz přivezete do Opavy</h3>
            <p>Po schválení návrhu domluvíme čas přistavení i vyzvednutí. Auto přivezte čisté a bez vosku. Firemní vozy polepíme postupně, aby mohly dál jezdit.</p>
            <a className="arrow-link" href={MAPS_URL} target="_blank" rel="noopener"><LinkLabel>{ADDRESS_FULL}</LinkLabel></a>
            <Link className="arrow-link" href="/pruvodce/jak-pripravit-auto-pred-polepem"><LinkLabel>Jak připravit auto před polepem</LinkLabel></Link>
          </div>
          <div data-pilot-enter>
            <h3>Do provozovny přijedeme</h3>
            <p>Výlohu nebo stěnu u vás zaměříme. Fólii připravíme v Opavě a vrátíme se ji nalepit. Montáž můžeme naplánovat i před otevřením nebo po zavírací době.</p>
            <Link className="arrow-link" href="/polepy-ostrava"><LinkLabel>Jak probíhá montáž v Ostravě</LinkLabel></Link>
            <Link className="arrow-link" href="/pruvodce/co-dat-na-vylohu-provozovny"><LinkLabel>Co dát na výlohu provozovny</LinkLabel></Link>
          </div>
        </div>
      </section>

      <section className={`container ${styles.questions}`} data-pilot-sequence="reading">
        <div>
          <SectionHead circleMotion title="Než nám napíšete" />
          <ServiceGuides items={[
            { label: "Jak dlouho polep auta vydrží", href: "/pruvodce/jak-dlouho-vydrzi-polep-auta" },
            { label: "Jak vybrat laminaci polepu", href: "/pruvodce/matna-nebo-leskla-laminace" },
            { label: "Jak připravit logo na řezání z fólie", href: "/pruvodce/jaky-format-loga-poslat-do-tiskarny" },
            { label: "Jak označit provozovnu", href: "/pruvodce/jak-oznacit-provozovnu" },
          ]} />
        </div>
        <CircleFaq inSequence name="polepy-otazky" items={questions} />
      </section>

      <FinalCta
        circleMotion
        title="Kolik bude stát váš polep?"
        text="K fotkám auta z boku a zezadu připište model. U výlohy stačí snímek z ulice, město a přibližné rozměry skla. Přidejte i termín, pokud už ho znáte."
        cta={inquiry}
      />

      <JsonLd data={serviceSchema({ name: title, description, url: `${SITE_URL}${path}` })} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: questions.map(({ q, a }) => ({
          "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a },
        })),
      }} />
    </CircleMotion>
  );
}
