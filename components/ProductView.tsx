"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useMalfiniPrices } from "@/lib/malfini-prices";
import { TEXTILE_SELECTION_HREF, useTextileSelection, sameVariant } from "@/lib/textile-selection";
import { VariantToggle } from "./TextileSelection";
import { formatPrice } from "./TextileCard";
import { replaceUrl } from "@/lib/katalog-url";
import { registerProductInquiry } from "@/lib/product-inquiry";
import {
  CATALOG_PATH,
  PRIMARY_VIEW,
  lowestPrice,
  fileUrl,
  inquiryHref,
  productGallery,
  productImage,
  productPath,
  type MalfiniColor,
  type MalfiniDetail,
  type MalfiniProduct,
} from "@/lib/malfini";

/**
 * Tělo produktu — fotky, barvy, podklady k potisku a parametry. Stejné v modálu nad mřížkou
 * i na samostatné stránce; liší se jen rám okolo.
 *
 * Data pro výchozí barvu chodí ze serveru (`initial*`), takže stránka je má
 * rovnou v HTML. Přepnutí barvy se dotahuje na klientovi — je to jeden malý
 * JSON místo překreslení celé stránky, a než by doběhla navigace, je barva
 * dávno vidět. Jednou stažená barva se drží v paměti, návrat k ní je okamžitý.
 */
