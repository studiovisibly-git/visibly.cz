import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { polepyServices } from "./services-polepy.ts";
import { reklamaServices } from "./services-reklama.ts";
import { studioServices } from "./services-studio.ts";
import { objectDescription, objectInquiry } from "./print-objects.ts";
import { tiskServices } from "./services-tisk.ts";
import { stickerFields, stickerOrder } from "./sticker-order.ts";
import { filmLabels, storefrontFields, storefrontInquiry } from "./storefront.ts";
import {
  POPTAVKA_FIELD_LIMITS, TEXTILE_FIELD_LIMITS, TEXTILE_DESCRIPTION_LIMIT,
  OBLASTI, OSTATNI_STRANKY, oblastSluzby, poptavkaTechnologie,
  normalizeTextileProduct, textileInquiryDescription, tematStranky, temaListy, poptavkaUrl,
  vehicleFields, vehicleInquiryUrl,
} from "./poptavka.ts";

test("textile submission keeps a long selected model and color independently of the source field", () => {
  const product = normalizeTextileProduct(`Polokošile ${"dlouhý název ".repeat(22)}, kód 259, barva námořní modrá (02)`);
  assert.ok(product.length > POPTAVKA_FIELD_LIMITS.source);
  const description = textileInquiryDescription({ produkt: product, umisteni: "Levá hruď", velikosti: "M 4×, L 4×", popis: "Stříbrné logo pro obsluhu." });
  assert.ok(description.includes(product));
  assert.ok(description.includes("námořní modrá (02)"));
  assert.ok(description.includes("Umístění potisku: Levá hruď"));
  assert.ok(description.includes("Velikosti a počty: M 4×, L 4×"));
});

test("every textile field at its UI limit fits the backend without cutting data", () => {
  const fields = {
    produkt: "p".repeat(TEXTILE_FIELD_LIMITS.produkt),
    umisteni: "u".repeat(TEXTILE_FIELD_LIMITS.umisteni),
    velikosti: "v".repeat(TEXTILE_FIELD_LIMITS.velikosti),
    popis: "z".repeat(TEXTILE_DESCRIPTION_LIMIT),
  };
  const description = textileInquiryDescription(fields);
  assert.equal(description.length, POPTAVKA_FIELD_LIMITS.popis);
  for (const value of Object.values(fields)) assert.ok(description.includes(value));
});

test("an inquiry without a chosen model does not invent model or size values", () => {
  assert.equal(textileInquiryDescription({ popis: "  Trička pro tým.  ", umisteni: "", velikosti: "" }), "Zadání:\nTrička pro tým.");
  assert.equal(normalizeTextileProduct("  Grand\n 259 \t modrá (02) "), "Grand 259 modrá (02)");
});

test("header and sticky CTAs keep textile context on catalog and color addresses", () => {
  for (const path of ["/reklama/reklamni-textil", "/reklama/reklamni-textil/katalog-malfini", "/reklama/reklamni-textil/katalog-malfini/259/02"]) {
    assert.deepEqual(tematStranky(path), { label: "Nacenit textil s potiskem", slug: "reklamni-textil" });
  }
  assert.deepEqual(tematStranky("/polepy/polepy-aut"), { label: "Poptat polep auta", slug: "polepy-aut" });
});

test("direct object printing and the Mutoh page open a print inquiry separate from promotional gifts", () => {
  const slug = "potisk-predmetu";
  const label = "Nacenit potisk předmětů";
  const href = poptavkaUrl(slug);
  for (const path of ["/tisk/potisk-predmetu", "/technologie/uv-tisk-na-predmety"]) {
    assert.deepEqual(tematStranky(path), { label, slug });
    const bar = temaListy(path, null);
    assert.equal(bar.href, href);
    assert.equal(bar.photo, "/images/technologie/vzorek-primeho-potisku.webp");
  }
  assert.deepEqual(poptavkaTechnologie("uv-tisk-na-predmety"), { label, href });
  const printing = tiskServices.find(service => service.slug === slug);
  assert.equal(printing?.navLabel, "Potisk předmětů");
  assert.equal(printing.finalCta, label);
  assert.equal(oblastSluzby(slug, printing.hub), OBLASTI.tisk);

  const gifts = tematStranky("/reklama/reklamni-predmety");
  assert.equal(gifts.slug, "reklamni-predmety");
  const giftService = reklamaServices.find(service => service.slug === gifts.slug);
  assert.equal(oblastSluzby(gifts.slug, giftService?.hub), OBLASTI.reklama);
});

