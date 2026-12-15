import { PhotoViews } from "@/components/PhotoViews";

const views = [
  { id: "pred", label: "Před polepem", src: "/images/realizace-witwit-pred-optimized.jpg", alt: "Modrá dodávka s výstražnými pruhy a původním značením" },
  { id: "po", label: "Po polepu", src: "/images/realizace-witwit-hero-optimized.jpg", alt: "Stejná dodávka v matné černé fólii s bílým logem WIT WIT na boku" },
  { id: "logo", label: "Zezadu", src: "/images/realizace-witwit-logo-optimized.jpg", alt: "Bílé logo z řezané fólie na zádi a boku černé dodávky" },
];

export function VehicleViews() {
  return (
    <PhotoViews
      name="vuz"
      legend="Proměna rozvozové dodávky WIT WIT"
      views={views}
      initial="po"
      project={{ label: "Projekt WIT WIT", href: "/realizace/witwit" }}
    />
  );
}
