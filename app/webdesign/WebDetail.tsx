import Link from "next/link";
import { LinkLabel } from "@/components/LinkLabel";
import { PhotoViews } from "@/components/PhotoViews";
import { ProductIndex, ServiceDetail } from "@/components/ServiceDetail";
import { SectionHead } from "@/components/Sections";
import hub from "@/components/ServiceHub.module.css";
import { poptavkaUrl } from "@/lib/poptavka";
import { ADDRESS_FULL, MAPS_URL } from "@/lib/site";
import type { LinkItem, WebDetailPage } from "@/lib/types";
import { DeviceStage } from "./DeviceStage";
import { WebExamples } from "./WebExamples";
import { SearchStudy } from "./SearchStudy";
import { WebPlanner } from "./WebPlanner";
import { BuildStudy } from "./BuildStudy";
import s from "./WebDetail.module.css";

type Technology = "astro" | "react" | "nextjs" | "github" | "vercel" | "cloudflare";

function Marks({ brands }: { brands: Technology[] }) {
  return (
    <span className={s.marks} aria-hidden="true">
      {brands.map(brand => (
        <img key={brand} src={`/logos/webdesign/${brand}.svg`} alt="" className={s[brand]} width="48" height="48" loading="lazy" />
      ))}
    </span>
  );
}

