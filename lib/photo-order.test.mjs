import assert from "node:assert/strict";
import test from "node:test";
import { PHOTO_SLUG, photoCm, photoCount, photoFields, photoInquiryUrl } from "./photo-order.ts";
import { OBLASTI, oblastSluzby, poptavkaUrl, temaListy, tematStranky } from "./poptavka.ts";
import { wallpaperFields } from "./wallpaper.ts";
import { outdoorFields } from "./outdoor-order.ts";
import { interiorWrapFields } from "./interior-wrap.ts";

const page = "/tisk/tisk-fotoobrazu";
const generic = "/kontakt?sluzba=tisk-fotoobrazu#poptavka";
const order = { width: "80", height: "60", count: "3", original: true, cropX: 0, cropY: 100, zoom: 125, ppi: 126.7 };
const params = href => new URL(href, "https://www.visibly.cz").searchParams;
const fields = value => photoFields(params(photoInquiryUrl(value)));

test("the generic photo inquiry retains its service without assuming dimensions or a picture", () => {
  assert.deepEqual(tematStranky(page), { slug: PHOTO_SLUG, label: "Poptat fotoobraz" });
  assert.equal(oblastSluzby(PHOTO_SLUG, "tisk"), OBLASTI.tisk);
  assert.equal(poptavkaUrl(PHOTO_SLUG), generic);
  assert.equal(photoInquiryUrl(null), generic);
  assert.equal(temaListy(page, null).href, generic);
  const blank = fields(null);
  assert.equal(blank.rozmer, "");
  assert.equal(blank.pocet, "");
  assert.equal(blank.description, "");
  assert.match(blank.files, /odkaz na originál/);
});

test("photo series transfer a reproducible crop and estimated PPI without personal information", () => {
  const href = photoInquiryUrl({ ...order, name: "private.jpg", bytes: "data:image/jpeg", source: "blob:local", link: "https://example.org" });
  assert.equal(href, "/kontakt?sluzba=tisk-fotoobrazu&sirka=80&vyska=60&pocet=3&original=1&x=0&y=100&zoom=125&ppi=127#poptavka");
  assert.equal(temaListy(page, href).href, href);
  const brief = photoFields(params(href));
  assert.equal(brief.rozmer, "80 × 60 cm");
  assert.equal(brief.pocet, "3");
  assert.match(brief.description, /série fotoobrazů/);
  assert.match(brief.description, /0 % zleva, 100 % shora, přiblížení 125 %/);
  assert.match(brief.description, /127 PPI/);
  assert.match(brief.hint, /kolik různých motivů/);
  assert.match(brief.files, /Fotka z náhledu se neodesílá/);
  const tagged = params(href);
  for (const key of ["utm_campaign", "gclid", "fbclid"]) tagged.set(key, "private-tag");
  assert.deepEqual(photoFields(tagged), brief);
});

test("example pictures never carry over an illustration, crop or PPI into the request", () => {
  const example = { ...order, count: "1", original: false };
  assert.equal(photoInquiryUrl(example), "/kontakt?sluzba=tisk-fotoobrazu&sirka=80&vyska=60&pocet=1#poptavka");
  const single = fields(example);
  assert.equal(single.pocet, "1");
  assert.equal(single.rozmer, "80 × 60 cm");
  assert.doesNotMatch(single.description, /série|PPI|%|výřez/i);
  const stale = params(photoInquiryUrl({ ...order, count: "1" }));
  stale.delete("original");
  assert.deepEqual(photoFields(stale), single);
  stale.set("original", "true");
  assert.deepEqual(photoFields(stale), single);
});

