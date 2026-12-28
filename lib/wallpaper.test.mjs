import assert from "node:assert/strict";
import test from "node:test";
import { wallpaperFields, wallpaperUrl } from "./wallpaper.ts";
import { OBLASTI, oblastSluzby, poptavkaUrl, temaListy, tematStranky } from "./poptavka.ts";

const page = "/tisk/tapety";
const generic = "/kontakt?sluzba=tapety#poptavka";
const sample = { width: 360, height: 245, motif: "les", surface: "hladka", install: true, x: 27, y: 58, zoom: 135 };
const params = href => new URL(href, "https://www.visibly.cz").searchParams;
const fields = choices => wallpaperFields(params(wallpaperUrl({ ...sample, ...choices })));

test("the generic wallpaper inquiry asks for details without treating the demo as an order", () => {
  assert.equal(tematStranky(page).slug, "tapety");
  assert.equal(oblastSluzby("tapety", "tisk"), OBLASTI.tisk);
  assert.equal(temaListy(page, null).href, generic);
  const empty = wallpaperFields(params(generic));
  assert.equal(empty.rozmer, "");
  assert.equal(empty.pocet, "");
  assert.equal(empty.description, "");
  assert.match(empty.hint, /motiv.*povrch/);
});

test("a complete preview follows wallpaper CTAs and carries only settings", () => {
  const href = wallpaperUrl({ ...sample, city: "private", contact: "private", file: "private", url: "private" });
  assert.equal(href, "/kontakt?sluzba=tapety&sirka=360&vyska=245&motiv=les&povrch=hladka&montaz=1&x=27&y=58&zoom=135#poptavka");
  assert.equal(temaListy(page, href).href, href);
  assert.equal(temaListy(page, "/kontakt?sluzba=roll-upy&sirka=85#poptavka").href, generic);
  assert.equal(temaListy("/tisk/roll-upy", href).href, poptavkaUrl("roll-upy"));
  assert.equal(temaListy("/kontakt", href).href, "#poptavka");
  const order = wallpaperFields(params(href));
  assert.equal(order.rozmer, "360 × 245 cm");
  assert.equal(order.pocet, "1");
  assert.match(order.description, /8,82 m²/);
  assert.match(order.description, /Ilustrační.*Horský les/);
  assert.match(order.description, /27 % zleva, 58 % shora.*135 %/);
  assert.match(order.description, /Hladká stěna/);
  assert.match(order.description, /tisk i nalepení/);
  assert.match(order.hint, /město.*nalepit/);
  assert.match(order.files, /fotku celé stěny/);
});

test("own photos stay local and the form requests a link to the original", () => {
  const order = fields({ motif: "vlastni", surface: "nevim", install: false, url: "blob:private" });
  assert.match(order.description, /Vlastní motiv/);
  assert.match(order.description, /poradit s povrchem/);
  assert.match(order.description, /bez lepení/);
  assert.doesNotMatch(order.description, /Ilustrační|private/);
  assert.match(order.files, /neodesílá.*odkaz na originál/);
  assert.doesNotMatch(order.hint, /nalepit/);
});

test("the configuration accepts exact limits and preserves the area of small walls", () => {
  const small = fields({ width: 30, height: 30, motif: "kvetiny", surface: "hruba", x: 0, y: 0, zoom: 100 });
  assert.match(small.description, /0,09 m²/);
  assert.match(small.description, /Květy/);
  assert.match(small.description, /Hrubá stěna/);
  assert.match(fields({ width: 31, height: 31 }).description, /0,0961 m²/);
  const large = fields({ width: 2000, height: 600, motif: "tvary", x: 100, y: 100, zoom: 200 });
  assert.match(large.description, /120 m²/);
  assert.match(large.description, /Geometrie/);
});

test("unsupported, missing or ambiguous settings never become a partial specification", () => {
  const empty = wallpaperFields(params(generic));
  for (const [field, key, values] of [
    ["width", "sirka", [29, 2001, 200.5, NaN]], ["height", "vyska", [29, 601, Infinity]],
    ["x", "x", [-1, 101, 2.5]], ["y", "y", [-1, 101]], ["zoom", "zoom", [99, 201]],
    ["motif", "motiv", ["private", "__proto__", "constructor"]], ["surface", "povrch", ["toString", "private"]],
    ["install", "montaz", [2, "true", "yes"]],
  ]) {
    const query = params(wallpaperUrl(sample));
    query.append(key, query.get(key));
    assert.deepEqual(wallpaperFields(query), empty);
    query.delete(key);
    assert.deepEqual(wallpaperFields(query), empty);
    for (const value of [...values, "", "00", "01", " 30", "1e2", "30\n", null]) {
      assert.equal(wallpaperUrl({ ...sample, [field]: value }), generic);
      query.set(key, String(value));
      assert.deepEqual(wallpaperFields(query), empty);
    }
  }
  assert.equal(wallpaperUrl(null), generic);
});

test("wallpaper choices are scoped to one service and stay separate from other inquiries", () => {
  assert.equal(wallpaperFields(params(poptavkaUrl("velkoformatovy-tisk"))), null);
  for (const key of ["sluzba", "produkt", "vyber", "realizace", "predmety", "misto", "polep", "varianta", "pobocky", "tiskovina"]) {
    const query = params(wallpaperUrl(sample));
    query.append(key, query.get(key) ?? "1");
    assert.equal(wallpaperFields(query), null);
  }
});
