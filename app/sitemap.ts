import type { MetadataRoute } from "next";
import { allGuides } from "@/lib/guides";
import { allServices } from "@/lib/services";
import { SITE_URL } from "@/lib/site";
import { technologie } from "@/lib/technologie";
import { works } from "@/lib/works";
import { works2026 } from "@/lib/works-2026";

// Datum poslední obsahové úpravy podle historie vydání. Při větší změně
// stránky ho upravíme se změnou obsahu. Neznámé datum v XML vynecháme.
const contentChanges: Record<string, string> = {
  "": "2026-12-29",
  "/tisk": "2026-12-30",
  "/tisk/velkoformatovy-tisk": "2026-12-30",
  "/tisk/letaky": "2026-12-29",
  "/tisk/samolepky-a-folie": "2026-12-30",
  "/tisk/plakaty": "2026-12-29",
  "/tisk/tiskoviny": "2026-12-29",
  "/pruvodce": "2026-12-31",
  "/nastroje": "2026-12-31",
  "/polepy": "2026-12-29",
  "/reklama": "2026-12-29",
  "/tiskarna-ostrava": "2026-12-29",
  "/polepy-ostrava": "2026-12-29",
  "/reklama-ostrava": "2026-12-29",
  "/reklamni-plochy-opava": "2026-12-29",
  "/navrh-loga-a-vizualni-identity": "2026-12-29",
  "/moravskoslezsky-kraj": "2026-12-30",
  "/pruvodce/kolik-stoji-polep-auta": "2026-12-27",
  "/polepy/polepy-aut": "2026-12-29",
  "/polepy/polepy-dodavek": "2026-12-29",
  "/polepy/polepy-vyloh": "2026-12-29",
  "/tisk/potisk-predmetu": "2026-12-29",
  "/tisk/pos-materialy": "2026-12-29",
  "/tisk/billboardy-a-citylighty": "2026-12-29",
  "/tisk/tapety": "2026-12-29",
  "/tisk/roll-upy": "2026-12-29",
  "/tisk/bannery-a-plachty": "2026-12-30",
  "/technologie": "2026-12-29",
  "/technologie/uv-tisk-na-predmety": "2026-12-29",
  "/technologie/rezaci-ploter": "2026-12-30",
  "/technologie/uv-tisk-na-desky": "2026-12-30",
  "/technologie/rolovy-uv-tisk": "2026-12-30",
  "/technologie/solventni-tisk": "2026-12-30",
  "/reklama/3d-loga": "2026-12-29",
  "/reklama/reklamni-cedule": "2026-12-29",
  "/reklama/reklamni-predmety": "2026-12-29",
  "/pruvodce/jak-oznacit-provozovnu": "2026-12-28",
  "/reklama/svetelna-reklama": "2026-12-29",
  "/kontakt": "2026-12-29",
  "/o-nas": "2026-12-29",
  "/pro-agentury": "2026-12-30",
  "/realizace": "2026-12-31",
  ...Object.fromEntries(works2026.map((work) => [`/realizace/${work.slug}`, "2026-12-31"])),
  "/realizace/ps-green": "2026-12-28",
  "/webdesign": "2026-12-29",
  "/tisk/tisk-fotoobrazu": "2026-12-29",
  "/polepy/interierove-polepy": "2026-12-29",
  "/polepy/rezana-grafika": "2026-12-30",
  "/reklama/venkovni-reklama": "2026-12-29",
  "/reklama/interierova-reklama": "2026-12-29",
  "/reklama/orientacni-systemy": "2026-12-29",
  "/reklama/reklamni-textil": "2026-12-29",
  ...Object.fromEntries(
    allGuides.filter((g) => g.modified).map((g) => [`/pruvodce/${g.slug}`, g.modified]),
  ),
  "/reklama/reklamni-textil/katalog-malfini": "2026-12-29",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "",
    "/tisk",
    "/polepy",
    "/reklama",
    "/reklama/reklamni-textil/katalog-malfini",
    "/realizace",
    "/technologie",
    "/o-nas",
    "/kontakt",
    "/pruvodce",
    "/nastroje",
    "/pro-agentury",
    "/reklamni-plochy-opava",
    "/tiskarna-ostrava",
    "/polepy-ostrava",
    "/reklama-ostrava",
    "/moravskoslezsky-kraj",
    "/cookies",
    "/mapa-webu",
  ];

  const servicePaths = allServices.map((s) => (s.hub ? `/${s.hub}/${s.slug}` : `/${s.slug}`));
  const techPaths = technologie.map((t) => `/technologie/${t.slug}`);
  const workPaths = works.map((w) => `/realizace/${w.slug}`);
  const guidePaths = allGuides.map((g) => `/pruvodce/${g.slug}`);

  return [...staticPaths, ...techPaths, ...servicePaths, ...workPaths, ...guidePaths].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: contentChanges[path],
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path.split("/").length <= 2 ? 0.8 : 0.6,
  }));
}