test("the selected finish follows the print without changing the source crop or dimensions", () => {
  for (const [finish, name] of [["na-ramu", "Plátno na rámu"], ["do-ramu", "Fotka do rámu"]]) {
    for (const original of [true, false]) {
      const current = { ...order, finish, original, count: original ? "3" : "1" };
      const href = photoInquiryUrl(current);
      assert.equal(params(href).get("provedeni"), finish);
      assert.equal(temaListy(page, href).href, href);
      const brief = fields(current);
      assert.equal(brief.description, fields({ ...current, finish: undefined }).description.replace("\n", "\n" + name + ".\n"));
      assert.equal(brief.rozmer, "80 × 60 cm");
      assert.equal(brief.pocet, current.count);
    }
  }
  const query = params(photoInquiryUrl({ ...order, finish: "na-ramu" }));
  query.append("provedeni", "do-ramu");
  assert.equal(photoFields(query), null);
  for (const invalid of ["", "constructor", "ram", "do-ramu&x=0"]) {
    query.set("provedeni", invalid);
    assert.equal(photoFields(query), null);
    assert.equal(photoInquiryUrl({ ...order, finish: invalid }), photoInquiryUrl(order));
  }
  assert.equal(photoInquiryUrl({ ...order, finish: ["do-ramu"] }), photoInquiryUrl(order));
});

test("the complete format and quantity must be valid integers within the preview range", () => {
  assert.equal(photoCm("10"), 10);
  assert.equal(photoCm("200"), 200);
  assert.equal(photoCount("1"), 1);
  assert.equal(photoCount("9999"), 9999);
  const largest = fields({ ...order, width: "200", height: "10", count: "9999" });
  assert.equal(largest.rozmer, "200 × 10 cm");
  assert.equal(largest.pocet, "9999");
  for (const [field, key] of [["width", "sirka"], ["height", "vyska"], ["count", "pocet"]]) {
    const invalid = ["", "0", "-1", "+50", "1e2", "40.5", "10,1", "25 cm", " 50", "100\n", "42&x=5", "10000", "constructor"];
    if (key !== "pocet") invalid.push("9", "201");
    for (const value of invalid) {
      assert.equal(photoInquiryUrl({ ...order, [field]: value }), generic);
      const query = params(photoInquiryUrl(order));
      query.set(key, value);
      assert.deepEqual(photoFields(query), fields(null));
    }
    for (const value of [null, 100, undefined, ["80"]]) assert.equal(photoInquiryUrl({ ...order, [field]: value }), generic);
  }
});

test("incomplete or manipulated crops never imply a verified resolution", () => {
  for (const zoom of [100, 250]) assert.match(fields({ ...order, zoom }).description, new RegExp("přiblížení " + zoom + " %"));
  const formatOnly = fields({ ...order, original: false });
  for (const [field, key, value] of [["cropX", "x", -1], ["cropY", "y", 101], ["zoom", "zoom", 99], ["zoom", "zoom", 251], ["zoom", "zoom", 114.2]]) {
    assert.deepEqual(fields({ ...order, [field]: value }), formatOnly);
    const query = params(photoInquiryUrl(order));
    query.set(key, String(value));
    assert.deepEqual(photoFields(query), formatOnly);
    query.delete(key);
    assert.deepEqual(photoFields(query), formatOnly);
  }
  for (const ppi of [null, 0, -3, NaN, Infinity, "123", 100000]) {
    assert.equal(params(photoInquiryUrl({ ...order, ppi })).has("ppi"), false);
    const query = params(photoInquiryUrl(order));
    query.set("ppi", String(ppi) + "px");
    assert.doesNotMatch(photoFields(query).description, /PPI/);
  }
});

test("duplicate keys, foreign products and different service slugs cannot change a photo order", () => {
  const base = params(photoInquiryUrl(order));
  assert.equal(wallpaperFields(base), null);
  assert.equal(outdoorFields(base), null);
  assert.equal(interiorWrapFields(base), null);
  for (const key of [...base.keys(), "produkt", "predmety", "realizace", "vyber", "papir", "motiv", "folie", "misto", "web", "nosic", "odkaz", "file"]) {
    const query = new URLSearchParams(base);
    query.append(key, query.get(key) ?? "x");
    assert.equal(photoFields(query), null);
  }
  for (const slug of ["tapety", "plakaty", "interierove-polepy", "orientacni-systemy", "webdesign", "tisk-fotoobrazu-2"]) {
    const query = new URLSearchParams(base);
    query.set("sluzba", slug);
    assert.equal(photoFields(query), null);
    assert.equal(temaListy(page, "/kontakt?" + query + "#poptavka").href, generic);
  }
});