export function WebDetail({ page, crumbs }: { page: WebDetailPage; crumbs: LinkItem[] }) {
  const quote = { label: page.finalCta, href: poptavkaUrl(page.slug) };
  return (
    <ServiceDetail page={page} crumbs={crumbs} quote={quote}
      aside={<DeviceStage initial={page.webProject} />}>
      <ProductIndex items={[
        { label: "Naše weby", href: "#ukazky" },
        { label: "Rozsah", href: "#rozsah" },
        { label: "Provoz a SEO", href: "#provoz" },
        { label: "Cena a termín", href: "#otazky" },
      ]} />

      <section className={hub.caseStudy} id="ukazky" data-inquiry-clearance="">
        <div className={`container ${hub.caseGrid}`} data-pilot-sequence="reading">
          <h2 className="h2" data-pilot-enter="heading">PS GREEN poznáte už z auta.</h2>
          <PhotoViews name="ps-green-web" legend="Web a značka firmy PS GREEN z Opavy" initial="sada" views={[
            { id: "sada", label: "Celá sada", src: "/images/realizace-ps-green-optimized.jpg", alt: "Monitor s webem PS GREEN, potištěné oblečení a vizitky před firemním pick-upem" },
            { id: "auto", label: "Auto", src: "/images/realizace-ps-green-polep-optimized.jpg", alt: "Polep pick-upu PS GREEN s výrazným názvem firmy na dveřích a lesem na korbě" },
            { id: "textil", label: "Trička a vizitky", src: "/images/realizace-ps-green-textil-tiskoviny-optimized.jpg", alt: "Pracovní trička a firemní tiskoviny pro PS GREEN" },
          ]} project={{ label: "PS GREEN · Opava", href: "/realizace/ps-green" }} />
          <div className={hub.caseText}>
            <p data-pilot-enter>Na bílém pick-upu zahlédnete les a jméno firmy. Doma do telefonu napíšete PS GREEN. Podle stejného stromku v logu hned poznáte, že jste správně.</p>
            <p data-pilot-enter>Na webu opavské firmy jsme dali vedle sebe dva pohledy na stejný svah. Tahem prstu odkryjete, jak vypadala pěšina před sečením a po něm. Hned si tak představíte, co může parta udělat u vás.</p>
            <div className={hub.actions} data-pilot-enter>
              <a className="arrow-link" href="https://www.psgreen.cz/" target="_blank" rel="noopener noreferrer"><LinkLabel>Prohlédnout web PS GREEN</LinkLabel></a>
              <Link className="arrow-link" href="/realizace/ps-green"><LinkLabel>Od auta po vizitky</LinkLabel></Link>
            </div>
          </div>
        </div>
      </section>

      <BuildStudy />
      <WebExamples />
      <WebPlanner />

      <section className={`container ${hub.handover}`} id="provoz" data-pilot-sequence="reading">
        <SectionHead title="Co vás bude web stát za rok?" />
        <div className={hub.places}>
          <div data-pilot-enter>
            <h3>Jednou zaplatíte za tvorbu</h3>
            <p>V nabídce oddělíme návrh struktury, grafiku, texty a programování. Když už máte fotky i vizuální identitu, navážeme na ně. Předem uvidíte, kolik stojí spuštění webu a co je v ceně.</p>
            <Link href="/navrh-loga-a-vizualni-identity" className="arrow-link"><LinkLabel>Potřebuji i logo</LinkLabel></Link>
          </div>
          <div data-pilot-enter>
            <h3>Pravidelně za provoz</h3>
            <p>Doménu, hosting, licence a správu rozepíšeme zvlášť. Provozní náklady držíme co nejníž. Kvůli dvěma změnám otevírací doby ročně se vám třeba víc vyplatí objednat dvě drobné úpravy než platit za redakční systém.</p>
          </div>
        </div>
        <dl className={s.stack} id="technologie">
          <div data-pilot-enter>
            <dt><Marks brands={["astro"]} />Astro</dt>
            <dd>Pro rychlý web se službami a fotkami připravíme stránky předem. Prohlížeč dostane jen tolik kódu, kolik potřebuje třeba k ovládání galerie.</dd>
          </div>
          <div data-pilot-enter>
            <dt><Marks brands={["react", "nextjs"]} />React a Next.js</dt>
            <dd>Když si má zákazník spočítat cenu nebo sestavit zakázku, použijeme React. Pro rozsáhlejší web s propojenými funkcemi můžeme zvolit Next.js. Příkladem je i tenhle web Visibly.</dd>
          </div>
          <div data-pilot-enter>
            <dt><Marks brands={["github"]} />GitHub</dt>
            <dd>U kódu uchováváme historii úprav. Když měníme třeba výpočet v kalkulačce, dokážeme porovnat obě verze a v případě potřeby vrátit tu předchozí.</dd>
          </div>
          <div data-pilot-enter>
            <dt><Marks brands={["vercel", "cloudflare"]} />Vercel a Cloudflare</dt>
            <dd>Hosting vybereme podle provozu a funkcí. Pro statickou prezentaci se hodí Cloudflare Pages. Na Vercelu vám můžeme poslat odkaz na novou verzi. Ceník si tak zkontrolujete na telefonu ještě před zveřejněním.</dd>
          </div>
        </dl>
      </section>

      <section className={`container ${hub.handover} ${s.search}`} data-pilot-sequence="reading" id="seo">
        <SectionHead title="SEO a vyhledávání s AI" />
        <SearchStudy />
        <div className={s.steps}>
          <div data-pilot-enter>
            <h3>Obsahové SEO</h3>
            <p>Už při návrhu webu zjišťujeme, jak lidé vaše služby hledají a na co se ptají po telefonu. Podle toho rozdělíme obsah na stránky, napíšeme titulky i nadpisy a každou službu propojíme s ukázkami vaší práce.</p>
          </div>
          <div data-pilot-enter>
            <h3>Technické SEO</h3>
            <p>U každého webu ověříme rychlost na mobilu, velikost obrázků, odkazy, přesměrování a mapu webu. Zkontrolujeme, že vyhledávače mohou stránky projít. Údaje o firmě doplníme i ve strukturované podobě.</p>
          </div>
          <div data-pilot-enter>
            <h3>Po spuštění</h3>
            <p>V Google Search Console ověříme indexaci a dotazy, na které se web zobrazuje. Sledujeme i to, jak se mění vyhledávání s AI. Podle nových otázek zákazníků navrhneme, kde upřesnit nabídku nebo doplnit příklad.</p>
          </div>
        </div>
      </section>

      <section className={`container ${hub.handover}`} data-pilot-sequence="reading" id="predani">
        <SectionHead title="Tvorba webových stránek v Opavě a Ostravě" />
        <div className={hub.places}>
          <div data-pilot-enter>
            <h3>První schůzka v Opavě nebo online</h3>
            <p>Potkáme se u nás ve studiu nebo přes videohovor. Ukažte nám třeba poslední nabídku, kterou jste poslali zákazníkovi. Na co se pak ještě ptal? Právě tím začneme při psaní webu.</p>
            <a className="arrow-link" href={MAPS_URL}><LinkLabel>{ADDRESS_FULL}</LinkLabel></a>
          </div>
          <div data-pilot-enter>
            <h3>Pracovní náhled na vašem telefonu</h3>
            <p>Klientům z Ostravy i celého Moravskoslezského kraje pošleme odkaz na pracovní verzi. Na vlastním telefonu si zkusíte najít službu, otevřít fotky a poslat zkušební poptávku. Před spuštěním se domluvíme, kdo bude web dál spravovat.</p>
            <Link href="/moravskoslezsky-kraj" className="arrow-link"><LinkLabel>Naše služby v kraji</LinkLabel></Link>
          </div>
        </div>
      </section>
    </ServiceDetail>
  );
}
