import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CircleMotion } from "@/components/CircleMotion";
import { SolventStudy } from "@/components/technologie/SolventStudy";
import { buildMetadata } from "@/lib/seo";
import "@/app/technologie/technology.css";

const label = "Fólie na výlohu";
const path = "/tisk/konfigurator/folie";

export const metadata = buildMetadata({
  title: `${label} – konfigurátor tisku | Visibly`,
  description: "Upravte rozměry fólie, počet kusů, laminaci a způsob předání.",
  path, noindex: true,
});

export default function FilmPlannerPage() {
  return (
    <CircleMotion className="tech-pilot tech-solvent">
      <Breadcrumbs items={[{ label: "Tisk", href: "/tisk" }, { label, href: path }]} />
      <SolventStudy printTitle={label} />
    </CircleMotion>
  );
}
