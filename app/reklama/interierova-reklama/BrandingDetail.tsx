import { ProductIndex, ServiceDetail, PrintPair } from "@/components/ServiceDetail";
import { Directory, SectionHead } from "@/components/Sections";
import hub from "@/components/ServiceHub.module.css";
import { brandingInquiryUrl } from "@/lib/branding-order";
import type { BrandingDetailPage, LinkItem } from "@/lib/types";
import { Projects } from "./Projects";
import { BrandingPlan, BrandingProvider } from "./BrandingPlan";
import { Reception } from "./Reception";

export function BrandingDetail({ page, crumbs }: { page: BrandingDetailPage; crumbs: LinkItem[] }) {
  const quote = { label: page.finalCta, href: brandingInquiryUrl(null) };
  return (
    <BrandingProvider>
      <ServiceDetail page={page} crumbs={crumbs} quote={quote} wide={<Reception image={page.heroMedia.src} />}>
        <ProductIndex items={[
          { label: "Zadání", href: "#zadani" },
          { label: "Realizace", href: "#realizace" },
          { label: "Montáž", href: "#montaz" },
          { label: "Možnosti", href: "#varianty" },
        ]} />

        <BrandingPlan />
        <Projects slug={page.brandingProject} />

        <PrintPair id="montaz" title="Od první fotky po montáž" linkPhotos items={[
          {
            src: "/images/realizace-linealux-polep-optimized.jpg",
            alt: "Výrobní plán proskleného vstupu a výlohy showroomu LineaLux v Brně",
            title: "Kde se motiv rozdělí?",
            text: "Pošlete nám fotku celé stěny i s rámy a rozměr jedné tabule. U showroomu LineaLux jsme každé sklo zakreslili zvlášť, aby rám neprošel písmenem.",
            link: { label: "Rozkres pro LineaLux", href: "/realizace/linealux" },
          },
          {
            src: "/images/realizace-ribenhouse-montaz-optimized.jpg",
            alt: "Osazování zelených písmen na stěnu vstupní haly Riben House v Praze",
            title: "Kam přijde první písmeno?",
            text: "Výšku nápisu zkontrolujeme od vchodu. V hale Riben House jsme si pod monogramem vyznačili vodicí linku a podle ní osadili dvě řady písmen.",
            link: { label: "Montáž v Riben House", href: "/realizace/ribenhouse" },
          },
        ]} />

        <section id="varianty" className={`container ${hub.handover}`}>
          <SectionHead title="Co v interiéru potřebujete?" />
          <Directory items={[
            { title: "Logo za recepci", text: "Vyzkoušejte si vlastní nápis na dřevě, stěně nebo lamelách. Z boku uvidíte hloubku písmen.", href: "/reklama/3d-loga", cta: "3D loga a písmena" },
            { title: "Soukromí v kanceláři", text: "Porovnejte, co je přes příčku vidět z chodby. Pruh fólie může krýt stůl a nahoře nechat čiré sklo.", href: "/polepy/interierove-polepy", cta: "Polepy skel a stěn" },
            { title: "Cestu k zasedačce", text: "Projděte si cestu návštěvníka. Na tabuli u vstupu naváže směrovka u výtahu a číslo na dveřích.", href: "/reklama/orientacni-systemy", cta: "Orientační systémy" },
            { title: "Novinku v prodejně", text: "U vchodu na ni upozorní stojka. U regálu ji zákazník pozná podle stejného motivu na menší cedulce.", href: "/tisk/pos-materialy", cta: "POS materiály" },
          ]} />
        </section>
      </ServiceDetail>
    </BrandingProvider>
  );
}
