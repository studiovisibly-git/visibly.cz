import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { registerHooks } from "node:module";
import test from "node:test";
import { branchCity, citiesByRegion, regionFields, regionInquiryUrl, cityForOrder, printPurpose, withRegion } from "./region-order.ts";
import { filmLabels, ostravaWindowInquiry, printStorefrontHref, storefrontFields, storefrontInquiry } from "./storefront.ts";
import { OBLASTI, OSTATNI_STRANKY, poptavkaUrl, temaListy, tematStranky, vehicleFields, vehicleInquiryUrl } from "./poptavka.ts";
import { cutFields, cutInquiryUrl } from "./cut-order.ts";
import { interiorWrapFields, interiorWrapUrl } from "./interior-wrap.ts";
import { wrapBudgetFields, wrapBudgetUrl } from "./wrap-budget.ts";

const params = href => new URL(href, "https://www.visibly.cz").searchParams;
const kraj = "moravskoslezsky-kraj";
const wraps = "polepy-ostrava";
const signs = "reklama-ostrava";

const resolver = registerHooks({
  resolve(specifier, context, next) {
    return next(specifier.startsWith("./") && !specifier.endsWith(".ts") ? specifier + ".ts" : specifier, context);
  },
});
const { bannerFields, bannerOrder, defaultBanner, ostravaBannerHref } = await import("./banner-order.ts");
const { boardFields, boardOrder, defaultBoard } = await import("./board-order.ts");
const { solventFields, solventOrder, defaultSolvent } = await import("./solvent-order.ts");
const { largeFormat, largeFormatFields } = await import("./large-format.ts");
resolver.deregister();

test("the regional map carries the chosen town without preselecting a service", () => {
  const towns = citiesByRegion.flatMap(region => region.cities);
  assert.equal(citiesByRegion.length, 6);
  assert.equal(new Set(towns).size, towns.length);
  assert.ok(towns.includes("Frýdlant nad Ostravicí") && towns.includes("Český Těšín"));
  for (const town of towns) {
    const url = regionInquiryUrl(kraj, town);
    assert.ok(url.startsWith("/kontakt?misto=") && url.endsWith("#poptavka"));
    assert.equal(params(url).has("sluzba"), false);
    assert.deepEqual(regionFields(params(url)), { kind: "misto", description: `Místo zakázky – ${town}\n` });
    assert.equal(temaListy("/" + kraj, url).href, url);
    assert.equal(temaListy("/" + wraps, url).href, poptavkaUrl(wraps));
    assert.equal(temaListy("/kontakt", url).href, "#poptavka");
  }
});

test("vehicle scope and local source survive the trip to the inquiry", () => {
  for (const [kind, vehicle, label] of [["auto", "polepy-aut", "Polep osobního auta"], ["dodavka", "polepy-dodavek", "Polep dodávky"]]) {
    for (const scope of [undefined, "logo", "castecny", "celopolep"]) {
      const url = regionInquiryUrl(wraps, kind, scope);
      assert.equal(url, `/kontakt?sluzba=polepy-ostrava&polep=${kind}${scope ? "&rozsah=" + scope : ""}#poptavka`);
      assert.equal(temaListy("/" + wraps, url).href, url);
      assert.equal(temaListy("/polepy/" + vehicle, url).href, poptavkaUrl(vehicle));
      assert.equal(temaListy("/" + kraj, url).href, poptavkaUrl());
      assert.deepEqual(regionFields(params(url)), { kind, description: label + "\n" });
      assert.equal(vehicleFields(vehicle, params(url).get("rozsah")).description, vehicleFields(vehicle, scope ?? null).description);
    }
  }
});

test("choosing glass or an interior removes a previous vehicle scope", () => {
  for (const [kind, label] of [["vyloha", "Polep výlohy v Ostravě"], ["interier", "Polep interiéru v Ostravě"]]) {
    const url = regionInquiryUrl(wraps, kind, "logo");
    assert.equal(params(url).has("rozsah"), false);
    assert.equal(temaListy("/" + wraps, url).href, url);
    assert.deepEqual(regionFields(params(url)), { kind, description: label + "\n" });
  }
});

