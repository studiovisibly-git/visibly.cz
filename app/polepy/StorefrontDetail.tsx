import Link from "next/link";
import type { CSSProperties } from "react";
import { ProjectCover } from "@/app/realizace/[slug]/ProjectCover";
import { ProjectGallery } from "@/app/realizace/[slug]/ProjectGallery";
import project from "@/app/realizace/[slug]/project.module.css";
import { LinkLabel } from "@/components/LinkLabel";
import { SectionHead, WorkCard } from "@/components/Sections";
import { ProductIndex, ServiceDetail } from "@/components/ServiceDetail";
import { PortfolioLink, projectByline } from "@/components/ServiceProjects";
import hub from "@/components/ServiceHub.module.css";
import { poptavkaUrl } from "@/lib/poptavka";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";
import type { LinkItem, StorefrontDetailPage } from "@/lib/types";
import { getWork, realizaceProSluzbu } from "@/lib/works";
import { StorefrontPlanner } from "./StorefrontPlanner";
import wrap from "./vehicle.module.css";

const examples: Record<string, { title: string; text: string }> = {
  "hotel-andante": {
    title: "Dvakrát stejný podpis",
    text: "Na obě křídla dveří jsme nalepili logo z fólie s pískovaným efektem. Upravili jsme i mezery mezi hvězdami, aby se dal každý detail přesně vyřezat.",
  },
  linealux: {
    title: "Rozkres výlohy po tabulích",
    text: "Pro showroom jsme připravili návrh a tisková data. Každé sklo má v plánu vlastní rozměr a díl grafiky. Když se jedna tabule vymění, víme přesně, co dotisknout.",
  },
};

function glassPhoto(slug: string) {
  return getWork(slug).sections.find(section => section.link === "rezana-grafika")?.media;
}

function StorefrontProjects({ page }: { page: StorefrontDetailPage }) {
  // Nové polepy se štítkem služby dostanou přednost před souvisejícími ukázkami.
  const works = realizaceProSluzbu(page.slug, Object.keys(examples))
    .filter(work => work.slug !== page.storefrontProject);
  const featured = getWork(page.storefrontProject);
  return (
    <section className={`container ${hub.handover}`} id="realizace" data-pilot-sequence="reading">
      <SectionHead circleMotion title="Od nápisu na dveřích po celou výlohu" />
      <div className={`stagger-gallery ${wrap.projects}`}>
        {works.map(work => {
          const example = examples[work.slug];
          const sample = example && (glassPhoto(work.slug) ?? work.sections.find(section => section.action === "primary")?.media);
          return (
            <WorkCard key={work.slug} circleMotion href={`/realizace/${work.slug}`}
              media={sample ?? work.hero} eyebrow={projectByline(work)}
              title={example?.title ?? work.previewTitle ?? work.title}
              text={example?.text ?? work.summary} />
          );
        })}
      </div>
      <div className={wrap.region} data-pilot-enter>
        <p>Do brněnského studia ReformLab se vchází z druhé strany. Na výlohu do pasáže jsme proto vedle fotky cvičení přidali šipky ke vstupu a QR kód pro rezervaci lekce.</p>
        <div className={hub.actions}>
          <Link className="arrow-link" href={`/realizace/${featured.slug}`}><LinkLabel>Polep výlohy ReformLab · {featured.placeLabel ?? featured.location}</LinkLabel></Link>
          <PortfolioLink slug={page.slug} />
        </div>
      </div>
    </section>
  );
}

function Installation() {
  return (
    <section className={`container ${hub.handover}`} id="montaz" data-pilot-sequence="reading">
      <SectionHead circleMotion title="Jak probíhá montáž u vás?" />
      <div className={hub.places}>
        <div data-pilot-enter>
          <h3>Zaměření v provozovně</h3>
          <p>V Opavě, Ostravě i po celém Moravskoslezském kraji zaměříme každé sklo zvlášť. Na fotce z chodníku ukážeme, kam vyjde nápis a co zakryje rám nebo klika. Po schválení návrhu fólie vytiskneme a vyřežeme v Opavě.</p>
          <Link className="arrow-link" href="/moravskoslezsky-kraj#regiony"><LinkLabel>Kam v kraji jezdíme</LinkLabel></Link>
        </div>
        <div data-pilot-enter>
          <h3>Čisté sklo a přesné napojení</h3>
          <p>Sklo očistíme až k těsnění a vyznačíme si společnou výšku pro všechny tabule. Při lepení vytlačíme vzduch od středu ke krajům. Nakonec zkontrolujeme hrany zblízka a návaznost motivu přes rámy z druhé strany ulice.</p>
          <Link className="arrow-link" href="/polepy-ostrava"><LinkLabel>Polepy pro Ostravu</LinkLabel></Link>
        </div>
      </div>
      <div className={wrap.region} data-pilot-enter>
        <p>Už víte, kdy otevíráte? Zavolejte nám s termínem a adresou. Naplánujeme zaměření, výrobu i montáž podle dne otevření.</p>
        <a className="arrow-link" href={PHONE_HREF} aria-label={`Zavolat na ${PHONE_DISPLAY}`}>
          <LinkLabel>{PHONE_DISPLAY}</LinkLabel>
        </a>
      </div>
    </section>
  );
}

export function StorefrontDetail({ page, crumbs }: { page: StorefrontDetailPage; crumbs: LinkItem[] }) {
  const quote = { label: page.finalCta, href: poptavkaUrl(page.slug) };
  const door = glassPhoto("hotel-andante");
  const entrance = glassPhoto("ribenhouse");
  const pictures = [page.heroMedia, door, entrance].flatMap(photo =>
    photo?.src ? [{ src: photo.src, label: photo.label, alt: photo.alt ?? photo.label }] : []);
  const gallery = (
    <div className={`${project.project} ${wrap.preview}`}>
      <ProjectGallery pictures={pictures}>
        <ProjectCover cover={page.heroMedia} detail={door} label="Galerie polepů skel"
          crop={{ "--zoom": 4, "--x": "21%", "--y": "45%" } as CSSProperties} />
      </ProjectGallery>
    </div>
  );
  return (
    <ServiceDetail page={page} crumbs={crumbs} quote={quote} aside={gallery}>
      <ProductIndex items={[
        { label: "Fólie", href: "#varianty" },
        { label: "Cena", href: "#cena" },
        { label: "Realizace", href: "#realizace" },
        { label: "Montáž", href: "#montaz" },
      ]} />
      <StorefrontPlanner quote={quote} />
      <StorefrontProjects page={page} />
      <Installation />
    </ServiceDetail>
  );
}
