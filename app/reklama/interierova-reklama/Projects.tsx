import Link from "next/link";
import { LinkLabel } from "@/components/LinkLabel";
import { PhotoViews } from "@/components/PhotoViews";
import hub from "@/components/ServiceHub.module.css";

export function Projects({ slug }: { slug: string }) {
  return (
    <section id="realizace" className={hub.caseStudy} data-pilot-sequence="reading" data-inquiry-clearance="">
      <div className={`container ${hub.caseGrid}`}>
        <h2 className="h2" data-pilot-enter="heading">Jeden podpis na čtyřech površích</h2>
        <PhotoViews name="andante" legend="Logo pražského hotelu Andante v interiéru" initial="hala" views={[
          { id: "hala", label: "Hala", src: "/images/realizace-andante-logo-optimized.jpg", alt: "Zlatavé logo Andante se třemi hvězdami na bílé stěně nad křeslem v hotelové hale" },
          { id: "pult", label: "Recepce", src: "/images/realizace-andante-recepce-optimized.jpg", alt: "Bílý podpis uprostřed černého čela recepčního pultu" },
          { id: "dvere", label: "Dveře", src: "/images/realizace-andante-dvere-optimized.jpg", alt: "Podpis z fólie s pískovaným efektem na obou křídlech prosklených dveří" },
          { id: "kavarna", label: "Kavárna", src: "/images/realizace-andante-kavarna-optimized.jpg", alt: "Prostorové logo Andante na svislých dřevěných lamelách nad stolkem v kavárně" },
        ]} />
        <div className={hub.caseText}>
          <p data-pilot-enter>Pro pražský hotel Andante jsme upravili tahy loga tak, aby se dal podpis vyřezat i v malém formátu. Na skleněné dveře jsme zvolili fólii s pískovaným efektem. Na černém pultu recepce vynikne stejný podpis v bílé.</p>
          <p data-pilot-enter>Na hladkou stěnu v hale jsme osadili zlatavé 3D logo. V kavárně jsme změnili odstín i hloubku písmen, aby tenké tahy nezanikly mezi dřevěnými lamelami.</p>
          <div className={hub.actions} data-pilot-enter>
            <Link className="arrow-link" href={`/realizace/${slug}`}><LinkLabel>Celá zakázka pro hotel Andante</LinkLabel></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