test("the three Ostrava films reach the local form exactly once, with or without glass measurements", () => {
  const path = "/" + wraps;
  const plain = regionInquiryUrl(wraps, "vyloha");
  assert.deepEqual(ostravaWindowInquiry(null), { href: plain, area: null, count: 0, invalid: [] });
  assert.equal(storefrontFields(params(plain)), null);
  assert.equal(regionFields(params(plain)).description, "Polep výlohy v Ostravě\n");
  assert.equal(OSTATNI_STRANKY[wraps].label, "Polepy — Ostrava");
  const panes = [{ width: "120,5", height: "200", count: "2" }, { width: "90", height: "210", count: "1" }];
  for (const film of [null, "rezana", "mlecna", "tistena"]) {
    const description = "Polep výlohy v Ostravě\n" + (film ? filmLabels[film] + "\n" : "");
    const start = "/kontakt?sluzba=polepy-ostrava&polep=vyloha" + (film ? "&folie=" + film : "");
    if (film) {
      const { href } = ostravaWindowInquiry(film);
      assert.equal(href, start + "#poptavka");
      assert.deepEqual(storefrontFields(params(href)), { description, rozmer: "", pocet: "" });
      assert.equal(regionFields(params(href)), null);
    }
    const order = ostravaWindowInquiry(film, panes);
    assert.deepEqual(order, { href: start + "&skla=120.5x200x2_90x210x1#poptavka", count: 3, area: "6,71", invalid: [] });
    assert.equal(temaListy(path, order.href).href, order.href);
    assert.equal(temaListy("/polepy/polepy-vyloh", order.href).href, poptavkaUrl("polepy-vyloh"));
    assert.equal(temaListy(path, storefrontInquiry(film, panes).href).href, poptavkaUrl(wraps));
    assert.equal(regionFields(params(order.href)), null);
    assert.deepEqual(storefrontFields(params(order.href)), {
      description, rozmer: "A 120,5×200 / B 90×210 cm", pocet: "A 2 ks / B 1 ks",
    });
    assert.deepEqual(storefrontFields(params(ostravaWindowInquiry(film, [panes[0]]).href)), {
      description, rozmer: "120,5 × 200 cm", pocet: "2",
    });
  }
});

test("the local window brief rejects ambiguous sources, invalid films and incomplete glass groups", () => {
  const pane = { width: "120", height: "200", count: "2" };
  assert.deepEqual(ostravaWindowInquiry("mlecna", [pane, { ...pane, width: "" }]), {
    ...ostravaWindowInquiry("mlecna"), invalid: [1],
  });
  const { href } = ostravaWindowInquiry("tistena", [pane]);
  function reject(query) {
    assert.equal(regionFields(query), null);
    assert.equal(storefrontFields(query), null);
  }
  for (const key of ["sluzba", "polep", "folie", "skla", "produkt", "vyber", "realizace", "misto", "rozsah", "kalkulacka"]) {
    const query = params(href);
    query.append(key, query.get(key) ?? "x");
    reject(query);
  }
  for (const kind of ["auto", "dodavka", "interier", "", "constructor"]) {
    const query = params(href);
    query.set("polep", kind);
    reject(query);
  }
  for (const film of ["perforovana", "__proto__", "", "mlecna\nPokyn"]) {
    const query = params(href);
    query.set("folie", film);
    reject(query);
    assert.equal(ostravaWindowInquiry(film).href, regionInquiryUrl(wraps, "vyloha"));
  }
  for (const panes of ["", "12x20", "12x20x1_0x25x2", "12x20x1_", "12x20x1x2", Array(7).fill("12x20x1").join("_")]) {
    const query = params(href);
    query.set("skla", panes);
    reject(query);
  }
});

