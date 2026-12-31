import type { CSSProperties } from "react";
import Link from "next/link";
import { ProjectCover } from "@/app/realizace/[slug]/ProjectCover";
import { ProjectGallery } from "@/app/realizace/[slug]/ProjectGallery";
import project from "@/app/realizace/[slug]/project.module.css";
import { LinkLabel } from "@/components/LinkLabel";
import { SectionHead, WorkCard } from "@/components/Sections";
import { ProductIndex, ServiceDetail } from "@/components/ServiceDetail";
import { PortfolioLink, projectByline } from "@/components/ServiceProjects";
import hub from "@/components/ServiceHub.module.css";
import { poptavkaUrl } from "@/lib/poptavka";
import { ADDRESS_FULL, MAPS_URL } from "@/lib/site";
import type { LinkItem, VehicleDetailPage } from "@/lib/types";
import { wrapOptions } from "@/lib/vehicle-wrap";
import { getWork, realizaceProSluzbu } from "@/lib/works";
import { VehicleSelector } from "./VehicleSelector";
import styles from "./vehicle.module.css";

function VehicleGallery({ page }: { page: VehicleDetailPage }) {
  const work = getWork(page.vehicleProject);
  const van = page.slug === "polepy-dodavek";
  const related = van
    ? work.sections.filter(s => s.compare).flatMap(s => [s.media, s.second])
    : [work.hero];
  const pictures = [page.heroMedia, ...related].flatMap(p =>
    p?.src ? [{ src: p.src, label: p.label, alt: p.alt ?? p.label }] : []);
  const crop = van ? undefined : { "--zoom": 3.4, "--x": "50%", "--y": "9%" } as CSSProperties;
  const detail = van ? pictures[1] : {
    ...pictures[1],
    label: "Logo a kontakt na dveřích PS GREEN",
    alt: "Černé logo a žluté pole s kontaktem na bílém boku pick-upu",
  };
  return (
    <div className={`${project.project} ${styles.preview}`}>
      <ProjectGallery key={work.slug} pictures={pictures}>
        <ProjectCover cover={page.heroMedia} detail={detail} crop={crop}
          label={`${work.client} · ${van ? "Před a po" : work.location}`} />
      </ProjectGallery>
    </div>
  );
}

function Comparison({ page, quote }: { page: VehicleDetailPage; quote: LinkItem }) {
  const van = page.slug === "polepy-dodavek";
  return (
    <section className={`container ${hub.handover}`} id="varianty" data-pilot-sequence="reading">
      <SectionHead circleMotion title={van ? "Kolik stojí polep dodávky?" : "Kolik stojí polep auta?"}
        text={`Porovnejte tři návrhy polepu na voze ${van ? "Ford Transit" : "Škoda Octavia Combi"}. Ceny jsou orientační, bez DPH a zahrnují nalepení na jeden vůz.`} />
      <VehicleSelector key={page.slug} slug={page.slug} options={wrapOptions(van)} quote={quote} />
      <div className={styles.explanation} data-pilot-enter>
        <p>{van
          ? "U dodávky záleží na délce a výšce vozu, počtu oken i členitosti dveří. U flotily spočítáme každý typ zvlášť."
          : "Cenu mění typ fólie i tvar karoserie. Přes zrcátka a prolisy lepíme déle než na rovné dveře."} Návrh grafiky a odstranění starého polepu naceníme podle rozsahu.</p>
        <Link className="arrow-link" href="/pruvodce/kolik-stoji-polep-auta"><LinkLabel>Kalkulačka ceny polepu</LinkLabel></Link>
      </div>
    </section>
  );
}

const examples: Record<string, { title: string; text: string }> = {
  "ps-green": {
    title: "Logo na dveřích, les na korbě",
    text: "Na předních dveřích jsme nechali logo a obor. Telefon a web dostaly vlastní žlutou plochu. Stromy se zvedají až za nápisem a pokračují přes zadní kolo na korbu.",
  },
  "bbq-art": {
    title: "Logo na zrcadlovém přívěsu",
    text: "V plechu bistra BBQ ART se střídají odrazy stromů a oblohy. Černé logo jsme na stříbrné fólii obtáhli tenkou bílou linkou, aby zůstalo čitelné i ve stínu.",
  },
  witwit: {
    title: "Z modré do matné černé",
    text: "Pro pražskou prádelnu jsme v Opavě polepili i sloupky a prahy dodávky. Bílé logo jsme vyřezali zvlášť a nalepili na boky a zadní sklo.",
  },
  "rezani-betonu": {
    title: "Návrh grafiky na bílou dodávku",
    text: "Červený kotouč a název firmy jsme v návrhu posadili na největší volnou plochu. Telefon a web se vešly mezi kliku a ochrannou lištu.",
  },
};

