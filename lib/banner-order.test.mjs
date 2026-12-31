import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import test from "node:test";
import { bannerReading } from "./banner-reading.ts";
import { bannerSize } from "./print-size.ts";
import { temaListy } from "./poptavka.ts";

// Node potřebuje příponu i u lokálních importů, které Next řeší při sestavení.
const source = new URL("./banner-order.ts", import.meta.url).href;
const resolver = registerHooks({
  resolve(specifier, context, next) {
    return next(context.parentURL === source && specifier.startsWith("./") ? specifier + ".ts" : specifier, context);
  },
});
const { bannerFields, bannerOrder, defaultBanner, ostravaBannerHref, readBannerConfig } = await import(source);
resolver.deregister();

const params = href => new URL(href, "https://www.visibly.cz").searchParams;
const fields = config => bannerFields(params(bannerOrder(config).href));

test("the Ostrava example opens two 3 × 1 m fence banners and retains the city through changes", () => {
  assert.match(ostravaBannerHref, /^\/tisk\/bannery-a-plachty\?.+#cena$/);
  const config = readBannerConfig(params(ostravaBannerHref));
  assert.equal(config.place, "plot");
  assert.equal(config.ostrava, true);
  assert.match(fields(config).description, /dopravy i montáže/);
  const { w, h, count, area, hem, eyelets, href } = bannerOrder(config);
  assert.deepEqual([w, h, count, area, hem, eyelets], [300, 100, 2, "6", "16", null]);
  assert.equal(temaListy("/tisk/bannery-a-plachty", href).href, href);
  const next = { ...config, width: "301,5", quantity: "5", delivery: "montaz" };
  const brief = fields(next);
  assert.equal(bannerOrder(readBannerConfig(params(brief.editHref))).href, bannerOrder(next).href);
  assert.equal(brief.rozmer, "301,5 × 100 cm");
  assert.equal(brief.pocet, "5");
  assert.match(brief.description, /na plot v Ostravě/);
  assert.match(brief.description, /dopravy i montáže/);
  assert.doesNotMatch(fields({ ...next, ostrava: false }).description, /Ostrav/);
});

test("each guide example passes the reading distance and accepts a new dimension or finish", () => {
  for (const width of [200, 400]) for (const distance of [5, 10, 20]) {
    const config = readBannerConfig(params(bannerReading(width, distance, false).href));
    assert.deepEqual([config.width, config.height, config.distance], [String(width), String(width / 2), distance]);
    assert.equal(config.place, "plot");
    assert.match(fields(config).description, /Reklamní plachta na plot\./);
    const next = { ...config, width: "211", finish: "tunel", material: "sitovina", place: "leseni" };
    const brief = fields(next);
    assert.equal(brief.rozmer, `211 × ${width / 2} cm`);
    assert.ok(brief.description.includes(`ze vzdálenosti ${distance} m`));
    assert.match(brief.description, /na lešení/);
    assert.match(brief.description, /Síťovina/);
    assert.match(brief.description, /Tunel na tyč/);
    assert.match(brief.hint, /průměr tyče/);
    assert.doesNotMatch(brief.description, /rozteč|oky/i);
    assert.doesNotMatch(fields({ ...next, distance: undefined }).description, /vzdálenost/);
  }
  assert.equal(readBannerConfig(params("?sirka=400&vyska=100&vzdalenost=10")), null);
});

test("eyelets are a per-piece estimate with shared corners and evenly divided intervals", () => {
  assert.equal(bannerOrder(defaultBanner).eyelets, 12);
  assert.equal(bannerOrder({ ...defaultBanner, quantity: "3", spacing: "25" }).eyelets, 24);
  assert.equal(bannerOrder({ ...defaultBanner, width: "201", height: "105" }).eyelets, 16);
  assert.equal(bannerOrder({ ...defaultBanner, spacing: "poradit" }).eyelets, null);
  assert.match(fields({ ...defaultBanner, spacing: "25" }).description, /rozteč do 25 cm/);
  for (const finish of ["tunel", "poradit"]) {
    const order = bannerOrder({ ...defaultBanner, finish });
    assert.equal(order.eyelets, null);
    assert.equal(params(order.href).has("roztec"), false);
  }
});

test("asking for advice does not silently choose a material or eyelets", () => {
  const request = fields({ ...defaultBanner, place: "fasada", material: "poradit", finish: "poradit" });
  assert.match(request.description, /na fasádu/);
  assert.match(request.description, /Materiál si nechám doporučit/);
  assert.match(request.description, /jak plachtu uchytit/);
  assert.match(request.description, /odběr v Opavě/);
  assert.doesNotMatch(request.description, /oky|rozteč|tunel|síťovina/i);
});

test("older links retain only the original size, quantity and optional distance", () => {
  for (const distance of [undefined, 20]) {
    const brief = bannerFields(params(bannerSize("220", "100", "3", distance).href));
    assert.equal(brief.editHref, null);
    assert.equal(brief.rozmer, "220 × 100 cm");
    assert.equal(brief.pocet, "3");
    assert.equal(brief.description, distance ? "Nápis má být čitelný ze vzdálenosti 20 m.\n" : "");
  }
});

test("malformed and mixed links cannot create banner instructions", () => {
  for (const change of [
    { width: "0" }, { height: "-2" }, { width: "2.25" }, { quantity: "1.5" }, { quantity: "0" },
    { quantity: "10000" }, { distance: 19 }, { material: "__proto__" }, { delivery: "constructor" },
  ]) assert.equal(bannerOrder({ ...defaultBanner, ...change }), null);
  for (const key of ["sluzba", "sirka", "vyska", "pocet", "material", "umisteni", "uchyceni", "roztec", "predani", "mesto", "vzdalenost"]) {
    const query = params(bannerOrder({ ...defaultBanner, ostrava: true, distance: 5 }).href);
    query.append(key, query.get(key));
    assert.equal(bannerFields(query), null, key);
  }
  for (const [key, value] of [
    ["produkt", "1"], ["realizace", "hotel-andante"], ["sluzba", "plakaty"], ["mesto", "cizí údaj"],
    ["umisteni", "constructor"], ["material", "__proto__"], ["uchyceni", "tunel"], ["roztec", "45"],
  ]) {
    const query = params(bannerOrder(defaultBanner).href);
    query.set(key, value);
    assert.equal(bannerFields(query), null, key);
  }
});

test("banner dimensions and quantities reject an extra digit instead of shortening the order", () => {
  assert.equal(bannerSize("99999,9", "0.1", "9999").count, 9999);
  for (const value of ["", "0", "10000", "1.5", "-1"]) {
    assert.equal(bannerSize("400", "200", value), null);
  }
  for (const value of ["100000", "99999,90", "0", "0,05"]) {
    assert.equal(bannerSize(value, "100", "1"), null);
  }
});