test("object selections reach the inquiry once and stay on the printing page", () => {
  const link = objectInquiry(["propisky", "metry", "stitky"]);
  assert.equal(temaListy("/tisk/potisk-predmetu", link).href, link);
  assert.equal(temaListy("/reklama/reklamni-predmety", link).href, poptavkaUrl("reklamni-predmety"));
  const values = new URL(link, "https://www.visibly.cz").searchParams;
  assert.equal(values.get("sluzba"), "potisk-predmetu");
  assert.equal(objectDescription(values.get("predmety")), "• Propisky\n• Metry\n• Výrobní štítky");
  assert.equal(objectDescription("metry,metry,constructor,nesmysl"), "• Metry");
  assert.equal(objectDescription("jiná služba"), "");
  assert.equal(objectDescription(null), "");
  assert.equal(objectInquiry([]), null);
});

test("vehicle scope follows the selected service through the header, floating CTA and brief", () => {
  for (const slug of ["polepy-aut", "polepy-dodavek"]) {
    const path = `/polepy/${slug}`;
    const other = slug === "polepy-aut" ? "polepy-dodavek" : "polepy-aut";
    assert.equal(temaListy(path, null).href, poptavkaUrl(slug));
    for (const [scope, label] of [["logo", "Logo a kontakt"], ["castecny", "Částečný polep"], ["celopolep", "Celopolep"]]) {
      const link = vehicleInquiryUrl(slug, scope);
      assert.equal(link, `/kontakt?sluzba=${slug}&rozsah=${scope}#poptavka`);
      assert.equal(temaListy(path, link).href, link);
      assert.equal(temaListy(`/polepy/${other}`, link).href, poptavkaUrl(other));
      assert.equal(temaListy("/kontakt", link).href, "#poptavka");
      const params = new URL(link, "https://www.visibly.cz").searchParams;
      assert.equal(vehicleFields(params.get("sluzba"), params.get("rozsah")).description.trim(), label);
    }
  }
});

test("vehicle guidance works without a choice and never inserts unrecognized descriptions", () => {
  assert.match(vehicleFields("polepy-aut", null).hint, /rok výroby/);
  assert.match(vehicleFields("polepy-dodavek", null).hint, /počet vozů/);
  for (const scope of [null, "", "constructor", "__proto__", "logo,celopolep", "custom"]) {
    assert.equal(vehicleFields("polepy-aut", scope).description, "");
  }
  assert.equal(vehicleFields("polepy-vyloh", "logo"), null);
});

test("storefront inquiry keeps the film optional and scoped to the right CTAs", () => {
  const slug = "polepy-vyloh";
  const path = `/polepy/${slug}`;
  const blank = [{ width: "", height: "", count: "1" }, { width: "", height: "", count: "" }];
  assert.deepEqual(storefrontInquiry(null, blank), {
    href: poptavkaUrl(slug), area: null, count: 0, invalid: [],
  });
  for (const [film, label] of Object.entries(filmLabels)) {
    const { href } = storefrontInquiry(film, blank);
    assert.equal(href, `/kontakt?sluzba=polepy-vyloh&folie=${film}#poptavka`);
    assert.equal(temaListy(path, href).href, href);
    assert.equal(temaListy("/polepy/polepy-aut", href).href, poptavkaUrl("polepy-aut"));
    assert.equal(temaListy("/kontakt", href).href, "#poptavka");
    const params = new URL(href, "https://www.visibly.cz").searchParams;
    assert.deepEqual(storefrontFields(params), {
      description: label + "\n", rozmer: "", pocet: "", editHref: `${path}?folie=${film}#cena`,
    });
  }
  assert.equal(temaListy(path, vehicleInquiryUrl("polepy-aut", "logo")).href, poptavkaUrl(slug));
  assert.equal(temaListy(path, null).href, poptavkaUrl(slug));
});