function VehicleWork({ page }: { page: VehicleDetailPage }) {
  const van = page.slug === "polepy-dodavek";
  // Řezání betonu dokládá návrh, proto ho nezařazujeme mezi zakázky se štítkem montáže.
  const works = realizaceProSluzbu(page.slug, van ? ["rezani-betonu"] : [])
    .sort((a, b) => Number(b.slug === page.vehicleProject) - Number(a.slug === page.vehicleProject));
  return (
    <section className={`container ${hub.handover}`} id="realizace" data-pilot-sequence="reading">
      <SectionHead circleMotion title={van ? "Jak využít bok dodávky?" : "Jak vynikne logo na různých površích?"} />
      <div className={`stagger-gallery ${styles.projects}`}>
        {works.map(work => {
          const example = examples[work.slug];
          // Původní popisky popisují konkrétní záběr (u PS GREEN i jeho výřez).
          const sample = example ? getWork(work.slug) : work;
          const chapter = example && sample.sections.find(section => section.link === page.slug);
          return (
            <WorkCard key={work.slug} circleMotion href={`/realizace/${work.slug}`}
              media={work.slug === "ps-green"
                ? { ...sample.hero, alt: "Logo PS GREEN na předních dveřích a kontakt ve žlutém poli na zadních dveřích pick-upu" }
                : chapter?.media ?? sample.hero}
              eyebrow={projectByline(work)}
              title={example?.title ?? work.previewTitle ?? work.title}
              text={example?.text ?? work.summary} />
          );
        })}
      </div>
      <div className={styles.region} data-pilot-enter><PortfolioLink slug={page.slug} /></div>
    </section>
  );
}

function Handover({ van }: { van: boolean }) {
  return (
    <section className={`container ${hub.handover}`} id="predani" data-pilot-sequence="reading">
      <SectionHead circleMotion title={van ? "Jak naplánovat odstávku?" : "Kdy přijet do dílny v Opavě?"} />
      <div className={hub.places}>
        <div data-pilot-enter>
          <h3>{van ? "Jeden vůz" : "Nejdřív návrh na dálku"}</h3>
          <p>{van
            ? "U částečného polepu si obvykle rezervujte jeden den. Po schválení návrhu domluvíme čas přistavení i vyzvednutí. Přivezte suchý vůz bez vosku a nechte volný přístup k bočním i zadním dveřím."
            : "Jezdíte z Ostravy nebo odjinud z Moravskoslezského kraje? Cenu a návrh vyřešíme podle fotek. Po schválení grafiky si domluvíme, kdy auto přivezete a kdy si ho vyzvednete."}</p>
          <a className="arrow-link" href={MAPS_URL} target="_blank" rel="noopener"><LinkLabel>{ADDRESS_FULL}</LinkLabel></a>
        </div>
        <div data-pilot-enter>
          <h3>{van ? "Předání celé flotily" : "Den před polepem"}</h3>
          <p>{van
            ? "Ke každému modelu pošlete fotky, počet vozů a rozpis volných dní. Pro každou karoserii připravíme vlastní šablonu. Při vyzvednutí hotového vozu můžete v dílně nechat další."
            : "Umyjte auto bez vosku a nechte vyschnout i spáry kolem dveří. Sundejte magnety a nosiče, které by překážely. Při převzetí si s vámi projdeme, kdy a jak polep poprvé umýt."}</p>
          <Link className="arrow-link" href={van ? "/polepy/polepy-aut" : "/polepy/polepy-dodavek"}>
            <LinkLabel>{van ? "Polepy osobních aut" : "Polepy dodávek a flotil"}</LinkLabel>
          </Link>
        </div>
      </div>
      <div className={styles.region} data-pilot-enter>
        <p>{van
          ? "Pro firmy z Ostravy i celého Moravskoslezského kraje připravíme nabídku a rozpis předání na dálku. Do Opavy pojedete až s první dodávkou na polep."
          : "Chcete stejnou grafiku i na výlohu? Zatímco auto polepíme v Opavě, sklo zaměříme a polepíme přímo u vás."}</p>
        <Link className="arrow-link" href="/polepy-ostrava"><LinkLabel>Polepy pro Ostravu</LinkLabel></Link>
      </div>
    </section>
  );
}

export function VehicleDetail({ page, crumbs }: { page: VehicleDetailPage; crumbs: LinkItem[] }) {
  const quote = { label: page.finalCta, href: poptavkaUrl(page.slug) };
  return (
    <ServiceDetail page={page} crumbs={crumbs} quote={quote} aside={<VehicleGallery page={page} />}>
      <ProductIndex items={[
        { label: "Cena a čas", href: "#varianty" },
        { label: "Realizace", href: "#realizace" },
        { label: "Předání", href: "#predani" },
        { label: "Otázky", href: "#otazky" },
      ]} />
      <Comparison page={page} quote={quote} />
      <VehicleWork page={page} />
      <Handover van={page.slug === "polepy-dodavek"} />
    </ServiceDetail>
  );
}
