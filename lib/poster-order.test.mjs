import assert from "node:assert/strict";
import test from "node:test";
import { POPTAVKA_FIELD_LIMITS, poptavkaUrl, temaListy, tematStranky } from "./poptavka.ts";
import { finishingBrief, finishingHref, readFinishing } from "./finishing-order.ts";
import { maxPosterItems, posterBatch, posterFields, posterFormats, posterItem, posterOrder, posterPaperHref, posterPapers, readPosterSize } from "./poster-order.ts";

const params = href => new URL(href, "https://www.visibly.cz").searchParams;

test("poster formats work in both orientations without swapping the customer's dimensions", () => {
  for (const [format, [a, b]] of Object.entries(posterFormats)) {
    for (const [w, h] of [[a, b], [b, a]]) {
      const order = posterOrder(String(w), String(h), "1");
      assert.equal(order.format, format);
      assert.equal(order.compare, null);
      const mm = `${w} × ${h} mm`;
      assert.deepEqual(posterFields(params(order.href)), {
        description: "",
        rozmer: format === "50 × 70" ? mm : `${format} (${mm})`,
        pocet: "1",
      });
    }
  }
  assert.equal(posterOrder("500", "707", "1").format, "B2");
  assert.equal(posterOrder("500", "700", "1").format, "50 × 70");
  assert.equal(posterOrder("500", "705", "1").format, null);
  assert.equal(posterOrder("705", "500", "1", "").size, "705 × 500 mm");
});

test("the second print quantity is a comparison, never a sum or a replacement", () => {
  const order = posterOrder("594", "420", "100", "1");
  assert.deepEqual(order, {
    w: 594, h: 420, count: 100, compare: 1, format: "A2", size: "A2 (594 × 420 mm)",
    href: "/kontakt?sluzba=plakaty&sirka=594&vyska=420&pocet=100&porovnat=1#poptavka",
  });
  assert.deepEqual(posterFields(params(order.href)), { description: "", rozmer: order.size, pocet: "Porovnat 100 a 1 ks" });
  const single = posterOrder("297", "420", "1");
  assert.equal(single.href, "/kontakt?sluzba=plakaty&sirka=297&vyska=420&pocet=1#poptavka");
  assert.equal(posterOrder("297", "420", "1", "01"), null);
});

test("only positive whole millimetres and piece counts reach the contact fields", () => {
  const max = posterOrder("99999", "99999", "999999", "999998");
  const fields = posterFields(params(max.href));
  assert.ok(fields.rozmer.length <= POPTAVKA_FIELD_LIMITS.rozmer);
  assert.ok(fields.pocet.length <= POPTAVKA_FIELD_LIMITS.pocet);
  assert.deepEqual(posterFields(params(posterOrder("1", "1", "1").href)), { description: "", rozmer: "1 × 1 mm", pocet: "1" });
  for (const invalid of ["", "0", "00", "-1", "+1", "1.2", "1,5", "1e2", " 42", "1 mm", "1&produkt=foo"]) {
    assert.equal(posterOrder(invalid, "420", "10"), null);
    assert.equal(posterOrder("297", invalid, "10"), null);
    assert.equal(posterOrder("297", "420", invalid), null);
    if (invalid) assert.equal(posterOrder("297", "420", "10", invalid), null);
  }
  assert.equal(posterOrder("100000", "1", "1"), null);
  assert.equal(posterOrder("1", "100000", "1"), null);
  assert.equal(posterOrder("1", "1", "1000000"), null);
  assert.equal(posterOrder("1", "1", "1", "1000000"), null);
});

test("poster links from unrelated sources, partial orders and ambiguous parameters never prefill", () => {
  assert.deepEqual(posterFields(params(poptavkaUrl("plakaty"))), { description: "", rozmer: "", pocet: "" });
  const { href } = posterOrder("297", "420", "1", "100");
  for (const name of ["sluzba", "sirka", "vyska", "pocet", "porovnat"]) {
    const query = params(href);
    query.append(name, query.get(name));
    assert.equal(posterFields(query), null);
    query.set(name, "");
    assert.equal(posterFields(query), null);
    query.delete(name);
    if (name !== "porovnat") assert.equal(posterFields(query), null);
  }
  for (const key of ["produkt", "vyber", "realizace", "sluzba"]) {
    const query = params(href);
    query.set(key, "jina-sluzba");
    assert.equal(posterFields(query), null);
  }
  const query = params(href);
  query.set("porovnat", "1");
  assert.equal(posterFields(query), null);
});

test("a paper selection reaches the editable description alone or with a complete print order", () => {
  for (const [paper, title] of Object.entries(posterPapers)) {
    const description = `Papír: ${title}\n`;
    const href = posterPaperHref(paper);
    assert.equal(href, `/kontakt?sluzba=plakaty&papir=${paper}#poptavka`);
    assert.deepEqual(posterFields(params(href)), { description, rozmer: "", pocet: "" });
    const bar = temaListy("/tisk/plakaty", href);
    assert.equal(bar.href, href);
    assert.match(bar.hint, /papír/i);
    assert.equal(temaListy("/tisk/samolepky-a-folie", href).href, poptavkaUrl("samolepky-a-folie"));
    const one = posterOrder("500", "700", "1", "", paper);
    assert.deepEqual(posterFields(params(one.href)), { description, rozmer: one.size, pocet: "1" });
    const both = posterOrder("297", "420", "1", "200", paper);
    assert.equal(both.href, `/kontakt?sluzba=plakaty&sirka=297&vyska=420&pocet=1&porovnat=200&papir=${paper}#poptavka`);
    assert.deepEqual(posterFields(params(both.href)), { description, rozmer: both.size, pocet: "Porovnat 1 a 200 ks" });
    assert.equal(temaListy("/tisk/plakaty", both.href).href, both.href);
  }
});

