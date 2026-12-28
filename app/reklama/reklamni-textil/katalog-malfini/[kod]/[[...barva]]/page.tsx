import Link from "next/link";
import { notFound } from "next/navigation";
import { CircleMotion } from "@/components/CircleMotion";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ProductView } from "@/components/ProductView";
import {
  CATALOG_PATH,
  PRIMARY_VIEW,
  productImage,
  productPath,
} from "@/lib/malfini";
import { getProductPage, type ProductPage } from "@/lib/malfini-product";
import { buildMetadata } from "@/lib/seo";

/**
 * Produkt z katalogu na vlastní adrese — `…/katalog-malfini/129/13`.
 *
 * Existuje kvůli sdílení: z mřížky se produkt otevírá v modálu (zachycená
 * trasa vedle), ale adresa je pořád tahle, takže jde zkopírovat a poslat.
 * Kdo ji otevře napřímo nebo obnoví stránku, dostane rovnou tuhle stránku.
 *
 * Barva je součástí adresy, aby sdílený odkaz otevřel vybranou variantu.
 */
export const revalidate = 43200;

type Params = { kod: string; barva?: string[] };

/** Adresa je platná jen ve tvaru kód nebo kód/barva — nic delšího. */
async function load(params: Promise<Params>): Promise<ProductPage | null> {
  const { kod, barva } = await params;
  if (barva && barva.length > 1) return null;
  return getProductPage(kod, barva?.[0]);
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const data = await load(params);
  if (!data) return {};

  const { product, color, colors } = data;
  const colorName = colors[color]?.name ?? "";
  const nazev = `${product.subName} ${product.name}`.trim();

  return buildMetadata({
    title: `${nazev}${colorName ? ` — ${colorName}` : ""} | Katalog textilu Visibly`,
    description:
      `${nazev}, kód ${product.code}${colorName ? `, barva ${colorName}` : ""}. ` +
      "Potisk doporučíme a naceníme.",
    path: productPath(product.code, color),
    /* Do náhledu při sdílení patří ta barva, na kterou odkaz vede. */
    image: productImage(product.code, color, PRIMARY_VIEW, 1200),
    /* Obsah je katalog dodavatele — do vyhledávače patří naše stránky o potisku,
       ne tisíce cizích produktových karet. Odkazy dovnitř webu ale platí. */
    noindex: true,
  });
}

export default async function ProduktPage({ params }: { params: Promise<Params> }) {
  const data = await load(params);
  if (!data) notFound();

  const { product, colors, brand, color, detail } = data;

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Reklama", href: "/reklama" },
          { label: "Reklamní textil", href: "/reklama/reklamni-textil" },
          { label: "Online katalog", href: CATALOG_PATH },
          { label: product.name, href: productPath(product.code, color) },
        ]}
      />

      <section className="textile-catalog__frame textile-catalog__product-page">
        <Link href={CATALOG_PATH} className="prod-back">
          ← Zpět do katalogu
        </Link>

        <CircleMotion persist className="prod prod--page" sequence="reading">
          <ProductView
            key={`${product.code}:${color}`}
            product={product}
            colors={colors}
            brand={brand}
            initialColor={color}
            initialDetail={detail}
            heading="h1"
          />
        </CircleMotion>

        <CircleMotion persist className="catalog__source">
          <p data-pilot-enter>
            Produktová data a fotografie: <strong>MALFINI®</strong>, značka a dodavatel textilu,
            se kterým dlouhodobě pracujeme. Sortiment a dostupnost se řídí jeho katalogem.
            Potisk, kalkulaci a předání zajišťuje Visibly.
          </p>
        </CircleMotion>
      </section>

    </>
  );
}
