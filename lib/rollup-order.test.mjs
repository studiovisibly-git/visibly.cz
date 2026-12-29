import assert from "node:assert/strict";
import test from "node:test";
import { ROLLUP_SLUG, rollupPlan, rollupCount, rollupDate, rollupFields, rollupInquiryUrl, rollupSidesAllowed } from "./rollup-order.ts";
import { OBLASTI, oblastSluzby, poptavkaUrl, temaListy, tematStranky } from "./poptavka.ts";

const page = "/tisk/roll-upy";
const generic = "/kontakt?sluzba=roll-upy#poptavka";
const empty = { variant: null, width: null, sides: null, quantity: "", artwork: null, date: "", delivery: null };
const full = { variant: "nova", width: "100", sides: "obe", quantity: "3", artwork: "navrh", date: "2027-04-15", delivery: "ostrava" };
const params = href => new URL(href, "https://www.visibly.cz").searchParams;
const fields = choices => rollupFields(params(rollupInquiryUrl({ ...empty, ...choices })));

test("the roll-up demonstration leaves the inquiry empty until the visitor chooses an option", () => {
  assert.deepEqual(tematStranky(page), { slug: ROLLUP_SLUG, label: "Poptat roll-up" });
  assert.equal(oblastSluzby(ROLLUP_SLUG, "tisk"), OBLASTI.tisk);
  assert.equal(temaListy(page, null).href, generic);
  assert.equal(rollupInquiryUrl(null), generic);
  assert.equal(rollupInquiryUrl(empty), generic);
  const result = fields(empty);
  assert.equal(result.description, "");
  assert.equal(result.rozmer, "");
  assert.equal(result.pocet, "");
  assert.match(result.hint, /novou sestavu.*výměnu grafiky/);
});

test("new roll-up orders transfer only requested options, keeping the event separate from the handover deadline", () => {
  const href = rollupInquiryUrl({ ...full, price: "private", artworkUrl: "private", contact: "private" });
  assert.equal(href, "/kontakt?sluzba=roll-upy&varianta=nova&sirka=100&strany=obe&pocet=3&grafika=navrh&akce=2027-04-15&predani=ostrava#poptavka");
  assert.equal(temaListy(page, href).href, href);
  const result = rollupFields(params(href));
  assert.equal(result.rozmer, "šířka 100 cm");
  assert.equal(result.pocet, "3");
  assert.equal(result.description, "Nová sestava s tiskem.\nOboustranný roll-up.\nProsím o návrh grafiky.\nDatum akce – 15. 04. 2027.\nMísto předání – Ostrava.\n");
  assert.equal(result.termin, undefined);
  assert.doesNotMatch(result.hint, /obec/);
  assert.match(result.files, /logo/);
  const query = params(href);
  query.set("termin", "2027-05-01");
  assert.deepEqual(rollupFields(query), result);
});

test("a replacement asks for the existing cassette without assuming its printable height", () => {
  const result = fields({ variant: "vymena", width: "85", sides: "jedna", artwork: "vlastni", delivery: "opava" });
  assert.equal(result.description, "Výměna grafiky ve vlastní kazetě.\nJednostranný roll-up.\nMám vlastní podklady.\nMísto předání – Opava.\n");
  assert.equal(result.rozmer, "šířka 85 cm");
  assert.equal(result.pocet, "");
  assert.match(result.hint, /ověříme/);
  assert.match(result.files, /kazetu.*horní lištu/);
  for (const width of ["jina", "nevim"]) {
    assert.equal(fields({ width }).rozmer, "");
    assert.match(fields({ width }).description, /šíř/);
  }
  for (const delivery of ["kraj", "jinde"]) assert.match(fields({ delivery }).hint, /obec/);
});

test("wide new kits reject two sides in both directions while replacements stay subject to review", () => {
  for (const width of ["120", "150"]) {
    assert.equal(rollupSidesAllowed("nova", width, "obe"), false);
    assert.equal(rollupSidesAllowed("nova", width, "jedna"), true);
    assert.equal(rollupSidesAllowed("vymena", width, "obe"), true);
    const query = params(rollupInquiryUrl({ ...full, width }));
    assert.equal(query.has("strany"), false);
    query.set("strany", "obe");
    const result = rollupFields(query);
    assert.doesNotMatch(result.description, /Oboustranný|Jednostranný/);
    assert.equal(result.rozmer, `šířka ${width} cm`);
    assert.match(result.hint, /jednostrannou/);
    assert.match(fields({ ...full, width, sides: "jedna" }).description, /Jednostranný/);
    assert.match(fields({ ...full, width, variant: "vymena" }).description, /Oboustranný/);
  }
});

