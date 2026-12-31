import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CircleMotion } from "@/components/CircleMotion";
import { BoardStudy } from "@/components/technologie/BoardStudy";
import { buildMetadata } from "@/lib/seo";
import "@/app/technologie/technology.css";

const label = "Cedule na fasádu";
const path = "/tisk/konfigurator/desky";

export const metadata = buildMetadata({
  title: `${label} – konfigurátor tisku | Visibly`,
  description: "Upravte rozměry cedulí, počet kusů, materiál, tloušťku desky a způsob předání.",
  path, noindex: true,
});

export default function BoardPlannerPage() {
  return (
    <CircleMotion className="tech-pilot tech-solvent">
      <Breadcrumbs items={[{ label: "Tisk", href: "/tisk" }, { label, href: path }]} />
      <BoardStudy printTitle={label} />
    </CircleMotion>
  );
}