test("storefront glass area uses the full set of panes and rounds only the sum", () => {
  const pane = { width: "120,5", height: "200", count: "2" };
  const single = storefrontInquiry(null, [pane]);
  assert.equal(single.area, "4,82");
  assert.equal(temaListy("/polepy/polepy-vyloh", single.href).href, single.href);
  assert.deepEqual(storefrontFields(new URL(single.href, "https://www.visibly.cz").searchParams), {
    description: "", rozmer: "120,5 × 200 cm", pocet: "2",
    editHref: "/polepy/polepy-vyloh?skla=120.5x200x2#cena",
  });
  const small = { width: "6.5", height: "6,5", count: "1" };
  const result = storefrontInquiry("mlecna", [pane, small, small]);
  assert.deepEqual(result, {
    href: "/kontakt?sluzba=polepy-vyloh&folie=mlecna&skla=120.5x200x2_6.5x6.5x1_6.5x6.5x1#poptavka",
    area: "4,83", count: 4, invalid: [],
  });
  assert.deepEqual(storefrontFields(new URL(result.href, "https://www.visibly.cz").searchParams), {
    description: "Mléčná fólie\n", rozmer: "A 120,5×200 / B 6,5×6,5 / C 6,5×6,5 cm", pocet: "A 2 ks / B 1 ks / C 1 ks",
    editHref: "/polepy/polepy-vyloh?folie=mlecna&skla=120.5x200x2_6.5x6.5x1_6.5x6.5x1#cena",
  });
  assert.equal(storefrontInquiry(null, [small]).area, "< 0,01");
});

test("all six groups fit in editable contact fields, invalid rows never transfer a partial order", () => {
  const pane = { width: "998.9", height: "998.9", count: "999" };
  const result = storefrontInquiry("tistena", Array(6).fill(pane));
  const fields = storefrontFields(new URL(result.href, "https://www.visibly.cz").searchParams);
  assert.equal(result.count, 5994);
  assert.match(fields.rozmer, /F 998,9×998,9 cm$/);
  assert.match(fields.pocet, /F 999 ks$/);
  assert.ok(fields.rozmer.length <= POPTAVKA_FIELD_LIMITS.rozmer);
  assert.ok(fields.pocet.length <= POPTAVKA_FIELD_LIMITS.pocet);
  assert.deepEqual(storefrontInquiry(null, Array(7).fill(pane)).invalid, [6]);
  assert.equal(storefrontInquiry(null, [{ width: "1", height: "999", count: "1" }]).count, 1);
  for (const bad of ["", "0", "0.9", "1.11", "-1", "2e1", "999,1", "1000", "10 cm"]) {
    const order = storefrontInquiry("rezana", [pane, { ...pane, width: bad }, { ...pane, height: bad }]);
    assert.deepEqual(order, { ...storefrontInquiry("rezana", []), invalid: [1, 2] });
  }
  for (const count of ["", "0", "-1", "1,5", "2e2", "1000"]) {
    assert.deepEqual(storefrontInquiry(null, [{ ...pane, count }]).invalid, [0]);
  }
  assert.deepEqual(storefrontInquiry(null, [{ width: "", height: "", count: "2" }]).invalid, [0]);
});