test("quantity and event date preserve valid integers and calendar dates", () => {
  assert.equal(rollupCount("999999"), 999999);
  assert.equal(fields({ quantity: "000017" }).pocet, "17");
  for (const quantity of ["", "0", "000", 1, "1000000", "-1", "+9", "2e3", "12 ks", "20\n", "5,2", "1.5", " 6"]) {
    assert.equal(rollupCount(quantity), null);
    assert.equal(rollupInquiryUrl({ ...empty, quantity }), generic);
  }
  assert.equal(rollupDate("2028-02-29"), "29. 02. 2028");
  for (const date of ["2027-02-29", "2100-02-29", "2027-04-31", "2027-13-01", "0000-01-01", "2027-1-2", "2027-05-04T00:00:00Z"]) {
    assert.equal(rollupDate(date), null);
    assert.equal(rollupInquiryUrl({ ...empty, date }), generic);
    const query = params(rollupInquiryUrl(full));
    query.set("akce", date);
    assert.deepEqual(rollupFields(query), fields({ ...full, date: "" }));
  }
});

test("roll-up fields ignore invalid or ambiguous individual choices", () => {
  const keys = ["varianta", "sirka", "strany", "pocet", "grafika", "akce", "predani"];
  for (const value of ["__proto__", "constructor", "obe\ntext", "invalid"]) {
    const query = params(generic);
    for (const key of keys) query.set(key, value);
    assert.deepEqual(rollupFields(query), fields(empty));
    assert.equal(rollupInquiryUrl(Object.fromEntries(Object.keys(empty).map(key => [key, value]))), generic);
  }
  for (const key of keys) {
    const query = params(rollupInquiryUrl(full));
    query.append(key, query.get(key));
    const result = rollupFields(query);
    query.delete(key);
    assert.deepEqual(result, rollupFields(query));
  }
});

test("roll-up inquiries stay separate from projects, other print products and catalog choices", () => {
  const href = rollupInquiryUrl(full);
  assert.equal(temaListy(page, "/kontakt?sluzba=plakaty&sirka=85#poptavka").href, generic);
  assert.equal(temaListy("/tisk/pos-materialy", href).href, poptavkaUrl("pos-materialy"));
  assert.equal(temaListy("/kontakt", href).href, "#poptavka");
  assert.equal(rollupFields(params(poptavkaUrl("velkoformatovy-tisk"))), null);
  for (const key of ["sluzba", "produkt", "vyber", "predmety", "realizace", "misto", "polep", "rozsah", "zadani",
    "pouziti", "svetlo", "kalkulacka", "tiskovina", "papir", "pobocky", "darek", "prilezitost"]) {
    const query = params(href);
    query.append(key, query.get(key) ?? "1");
    assert.equal(rollupFields(query), null);
  }
});

test("the planner keeps optional blanks but blocks a partial inquiry for an invalid count or date", () => {
  const today = "2027-04-15";
  assert.equal(rollupPlan(empty, today).link, generic);
  assert.equal(rollupPlan(full, today).link, rollupInquiryUrl(full));
  assert.equal(rollupPlan({ ...full, date: "", quantity: "" }, today).link,
    rollupInquiryUrl({ ...full, date: "", quantity: "" }));
  for (const quantity of ["0", "1,5", "1e2", "1000000"]) {
    const plan = rollupPlan({ ...full, quantity }, today);
    assert.equal(plan.link, null);
    assert.ok(plan.invalidCount);
    assert.ok(!plan.invalidDate);
  }
  for (const date of ["2027-04-14", "2027-06-31", "2028-02-30", "2028-"]) {
    const plan = rollupPlan({ ...full, date }, today);
    assert.equal(plan.link, null);
    assert.ok(plan.invalidDate);
    assert.ok(!plan.invalidCount);
  }
  assert.equal(rollupPlan({ ...full, date: "" }, today, true).link, null);
  assert.equal(rollupPlan(full, "2027-04-16").link, null);
  assert.match(rollupPlan({ ...full, date: "2028-02-29" }, today).link, /akce=2028-02-29/);
});