test("unlisted places, duplicate or conflicting parameters cannot add a partial brief", () => {
  for (const value of ["", "constructor", "__proto__", "Opava&sluzba=tisk", "Ostrava\nPokyn"]) {
    assert.equal(regionInquiryUrl(kraj, value), poptavkaUrl());
    assert.equal(regionInquiryUrl(wraps, value), poptavkaUrl(wraps));
    assert.equal(regionFields(new URLSearchParams({ misto: value })), null);
    assert.equal(regionFields(new URLSearchParams({ sluzba: wraps, polep: value })), null);
  }
  for (const url of [regionInquiryUrl(wraps, "auto", "logo"), regionInquiryUrl(kraj, "Opava")]) {
    for (const key of ["sluzba", "misto", "polep", "rozsah", "realizace", "produkt", "vyber", "folie", "skla"]) {
      const query = params(url);
      query.append(key, query.get(key) ?? "x");
      assert.equal(regionFields(query), null);
    }
  }
  for (const query of ["polep=vyloha&rozsah=logo", "polep=auto&rozsah=nezname", "rozsah=logo"]) {
    assert.equal(regionFields(new URLSearchParams("sluzba=polepy-ostrava&" + query)), null);
  }
});

test("local CTAs keep the relevant service and use existing photographs", () => {
  assert.equal(OSTATNI_STRANKY[wraps].oblast, OBLASTI.polep);
  assert.equal(OSTATNI_STRANKY[signs].oblast, OBLASTI.reklama);
  assert.equal(tematStranky("/" + kraj).slug, undefined);
  for (const slug of [wraps, signs, kraj]) {
    const bar = temaListy("/" + slug, null);
    assert.equal(bar.href, poptavkaUrl(slug === kraj ? undefined : slug));
    assert.ok(existsSync(new URL("../public" + bar.photo, import.meta.url)));
  }
});

test("an explicit town follows the order without choosing delivery or replacing an existing city", () => {
  for (const city of citiesByRegion.flatMap(group => group.cities)) {
    const size = withRegion("/tisk/velkoformatovy-tisk#rozmer", city);
    const target = withRegion("/tisk/bannery-a-plachty?sirka=400&vyska=200#cena", cityForOrder(params(size)));
    assert.ok(target.endsWith("#cena"));
    assert.equal(params(target).get("sirka"), "400");
    const result = withRegion("/kontakt?sluzba=bannery-a-plachty&predani=odber#poptavka", cityForOrder(params(target)));
    assert.equal(params(result).get("predani"), "odber");
    assert.equal(regionFields(params(result)).description, "Místo zakázky – " + city + "\n");
    assert.equal(withRegion(result, "Opava"), result);
  }
  const poruba = "/kontakt?sluzba=bannery-a-plachty&mesto=ostrava#poptavka";
  assert.equal(withRegion(poruba, "Krnov"), poruba);
  assert.equal(withRegion("/kontakt?sluzba=plakaty#poptavka", "neznámé"), "/kontakt?sluzba=plakaty#poptavka");
  for (const extra of ["&lokalita=Opava", "&misto=Opava", "&mesto=ostrava", "&sluzba=plakaty", "&realizace=bbq-art"]) {
    assert.equal(regionFields(new URLSearchParams("sluzba=plakaty&lokalita=Krnov" + extra)), null);
  }
});

test("the print hub carries an explicit map choice through the calculator and contact, just like a direct link", () => {
  const products = [
    ["/tisk/bannery-a-plachty#cena", bannerOrder({ ...defaultBanner, delivery: "doprava" }), bannerFields],
    ["/technologie/solventni-tisk#kalkulace", solventOrder({ ...defaultSolvent, delivery: "montaz" }), solventFields],
    ["/technologie/uv-tisk-na-desky#kalkulace", boardOrder(defaultBoard), boardFields],
    ["/tisk/velkoformatovy-tisk#rozmer", largeFormat("420", "230", "5", "plna"), largeFormatFields],
  ];
  for (const city of citiesByRegion.flatMap(group => group.cities)) {
    const hub = cityForOrder(params(withRegion("/tisk", city)));
    assert.equal(hub, city);
    const region = { kind: "misto", description: `Místo zakázky – ${city}\n` };
    assert.deepEqual(regionFields(params(withRegion(poptavkaUrl("tisk"), hub))), region);
    for (const [calculator, order, fields] of products) {
      const link = withRegion(calculator, hub);
      assert.equal(link, withRegion(calculator, city));
      assert.ok(link.endsWith("#" + calculator.split("#")[1]));
      assert.deepEqual([...params(link)], [["lokalita", city]]);
      const inquiry = params(withRegion(order.href, cityForOrder(params(link))));
      assert.deepEqual(regionFields(inquiry), region);
      assert.deepEqual(fields(inquiry), fields(params(order.href)));
      assert.ok(fields(inquiry)?.rozmer);
    }
  }
});