test("only a single known paper from a poster inquiry can prefill the form", () => {
  for (const bad of ["", "constructor", "__proto__", "foto&papir=matny", "Papír na míru"]) {
    assert.equal(posterPaperHref(bad), poptavkaUrl("plakaty"));
    assert.equal(posterOrder("500", "700", "1", "", bad), null);
    const query = params(posterPaperHref("foto"));
    query.set("papir", bad);
    assert.equal(posterFields(query), null);
  }
  for (const name of ["papir", "sluzba", "produkt", "vyber", "realizace", "sirka", "porovnat"]) {
    const query = params(posterPaperHref("foto"));
    query.append(name, "matny");
    assert.equal(posterFields(query), null);
  }
  assert.equal(posterFields(new URLSearchParams("sluzba=tisk&papir=foto")), null);
});

test("the poster inquiry is carried only by the poster page", () => {
  const path = "/tisk/plakaty";
  const { href } = posterOrder("400", "600", "10", "20");
  assert.deepEqual(tematStranky(path), { label: "Nacenit plakáty", slug: "plakaty" });
  assert.equal(temaListy(path, null).photo, "/images/plakaty/serie.webp");
  assert.equal(temaListy(path, href).href, href);
  assert.equal(temaListy(path, "/kontakt?sluzba=bannery-a-plachty&sirka=400#poptavka").href, poptavkaUrl("plakaty"));
  assert.equal(temaListy("/tisk/bannery-a-plachty", href).href, poptavkaUrl("bannery-a-plachty"));
  assert.equal(temaListy("/kontakt", href).href, "#poptavka");
});

const first = posterItem({ width: "420", height: "594", pieces: "200", compare: "", paper: "vylep" });
const second = posterItem({ width: "707", height: "1000", pieces: "5", compare: "", paper: "matny" });

test("multiple posters retain their dimensions, quantities and separate paper choices in one inquiry", () => {
  const batch = posterBatch([first, second]);
  assert.equal(batch.total, 205);
  assert.deepEqual(posterFields(params(batch.href)), {
    rozmer: "A2 + B1", pocet: "205 ks celkem",
    description: "A2 (420 × 594 mm) – 200 ks, Plakátový papír na výlep\nB1 (707 × 1000 mm) – 5 ks, Silnější matný papír\n",
  });
  assert.equal(temaListy("/tisk/plakaty", batch.href).href, batch.href);
  assert.equal(posterBatch([second]).href, second.href);
  const qr = readFinishing(new URLSearchParams("qr=50"), "plakat");
  const query = params(finishingHref({ ...first, href: batch.href }, qr));
  assert.equal(posterFields(query).pocet, "205 ks celkem");
  assert.match(finishingBrief(query), /QR kód 50 × 50 mm/);
});

test("a comparison is associated with its own item and never added to the total", () => {
  const custom = posterItem({ width: "655", height: "400", pieces: "10", compare: "50" });
  for (const items of [[custom, first], [first, custom, second]]) {
    const batch = posterBatch(items);
    assert.equal(batch.total, null);
    const fields = posterFields(params(batch.href));
    assert.match(fields.pocet, /Porovnat/);
    assert.match(fields.description, /655 × 400 mm – porovnat 10 a 50 ks/);
    assert.match(fields.description, /A2 .* – 200 ks/);
    assert.equal(fields.description.trim().split("\n").length, items.length);
  }
});

test("reject incomplete, untrusted or oversized poster sets as a whole", () => {
  assert.equal(posterBatch([]), null);
  assert.equal(posterBatch([first, null]), null);
  assert.equal(posterFields(params("/kontakt?sluzba=plakaty&plakat=100,200,30,,")), null);
  for (const value of ["", "100,200", "100,200,30,,foto,extra", "100,200,0,,", "0,200,30,,", "100,-5,30,,",
    "100,200,30,30,", "100,200,30,,prototype", "100,200,30,,__proto__", "100,200,30,,matny\ntext"]) {
    const query = params(posterBatch([first, second]).href);
    query.append("plakat", value);
    assert.equal(posterFields(query), null);
  }
  const max = posterItem({ width: "99999", height: "99999", pieces: "999999", compare: "999998", paper: "vylep" });
  const items = Array(maxPosterItems).fill(max);
  const query = params(posterBatch(items).href);
  const fields = posterFields(query);
  assert.equal(fields.description.trim().split("\n").length, maxPosterItems);
  assert.ok(fields.description.length < POPTAVKA_FIELD_LIMITS.popis);
  assert.ok(fields.rozmer.length <= POPTAVKA_FIELD_LIMITS.rozmer);
  assert.ok(fields.pocet.length <= POPTAVKA_FIELD_LIMITS.pocet);
  query.append("plakat", "300,400,1,,");
  assert.equal(posterFields(query), null);
  assert.equal(posterBatch([...items, first]), null);
});

test("the large format calculator hands off whole mm and the number of copies together", () => {
  const read = query => readPosterSize(new URLSearchParams(query));
  const size = "sirka=594&vyska=420&pocet=200";
  const values = read(size);
  assert.deepEqual(values, { width: "594", height: "420", pieces: "200", compare: "" });
  assert.equal(posterItem(values).format, "A2");
  for (const bad of ["sirka=100&vyska=200", "sirka=1.5&vyska=200&pocet=10", "sirka=1&vyska=200&pocet=0",
    size + "&sirka=594", size + "&pocet=1", size + "&format=A2", size + "&sluzba=plakaty"]) {
    assert.equal(read(bad), null);
  }
});