test("storefront fields reject forged groups, unknown films and unrelated sources", () => {
  const base = "sluzba=polepy-vyloh";
  for (const bad of ["1x2", "1x2x3x4", "1x2x3_", "1x2x3_0x1x2", "10x10x0", Array(7).fill("1x2x3").join("_"), "1x2x3&skla=1x2x3"]) {
    const params = new URLSearchParams(`${base}&folie=mlecna&skla=${bad}`);
    assert.deepEqual(storefrontFields(params), { description: "Mléčná fólie\n", rozmer: "", pocet: "" });
  }
  for (const film of ["constructor", "__proto__", "rezana&folie=mlecna", "neplatna"]) {
    assert.equal(storefrontFields(new URLSearchParams(`${base}&folie=${film}`)).description, "");
  }
  for (const source of ["sluzba=polepy-aut", `${base}&sluzba=polepy-aut`, `${base}&produkt=Grand`, `${base}&realizace=reformlab`]) {
    assert.equal(storefrontFields(new URLSearchParams(`${source}&folie=rezana&skla=100x200x1`)), null);
  }
});

test("the floating bar and portfolio filter agree on every service and its photo", () => {
  for (const { hub, slug } of [...tiskServices, ...polepyServices, ...reklamaServices, ...studioServices]) {
    const path = hub ? `/${hub}/${slug}` : `/${slug}`;
    const topic = temaListy(path, null);
    assert.equal(topic.href, poptavkaUrl(slug), path);
    assert.ok(existsSync(new URL(`../public${topic.photo}`, import.meta.url)), topic.photo);
    assert.deepEqual(temaListy("/realizace", topic.href), topic);
  }
});

test("the floating bar keeps the model and color only in the catalog", () => {
  const choice = "/kontakt?sluzba=reklamni-textil&produkt=Grand+259+%2802%29#poptavka";
  assert.equal(temaListy("/reklama/reklamni-textil/katalog-malfini/259/02", choice).href, choice);
  assert.equal(temaListy("/kontakt", choice).href, "#poptavka");
  assert.equal(temaListy("/technologie/rezaci-ploter", choice).href, poptavkaUrl("rezana-grafika"));
  assert.equal(temaListy("/realizace/bbq-art", choice).href, poptavkaUrl());
});

test("size study accepts Czech units and limits dimension links to large format", async () => {
  const { printSize } = await import("./print-size.ts");
  for (const bad of [null, "", "-12", "0", "1.11", "1e2", "400cm"]) {
    assert.equal(printSize(bad, "20"), null);
    assert.equal(printSize("20", bad), null);
  }
  assert.equal(printSize("400", "200").area, "8");
  assert.equal(printSize("320", "400").short, 320);
  const study = printSize("365,5", "430");
  assert.equal(study.size, "365,5 × 430 cm");
  assert.deepEqual(study, printSize("365.5", "430"));
  assert.equal(study.area, "15,72");
  assert.equal(temaListy("/tisk/velkoformatovy-tisk", study.href).href, study.href);
  assert.equal(temaListy("/tisk/plakaty", study.href).href, poptavkaUrl("plakaty"));
});

test("banner dimensions, print area and hem apply to the requested number of pieces", async () => {
  const { bannerSize } = await import("./print-size.ts");
  const sample = bannerSize("200", "100", "1");
  assert.equal(sample.area, "2");
  assert.equal(sample.hem, "6");
  const order = bannerSize("400", "200", "3");
  assert.equal(order.area, "24");
  assert.equal(order.hem, "36");
  assert.equal(order.href, "/kontakt?sluzba=bannery-a-plachty&sirka=400&vyska=200&pocet=3#poptavka");
  assert.equal(temaListy("/tisk/bannery-a-plachty", order.href).href, order.href);
  assert.equal(temaListy("/tisk/velkoformatovy-tisk", order.href).href, poptavkaUrl("velkoformatovy-tisk"));
  assert.equal(bannerSize("200,5", "100", "2").area, "4,01");
  assert.equal(bannerSize("200.5", "100", "2").hem, "12,02");
  for (const bad of [null, "", "0", "00", "-5", "1.5", "2e3", "10000"]) {
    assert.equal(bannerSize("400", "200", bad), null);
  }
  assert.equal(bannerSize("0", "200", "2"), null);
});

