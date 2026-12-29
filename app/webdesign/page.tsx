import { WebDetail } from "./WebDetail";
import { buildMetadata } from "@/lib/seo";
import { getStudioService } from "@/lib/services";

const page = getStudioService("webdesign")!;

export const metadata = buildMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  image: page.heroMedia.src,
  path: `/${page.slug}`,
});

export default function WebdesignPage() {
  return <WebDetail page={page} crumbs={[{ label: page.navLabel, href: `/${page.slug}` }]} />;
}
