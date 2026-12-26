import Link from "next/link";
import { LinkLabel } from "@/components/LinkLabel";
import { PhotoViews } from "@/components/PhotoViews";
import { PrintPair, ProductIndex, ServiceDetail } from "@/components/ServiceDetail";
import { SectionHead } from "@/components/Sections";
import hub from "@/components/ServiceHub.module.css";
import { poptavkaUrl } from "@/lib/poptavka";
import { ADDRESS_FULL, MAPS_URL } from "@/lib/site";
import type { IdentityDetailPage, LinkItem } from "@/lib/types";
import { AndanteProof } from "./AndanteProof";
import { IdentityChoice } from "./IdentityChoice";
import { LogoConstruction } from "./LogoConstruction";

export function IdentityDetail({ page, crumbs }: { page: IdentityDetailPage; crumbs: LinkItem[] }) {
  const quote = { label: page.finalCta, href: poptavkaUrl(page.slug) };
  return (
    <ServiceDetail page={page} crumbs={crumbs} quote={quote}
      aside={<LogoConstruction media={page.heroMedia} project={page.identityProject} />}>
      <ProductIndex items={[
        { label: "Rozsah", href: "#varianty" },
        { label: "Realizace", href: "#realizace" },
        { label: "Předání", href: "#predani" },
        { label: "Cena a termín", href: "#otazky" },
      ]} />

      <IdentityChoice quote={quote} />

      <PrintPair id="realizace" title="Kotouč pro řemeslníky. Monogram pro showroom." square linkPhotos items={[
        {
          title: "Řezání betonu · Opava",
          src: "/images/realizace-rezani-betonu-brand-optimized.jpg",
          alt: "Červený kotouč na vizitkách, v manuálu značky Řezání betonu a na dvou variantách cedule",
          text: "U silnice zahlédnete červený kotouč. U odbočky ho na ceduli poznáte znovu. Až na vizitce si možná všimnete malého diamantu uprostřed. Firma řeže beton diamantovou technikou.",
          link: { label: "Od vizitky k dodávce", href: `/realizace/${page.identityProject}` },
        },
        {
          title: "LineaLux · Brno",
          src: "/images/realizace-linealux-hero-optimized.jpg",
          alt: "Jemné tahy světlého monogramu LineaLux na tmavých deskách a vizitce",
          text: "Na malé vizitce jsme hlídali mezery mezi tahy monogramu. Na výloze zase mezery mezi skly. Každé písmeno jsme v návrhu usadili tak, aby ho neproťal rám.",
          link: { label: "Jak jsme rozkreslili výlohu", href: "/realizace/linealux" },
        },
      ]} />

      <section className={hub.caseStudy} id="andante" data-inquiry-clearance="">
        <div className={`container ${hub.caseGrid}`}>
          <h2 className="h2" data-pilot-enter="heading">Jak dostat podpis na sklo?</h2>
          <AndanteProof />
          <div className={hub.caseText} data-pilot-sequence="reading">
            <p data-pilot-enter>U pražského hotelu Andante jsme při redesignu loga zachovali původní rukopis. Upravili jsme tahy písma a rozestupy tří hvězd, aby se dal celý podpis vyřezat do fólie i v malé velikosti.</p>
            <p data-pilot-enter>Na skle vypadá podpis jako pískovaný. Na recepci je bílý na černém pultu. V hale vystupují jednotlivá písmena ze stěny a kreslí na ni stín.</p>
            <Link data-pilot-enter className="arrow-link" href="/realizace/hotel-andante"><LinkLabel>Redesign loga hotelu Andante</LinkLabel></Link>
          </div>
        </div>
      </section>

      <section className={hub.caseStudy} id="ps-green" data-inquiry-clearance="">
        <div className={`container ${hub.caseGrid}`}>
          <h2 className="h2" data-pilot-enter="heading">Logo už máte. Co dál?</h2>
          <PhotoViews name="ps-green" legend="Použití značky PS GREEN v Opavě" initial="auto" views={[
            { id: "auto", label: "Auto", src: "/images/realizace-ps-green-polep-optimized.jpg", alt: "Bílý pick-up PS GREEN s logem na dveřích a siluetou lesa podél korby" },
            { id: "textil", label: "Trička a vizitky", src: "/images/realizace-ps-green-textil-tiskoviny-optimized.jpg", alt: "Světlý a tmavý potisk triček PS GREEN vedle firemních vizitek" },
            { id: "sada", label: "Celá sada", src: "/images/realizace-ps-green-optimized.jpg", alt: "Oblečení, tiskoviny a náhled webu PS GREEN před polepeným autem" },
          ]} project={{ label: "PS GREEN · Opava", href: "/realizace/ps-green" }} />
          <div className={hub.caseText} data-pilot-sequence="reading">
            <p data-pilot-enter>Přijede bílé auto, vystoupí z něj člověk v zeleném tričku a podá vám vizitku. Pro opavskou firmu PS GREEN jsme sladili polep pick-upu, pracovní oblečení i tiskoviny.</p>
            <p data-pilot-enter>Na dveřích jsme nechali kolem názvu volné místo. Les začíná až za nimi. Na zeleném tričku jsme barvy obrátili, aby logo vyniklo i na hrudi.</p>
            <div className={hub.actions} data-pilot-enter>
              <Link className="arrow-link" href="/polepy/polepy-aut"><LinkLabel>Polepy aut</LinkLabel></Link>
              <Link className="arrow-link" href="/reklama/reklamni-textil"><LinkLabel>Potisk textilu</LinkLabel></Link>
              <Link className="arrow-link" href="/tisk/tiskoviny"><LinkLabel>Vizitky</LinkLabel></Link>
            </div>
          </div>
        </div>
      </section>

      <section id="predani" className={`container ${hub.handover}`}>
        <SectionHead title="Od návrhu k hotovým souborům" circleMotion />
        <div className={hub.places} data-pilot-sequence="reading">
          <div data-pilot-enter>
            <h3>Co si odsouhlasíme</h3>
            <p>V nabídce uvidíte, kolik návrhů připravíme, kolik kol úprav je v ceně a co vám předáme. Pošlete třeba fotku výlohy. Návrh vložíme přímo do ní, ať vidíte, jak se název čte z chodníku.</p>
            <p>Připomínky od celého týmu nám pošlete najednou. Zapracujeme je a upravenou verzi vám vrátíme ke schválení.</p>
            <Link className="arrow-link" href="/realizace/reformlab"><LinkLabel>ReformLab od výlohy po poukaz</LinkLabel></Link>
          </div>
          <div data-pilot-enter>
            <h3>Který soubor komu poslat</h3>
            <p>Do tiskárny patří vektorové PDF, na web SVG a do prezentace PNG s průhledným pozadím. Předáme vám dohodnuté formáty a barevné varianty podle schválené nabídky.</p>
            <p>Až za rok objednáte vizitky pro nového kolegu, v manuálu identity najdete přesný odstín, písmo i velikost volného místa kolem loga.</p>
            <Link className="arrow-link" href="/webdesign"><LinkLabel>Web ve stylu vaší značky</LinkLabel></Link>
          </div>
        </div>
      </section>

      <section className={`container ${hub.handover}`}>
        <SectionHead title="Grafické studio v Opavě" circleMotion />
        <div className={hub.places} data-pilot-sequence="reading">
          <div data-pilot-enter>
            <h3>Vezměte s sebou starou vizitku</h3>
            <p>Chcete zachovat původní barvu? Přineste do studia tiskovinu, jejíž odstín se vám líbí. Vedle ní můžeme porovnat vzorky papírů a fólií. Stejná červená vypadá na každém povrchu trochu jinak.</p>
            <a className="arrow-link" href={MAPS_URL}><LinkLabel>{ADDRESS_FULL}</LinkLabel></a>
          </div>
          <div data-pilot-enter>
            <h3>Ostrava a Moravskoslezský kraj</h3>
            <p>Otevíráte v Ostravě novou pobočku? Pošlete fotku vchodu i s okolím. Už při tvorbě loga můžeme počítat s úzkým pruhem nad dveřmi nebo s rozdělením výlohy. Na návrh navážeme výrobou a montáží po celém kraji.</p>
            <Link className="arrow-link" href="/reklama-ostrava"><LinkLabel>Výroba reklamy v Ostravě</LinkLabel></Link>
            <Link className="arrow-link" href="/moravskoslezsky-kraj"><LinkLabel>Kam v kraji jezdíme</LinkLabel></Link>
          </div>
        </div>
      </section>
    </ServiceDetail>
  );
}