test("sticker CTAs carry the circle diameter and total for every design into the contact fields", () => {
  const slug = "samolepky-a-folie";
  const path = "/tisk/" + slug;
  assert.deepEqual(tematStranky(path), { label: "Nacenit samolepky", slug });
  assert.equal(temaListy(path, null).href, poptavkaUrl(slug));
  const order = stickerOrder("kruh", "40", null, "100", "3");
  assert.deepEqual(order, {
    w: 40, h: 40, total: 300, size: "Kruh, Ø 40 mm", quantity: "300 ks (3 motivy po 100 ks)",
    href: "/kontakt?sluzba=samolepky-a-folie&tvar=kruh&sirka=40&pocet=100&motivy=3#poptavka",
  });
  assert.deepEqual(stickerOrder("kruh", "40", "65", "100", "3"), order);
  assert.equal(temaListy(path, order.href).href, order.href);
  assert.equal(temaListy("/tisk/bannery-a-plachty", order.href).href, poptavkaUrl("bannery-a-plachty"));
  assert.equal(temaListy(path, "/kontakt?sluzba=bannery-a-plachty&sirka=40#poptavka").href, poptavkaUrl(slug));
  const params = new URL(order.href, "https://www.visibly.cz").searchParams;
  assert.deepEqual(stickerFields(params), { rozmer: order.size, pocet: order.quantity });
  params.delete("motivy");
  assert.equal(stickerFields(params), null);
});

test("sticker dimensions use millimetres and keep the cut shape and number of designs", () => {
  const label = stickerOrder("obdelnik", "55,5", "30.2", "50", "1");
  assert.equal(label.href, "/kontakt?sluzba=samolepky-a-folie&tvar=obdelnik&sirka=55.5&vyska=30.2&pocet=50&motivy=1#poptavka");
  assert.deepEqual(stickerFields(new URL(label.href, "https://www.visibly.cz").searchParams), {
    rozmer: "Obdélník, 55,5 × 30,2 mm", pocet: "50 ks (1 motiv)",
  });
  const contour = stickerOrder("obrys", "55.5", "30,2", "50", "5");
  assert.equal(contour.size, "Po obrysu, 55,5 × 30,2 mm");
  assert.equal(contour.quantity, "250 ks (5 motivů po 50 ks)");
  const largest = stickerOrder("obrys", "9999,9", "0.1", "999999", "999");
  assert.equal(largest.total, 999999 * 999);
  assert.ok(largest.quantity.length <= POPTAVKA_FIELD_LIMITS.pocet);
  assert.ok(largest.size.length <= POPTAVKA_FIELD_LIMITS.rozmer);
});

test("incomplete or out-of-range sticker links never prefill guessed values", () => {
  assert.equal(stickerFields(new URLSearchParams()), null);
  for (const shape of [null, "", "ctverec"]) {
    assert.equal(stickerOrder(shape, "40", "20", "12", "1"), null);
  }
  for (const bad of [null, "", "0", "0,0", "-5", "1.55", "5,", "1e2", "40mm", "10000"]) {
    assert.equal(stickerOrder("kruh", bad, null, "12", "1"), null);
    assert.equal(stickerOrder("obrys", "40", bad, "12", "1"), null);
  }
  for (const bad of [null, "", "0", "00", "-5", "1.5", "2e3", "1000000"]) {
    assert.equal(stickerOrder("kruh", "40", null, bad, "1"), null);
    assert.equal(stickerOrder("kruh", "40", null, "12", bad), null);
  }
  assert.equal(stickerOrder("kruh", "40", null, "12", "1000"), null);
});

test("print technologies keep the specific service in the page, header and floating inquiry", () => {
  for (const slug of ["uv-tisk-na-desky", "solventni-tisk"]) {
    assert.equal(poptavkaTechnologie(slug).href, poptavkaUrl(slug));
    assert.equal(temaListy("/technologie/" + slug, null).href, poptavkaUrl(slug));
    assert.equal(OSTATNI_STRANKY[slug].oblast, OBLASTI.tisk);
  }
});
