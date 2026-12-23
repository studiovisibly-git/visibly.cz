import assert from "node:assert/strict";
import test from "node:test";
import { flyerFields, flyerFormats, flyerOrder, flyerPaperHref, flyerPapers } from "./flyer-order.ts";
import { POPTAVKA_FIELD_LIMITS, poptavkaUrl, temaListy, tematStranky } from "./poptavka.ts";

const params = href => new URL(href, "https://www.visibly.cz").searchParams;
const path = "/tisk/letaky";
const example = ["297", "210", "500", "1000", "matny", "2", "z"];

test("flyers preserve the open sheet dimensions and the direction of print", () => {
  for (const [format, [a, b]] of Object.entries(flyerFormats)) {
    for (const [w, h] of [[a, b], [b, a]]) {
      const order = flyerOrder(String(w), String(h), "1", "", undefined, "1", "bez");
      assert.equal(order.format, format);
      assert.equal(order.compare, null);
      assert.deepEqual(flyerFields(params(order.href)), {
        description: "Jednostranný tisk. Bez skladu.\n",
        rozmer: `${format} (${w} × ${h} mm)`,
        pocet: "1",
      });
    }
  }
  const custom = flyerOrder("100", "210", "25", "", "lesk", "2", "bez");
  assert.equal(custom.format, null);
  assert.equal(flyerFields(params(custom.href)).rozmer, "100 × 210 mm");
});

test("the inquiry compares two separate runs of the same folded flyer", () => {
  const order = flyerOrder(...example);
  assert.deepEqual(order, {
    w: 297, h: 210, count: 500, compare: 1000, format: "A4", size: "A4 (297 × 210 mm)",
    href: "/kontakt?sluzba=letaky&sirka=297&vyska=210&pocet=500&porovnat=1000&papir=matny&strany=2&sklad=z#poptavka",
  });
  for (const [fold, name] of [["pul", "Přehyb na polovinu"], ["z", "Sklad do Z (harmonika)"], ["c", "Sklad do C (zavinutí)"]]) {
    const query = params(order.href);
    query.set("sklad", fold);
    assert.deepEqual(flyerFields(query), {
      description: `Oboustranný tisk. ${name} podél výšky listu. Rozměr je před složením.\nPapír: Matná křída\n`,
      rozmer: "A4 (297 × 210 mm)", pocet: "Porovnat 500 a 1000 ks",
    });
  }
});

test("the paper alone can be passed without adding an example size or quantity", () => {
  assert.deepEqual(flyerFields(params(poptavkaUrl("letaky"))), { description: "", rozmer: "", pocet: "" });
  for (const [paper, title] of Object.entries(flyerPapers)) {
    const href = flyerPaperHref(paper);
    assert.equal(href, `/kontakt?sluzba=letaky&papir=${paper}#poptavka`);
    assert.deepEqual(flyerFields(params(href)), { description: `Papír: ${title}\n`, rozmer: "", pocet: "" });
    assert.equal(temaListy(path, href).href, href);
    assert.match(temaListy(path, href).hint, /papír/i);
  }
  assert.equal(flyerPaperHref("constructor"), poptavkaUrl("letaky"));
});

test("flyers require positive whole measurements, distinct counts and known print options", () => {
  const fields = flyerFields(params(flyerOrder("99999", "99999", "999999", "999998", "ofset", "2", "c").href));
  assert.ok(fields.rozmer.length <= POPTAVKA_FIELD_LIMITS.rozmer);
  assert.ok(fields.pocet.length <= POPTAVKA_FIELD_LIMITS.pocet);
  for (const invalid of ["0", "-1", " 12", "1.5", "1,5", "2e3", "1000000", "1&produkt=cizi"]) {
    for (const field of [0, 1, 2, 3]) assert.equal(flyerOrder(...example.with(field, invalid)), null);
  }
  for (const field of [0, 1]) assert.equal(flyerOrder(...example.with(field, "100000")), null);
  assert.equal(flyerOrder(...example.with(3, "0500")), null);
  for (const invalid of ["", "constructor", "__proto__", "2&sklad=c"]) {
    for (const field of [4, 5, 6]) assert.equal(flyerOrder(...example.with(field, invalid)), null);
  }
});

test("partial, duplicated or unrelated flyer options never prefill the contact form", () => {
  const { href } = flyerOrder(...example);
  for (const name of params(href).keys()) {
    const query = params(href);
    query.append(name, query.get(name));
    assert.equal(flyerFields(query), null);
    query.set(name, "");
    assert.equal(flyerFields(query), null);
    query.delete(name);
    if (name !== "porovnat" && name !== "papir") assert.equal(flyerFields(query), null);
  }
  for (const key of ["produkt", "vyber", "realizace", "sluzba"]) {
    const query = params(href);
    query.set(key, "plakaty");
    assert.equal(flyerFields(query), null);
  }
});

test("the header and sticky inquiry preserve print options only for flyers", () => {
  const { href } = flyerOrder(...example);
  assert.deepEqual(tematStranky(path), { label: "Nacenit letáky", slug: "letaky" });
  assert.equal(temaListy(path, null).photo, "/images/letaky/serie.webp");
  assert.equal(temaListy(path, href).href, href);
  assert.equal(temaListy("/tisk/plakaty", href).href, poptavkaUrl("plakaty"));
  assert.equal(temaListy(path, "/kontakt?sluzba=plakaty&papir=matny#poptavka").href, poptavkaUrl("letaky"));
  assert.equal(temaListy("/kontakt", href).href, "#poptavka");
});