export function ProductView({
  product,
  colors,
  brand,
  initialColor,
  initialDetail,
  onContinue,
  /* V modálu je nadpisem stránky pořád katalog, na vlastní stránce produkt. */
  heading: Title = "h2",
}: {
  product: MalfiniProduct;
  colors: Record<string, MalfiniColor>;
  /** Značka produktu — API ji v detailu nevrací, chodí z indexu. */
  brand?: string;
  initialColor: string;
  initialDetail?: MalfiniDetail | null;
  onContinue?: () => void;
  heading?: "h1" | "h2";
}) {
  const [color, setColor] = useState(initialColor);
  const [selectedView, setSelectedView] = useState<string>();
  const [unavailable, setUnavailable] = useState<string[]>([]);
  const [reservedViews, setReservedViews] = useState(0);
  const [details, setDetails] = useState(() => new Map<string, MalfiniDetail>(
    initialDetail ? [[initialColor, initialDetail]] : [],
  ));
  const [failed, setFailed] = useState(false);
  const [copied, setCopied] = useState(false);
  const detail = details.get(color);
  const { views, view } = productGallery(details, color, selectedView, unavailable);

  function chooseColor(next: string) {
    if (next === color) return;
    // Zachováme jen rozměr řádku, ne adresy fotek předchozí barvy.
    if (detail) setReservedViews(views.length);
    setColor(next);
    setSelectedView(undefined);
    setUnavailable([]);
    setFailed(false);
  }

  function missingImage(id: string) {
    setUnavailable(current => current.includes(id) ? current : [...current, id]);
  }

  useEffect(() => {
    if (detail) return;
    const q = new URLSearchParams({ code: product.code, color });
    const controller = new AbortController();
    fetch(`/api/katalog?${q}`, { signal: controller.signal })
      .then(r => r.ok ? r.json() : Promise.reject())
      .then((data: MalfiniDetail) => {
        if (!controller.signal.aborted) {
          setDetails(current => new Map(current).set(color, data));
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });

    return () => controller.abort();
  }, [color, product.code, detail]);

  /* Adresa musí ukazovat na barvu, kterou má návštěvník před sebou — jinak by
     zkopírovaný odkaz vedl na jinou variantu. `replaceState` schválně: 48 barev
     by v historii znamenalo 48 kroků zpátky, než se člověk vrátí do katalogu. */
  useEffect(() => {
    const path = productPath(product.code, color);
    if (window.location.pathname !== path) replaceUrl(path);
    setCopied(false);
  }, [product.code, color]);

  const colorName = colors[color]?.name ?? "";
  const prices = useMalfiniPrices(product.code, color);
  const from = prices === undefined ? undefined : lowestPrice(prices);
  const items = useTextileSelection();
  const selected = items.some(item => sameVariant(item, { code: product.code, color }));
  const inquiry = selected ? TEXTILE_SELECTION_HREF : inquiryHref(product, colorName, color);
  useEffect(() => registerProductInquiry(inquiry), [inquiry]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(
        `${window.location.origin}${productPath(product.code, color)}`,
      );
      setCopied(true);
    } catch {
      /* Bez schránky (starší prohlížeč, http) zbývá adresní řádek — ten je správně. */
    }
  };

  return (
    <>
      <div className="prod__media" data-pilot-enter={Title === "h1" || undefined} aria-busy={!detail && !failed}>
        {/* Fotka potřebuje vlastní světlou plochu, na které splyne její bílé
            pozadí. Nestačí ji dát obrázku — multiply se míchá s tím, co je
            pod ním, ne s jeho vlastním pozadím. */}
        <span className="prod__stage">
          {view ? (
            <img key={color + ":" + view}
              src={productImage(product.code, color, view, 900)}
              alt={`${product.subName} ${product.name} — ${colorName}`}
              width={900} height={900} onError={() => missingImage(view)}
            />
          ) : <span className="prod__note">Fotografie této barvy není dostupná.</span>}
        </span>
        {!detail && !failed && reservedViews > 1 && (
          <div className="prod__views" aria-hidden="true" style={{ visibility: "hidden" }}>
            {Array.from({ length: reservedViews }, (_, i) => <span className="prod__view" key={i} />)}
          </div>
        )}
        {views.length > 1 && (
          <div className="prod__views">
            {views.map(v => (
              <button
                key={color + ":" + v}
                className={`prod__view${v === view ? " is-on" : ""}`}
                onClick={() => setSelectedView(v)}
                aria-pressed={v === view}
                aria-label={`Pohled ${v.replace(/^view_/i, "").toUpperCase()}`}
              >
                <img src={productImage(product.code, color, v, 120)} alt="" width={120} height={120}
                  onError={() => missingImage(v)} />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="prod__copy" data-pilot-enter={Title === "h1" || undefined}>
        <span className="eyebrow">{product.subName}</span>
        <Title className="h2 prod__title">{product.name}</Title>
        <p className="prod__code">
          {brand && <>{brand} · </>}
          kód produktu <strong>{product.code}</strong>
        </p>

        <div className="prod__price" aria-live="polite" aria-atomic="true" aria-busy={from === undefined}>
          {from === undefined ? "Načítám cenu…" : from ? (
            <>
              <div className="prod__amount"><strong>od {formatPrice(from.value)}</strong> bez DPH / ks</div>
              <span className="prod__price-note">od {formatPrice(from.valueWithVat)} s DPH · bez potisku</span>
            </>
          ) : "Cenu této barvy ověříme na dotaz."}
        </div>

        <div className="prod__colors">
          <div className="prod__palette">
            <span className="prod__label">Barvy ({product.colors.length})</span>
            <span className="prod__selected-color" aria-live="polite">
              <span className="sr-only">Vybraná barva </span>{colorName || color} · {color}
            </span>
          </div>
          <div className="prod__swatches" role="group" aria-label="Barva textilu">
            {product.colors.map((c) => (
              <button
                key={c}
                className={`prod__swatch${c === color ? " is-on" : ""}`}
                onClick={() => chooseColor(c)}
                title={`${colors[c]?.name ?? c} · ${c}`}
                aria-label={`${colors[c]?.name ?? c} (${c})`}
                aria-pressed={c === color}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={productImage(product.code, c, PRIMARY_VIEW, 80)}
                  alt=""
                  width={80}
                  height={80}
                  loading="lazy"
                />
              </button>
            ))}
          </div>
        </div>

        {prices && prices.length > 0 && (
          <details className="prod__sizes" key={color}>
            <summary>Ceny podle velikosti ({prices.length})</summary>
            <div className="prod__table-wrap">
              <table className="prod__table">
                <caption className="sr-only">Cena jednoho kusu bez potisku, barva {colorName || color}</caption>
                <thead><tr><th>Velikost</th><th>Bez DPH</th><th>S DPH</th></tr></thead>
                <tbody>{prices.map(row => (
                  <tr key={row.size}>
                    <th scope="row">{row.size}{row.availability <= 0 && <small> · na dotaz</small>}</th>
                    <td>{formatPrice(row.value)}</td><td>{formatPrice(row.valueWithVat)}</td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          </details>
        )}
        <p className="prod__inquiry-note">Cenu s potiskem spočítáme podle počtu kusů, velikosti loga a umístění.</p>
        <div className="prod__cta">
          <VariantToggle product={product} color={color} colorName={colorName} />
          <Link href={inquiry} prefetch={false} data-product-inquiry className="btn btn--solid">
            {selected ? `Poptat výběr (${items.length})` : items.length ? "Poptat jen tento model" : "Nacenit tento model s potiskem"} <span aria-hidden="true">↗</span>
          </Link>
          {selected && (onContinue
            ? <button className="prod__share" type="button" onClick={onContinue}>Vybrat další model</button>
            : <Link className="prod__share" href={CATALOG_PATH}>Vybrat další model</Link>)}
          <button className="prod__share" onClick={copyLink}>
            {copied ? "Odkaz zkopírován" : "Zkopírovat odkaz na model"}
          </button>
        </div>

        {failed && <p className="prod__note">Podrobnosti se teď nepodařilo načíst — kód produktu ale platí.</p>}

        {detail && (
          <>
            {detail.attributes.length > 0 && (
              <ul className="prod__attrs">
                {/* Titulek se opakuje (dodavatel posílá „Materiálové složení"
                    víckrát), takže sám o sobě není jedinečný klíč. */}
                {detail.attributes.slice(0, 6).map((a, i) => (
                  <li key={`${a.title}-${i}`}>
                    <strong>{a.title}</strong>
                    <span>{a.text}</span>
                  </li>
                ))}
              </ul>
            )}
            {detail.specificationHtml && (
              <div className="prod__rte" dangerouslySetInnerHTML={{ __html: detail.specificationHtml }} />
            )}
            {detail.descriptionHtml && (
              <div className="prod__rte" dangerouslySetInnerHTML={{ __html: detail.descriptionHtml }} />
            )}
            {detail.sizeChartPdf && (
              <p className="prod__note">
                <a href={fileUrl(detail.sizeChartPdf)} target="_blank" rel="noopener">
                  Tabulka velikostí (PDF){" "}
                  <span className="arr" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </p>
            )}
          </>
        )}

      </div>
    </>
  );
}
