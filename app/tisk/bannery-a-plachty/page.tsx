import { ServicePageTemplate } from "@/components/ServicePageTemplate";
import { buildMetadata } from "@/lib/seo";
import { tiskServices } from "@/lib/services-tisk";

const page = tiskServices.find(service => service.slug === "bannery-a-plachty")!;

export const metadata = buildMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: `/tisk/${page.slug}`,
  image: page.heroMedia.src,
});

export default function BannerPage() {
  return <ServicePageTemplate page={page} />;
}