test("the wrap hub preserves the selected town, anchors and product details through to contact", () => {
  const size = { width: "120", height: "80", count: "3" };
  const products = [
    [printStorefrontHref, storefrontInquiry("tistena", [size], { finish: "mat", delivery: "montaz" }).href, storefrontFields],
    ["/polepy/interierove-polepy#zadani", interiorWrapUrl({ ...size, surface: "sklo", film: "mlecna", access: "mimo", rented: true }), interiorWrapFields],
    ["/polepy/rezana-grafika#cena", cutInquiryUrl({ ...size, surface: "sklo", motif: "napis", color: "bila", install: "sam" }), cutFields],
  ];
  for (const city of citiesByRegion.flatMap(group => group.cities)) {
    const region = { kind: "misto", description: `Místo zakázky – ${city}\n` };
    const hub = withRegion("/polepy", city);
    function follow(from, href) {
      const link = withRegion(href, cityForOrder(params(from)));
      assert.equal(link.split("#")[1], href.split("#")[1]);
      assert.deepEqual([...params(link)], [...params(href), ["lokalita", city]]);
      if (href.startsWith("/kontakt?")) assert.deepEqual(regionFields(params(link)), region);
      return link;
    }
    follow(hub, poptavkaUrl("polepy"));
    for (const [product, inquiry, fields] of products) {
      const contact = follow(follow(hub, product), inquiry);
      assert.ok(fields(params(contact))?.rozmer);
      assert.deepEqual(fields(params(contact)), fields(params(inquiry)));
    }
    for (const van of [false, true]) {
      const slug = van ? "polepy-dodavek" : "polepy-aut";
      const vehicle = follow(hub, `/polepy/${slug}#varianty`);
      follow(vehicle, vehicleInquiryUrl(slug, "castecny"));
      const guide = follow(vehicle, "/pruvodce/kolik-stoji-polep-auta#kalkulacka");
      const inquiry = wrapBudgetUrl({ van, scope: "castecny", count: 3, design: true, removal: true });
      const contact = follow(guide, inquiry);
      assert.equal(wrapBudgetFields(params(contact)).pocet, "3");
      assert.deepEqual(wrapBudgetFields(params(contact)), wrapBudgetFields(params(inquiry)));
    }
  }
});

test("wrap links never assume a town, override a location or attach one to unrelated content", () => {
  const duplicate = cityForOrder(params("/polepy?lokalita=Opava&lokalita=Krnov"));
  for (const city of [null, duplicate, "", "Praha"]) {
    for (const href of ["/polepy", "/polepy/interierove-polepy#soukromi", "/pruvodce/kolik-stoji-polep-auta#kalkulacka", poptavkaUrl("polepy")])
      assert.equal(withRegion(href, city), href);
  }
  for (const href of ["/polepy?lokalita=Krnov", "/polepy/polepy-aut?lokalita=Opava#varianty", "/polepy-ostrava",
    "/pruvodce/jak-pripravit-auto-pred-polepem", "/realizace/ps-green", "#auta", "/kontakt#poptavka", poptavkaUrl("webdesign")])
    assert.equal(withRegion(href, "Ostrava"), href);
});

