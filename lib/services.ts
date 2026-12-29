import { polepyServices } from "./services-polepy";
import { reklamaServices } from "./services-reklama";
import { studioServices } from "./services-studio";
import { tiskServices } from "./services-tisk";
import type { ServicePage, StudioPage } from "./types";

export { polepyServices, reklamaServices, studioServices, tiskServices };

export const allServices: (ServicePage | StudioPage)[] = [
  ...tiskServices,
  ...polepyServices,
  ...reklamaServices,
  ...studioServices,
];

export function getService(hub: "tisk" | "polepy" | "reklama", slug: string): ServicePage | undefined {
  return allServices.find((s): s is ServicePage => s.hub === hub && s.slug === slug);
}

export function getStudioService<S extends string>(slug: S) {
  return studioServices.find((s): s is Extract<StudioPage, { slug: S }> => s.slug === slug);
}