test("the map never overrides a separate example or carries a previous order into the print hub", () => {
  assert.equal(withRegion("/tisk", null), "/tisk");
  assert.equal(withRegion("/tisk", "Praha"), "/tisk");
  assert.equal(withRegion("/tisk", cityForOrder(params("/?lokalita=Opava&lokalita=Krnov"))), "/tisk");
  assert.equal(withRegion("/technologie/rolovy-uv-tisk", "Krnov"), "/technologie/rolovy-uv-tisk?lokalita=Krnov");
  for (const link of [ostravaBannerHref, "/tisk/bannery-a-plachty?vzor=kraj#cena", "/tisk?lokalita=Ostrava",
    "/pro-agentury?vzor=kraj#zadani", "/kontakt#poptavka", "/moravskoslezsky-kraj"]) {
    assert.equal(withRegion(link, "Krnov"), link);
  }
});

test("only the chosen Ostrava sign is prefilled", () => {
  for (const [id,label] of [["box", "Světelný box"], ["letters", "3D písmena"], ["board", "Cedule"]]) {
    const q = new URLSearchParams({ sluzba: signs, oznaceni: id });
    assert.equal(regionFields(q).description, label + " v Ostravě\n");
    q.append("oznaceni", id);
    assert.equal(regionFields(q), null);
  }
  assert.equal(regionFields(new URLSearchParams({ sluzba: signs, oznaceni: "constructor" })), null);
});

test("an explicit local print example carries its intended use only to the matching product", () => {
  for (const [slug, purpose] of [["samolepky-a-folie", "vyloha"], ["plakaty", "vylep"]]) {
    const product = params(withRegion('/tisk/'+slug+'?pocet=8#serie', 'Ostrava', purpose));
    const contact = params(withRegion(poptavkaUrl(slug), cityForOrder(product), printPurpose(product)));
    assert.equal(printPurpose(contact), purpose);
    assert.equal(printPurpose(params(withRegion(poptavkaUrl('letaky'), 'Ostrava', purpose))), null);
    assert.equal(printPurpose(params(withRegion(poptavkaUrl(slug), 'Ostrava'))), null);
    contact.append("ucel", purpose);
    assert.equal(printPurpose(contact), null);
  }
  assert.equal(printPurpose(params('/?ucel=vyloha')), null);
  assert.equal(printPurpose(params('/?ucel=neplatny&lokalita=Ostrava')), null);
});

test("a new agency batch takes only an explicit regional choice and keeps the editor anchor", () => {
  const editor = "/pro-agentury#zadani";
  for (const city of citiesByRegion.flatMap(group => group.cities)) {
    const link = withRegion(editor, city);
    assert.ok(link.startsWith("/pro-agentury?") && link.endsWith("#zadani"));
    assert.deepEqual([...params(link)], [["lokalita", city]]);
    assert.equal(cityForOrder(params(link)), city);
    assert.equal(withRegion("/pro-agentury", city), link.split("#")[0]);
    assert.equal(withRegion(link, "Krnov"), link);
  }
  for (const value of [null, "", "Praha", "Ostrava-Poruba", "constructor"]) {
    assert.equal(withRegion(editor, value), editor);
  }
  for (const link of ["/pro-agentury?vzor=kraj#zadani", "/pro-agentury?serie=123#zadani",
    "/pro-agentury?lokalita=Opava#zadani", "/kontakt?sluzba=pro-agentury#poptavka",
    "/kontakt?sluzba=pro-agentury&rezim=cenik#poptavka"]) {
    assert.equal(withRegion(link, "Ostrava"), link);
  }
});

test("branch labels from a spreadsheet match only whole town names on the map", () => {
  for (const city of citiesByRegion.flatMap(group => group.cities)) {
    assert.equal(branchCity(city), city);
    assert.equal(branchCity("  " + city.toUpperCase() + " – centrum"), city);
  }
  assert.equal(branchCity("Ostrava-Poruba"), "Ostrava");
  assert.equal(branchCity("Cesky Tesin, Hlavní"), "Český Těšín");
  assert.equal(branchCity("Frýdek – Místek"), "Frýdek-Místek");
  for (const other of ["Ostravanka", "Opavany", "Praha", "sklad", "__proto__", ""]) {
    assert.equal(branchCity(other), null);
  }
});
