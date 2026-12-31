import assert from "node:assert/strict";
import test from "node:test";
import { SIGN_SLUG, signFields, signInquiryUrl, signPlan } from "./sign-order.ts";
import { OBLASTI, oblastSluzby, poptavkaUrl, temaListy, tematStranky } from "./poptavka.ts";

const path = `/reklama/${SIGN_SLUG}`;
const generic = "/kontakt?sluzba=reklamni-cedule#poptavka";
const empty = { material: null, mount: null, width: "", height: "", distance: null };
const order = { material: "dibond", mount: "ano", width: "200", height: "100", distance: 15 };
const params = href => new URL(href, "https://www.visibly.cz").searchParams;

test("the generic sign inquiry leaves all options blank and explains the useful site details", () => {
  assert.equal(tematStranky(path).slug, SIGN_SLUG);
  assert.equal(temaListy(path, null).href, generic);
  assert.equal(oblastSluzby(SIGN_SLUG, "reklama"), OBLASTI.reklama);
  assert.equal(signInquiryUrl(null), generic);
  assert.equal(signInquiryUrl(empty), generic);
  const fields = signFields(params(generic));
  assert.equal(fields.description, "");
  assert.equal(fields.rozmer, "");
  assert.equal(fields.pocet, "");
  assert.match(fields.hint, /město.*podklad.*výšku montáže/);
  assert.match(fields.files, /odkaz na fotku.*potvrzovací e-mail/);
});

test("the header and floating action preserve the sign choices only on their own page", () => {
  const href = signInquiryUrl(order);
  assert.equal(href, "/kontakt?sluzba=reklamni-cedule&material=dibond&montaz=ano&sirka=200&vyska=100&vzdalenost=15#poptavka");
  assert.equal(temaListy(path, href).href, href);
  assert.equal(temaListy("/reklama/svetelna-reklama", href).href, poptavkaUrl("svetelna-reklama"));
  assert.equal(temaListy("/navrh-loga-a-vizualni-identity", href).href, poptavkaUrl("navrh-loga-a-vizualni-identity"));
  assert.equal(temaListy("/kontakt", href).href, "#poptavka");
  assert.equal(temaListy(path, "/kontakt?sluzba=svetelna-reklama&svetlo=box#poptavka").href, generic);
  const fields = signFields(params(href));
  assert.equal(fields.rozmer, "200 × 100 cm");
  assert.equal(fields.description, "Materiál: Dibond\nMontáž: ano\nČitelnost ze vzdálenosti 15 m\n");
});

test("each option can be chosen independently, including the minimum and maximum distances", () => {
  for (const [choice, query, description] of [
    [{ material: "pvc" }, "material=pvc", "Materiál: PVC"],
    [{ material: "plexi" }, "material=plexi", "Materiál: Plexisklo"],
    [{ mount: "ne" }, "montaz=ne", "Montáž: ne"],
    [{ distance: 3 }, "vzdalenost=3", "Čitelnost ze vzdálenosti 3 m"],
    [{ distance: 40 }, "vzdalenost=40", "Čitelnost ze vzdálenosti 40 m"],
    [{ width: "1", height: "9999" }, "sirka=1&vyska=9999", ""],
  ]) {
    const href = signInquiryUrl({ ...empty, ...choice });
    assert.equal(href, `/kontakt?sluzba=reklamni-cedule&${query}#poptavka`);
    assert.equal(temaListy(path, href).href, href);
    const fields = signFields(params(href));
    assert.equal(fields.description.trim(), description);
    assert.equal(fields.rozmer, choice.width ? "1 × 9999 cm" : "");
  }
});

test("invalid or partial dimensions are omitted as a pair, without losing the other options", () => {
  const expected = signInquiryUrl({ ...order, width: "", height: "" });
  for (const value of ["", "0", "0000", "10000", "-3", "1.5", "1,5", "2e2", "20 cm", "20\n"]) {
    for (const [field, key] of [["width", "sirka"], ["height", "vyska"]]) {
      assert.equal(signInquiryUrl({ ...order, [field]: value }), expected);
      const query = params(signInquiryUrl(order));
      if (value) query.set(key, value);
      else query.delete(key);
      assert.deepEqual(signFields(query), signFields(params(expected)));
    }
  }
});

test("malformed and duplicated options cannot insert text, values or duplicate dimensions", () => {
  for (const distance of [2, 41, 3.5, Infinity, NaN, "15"]) {
    assert.equal(signInquiryUrl({ ...empty, distance }), generic);
  }
  for (const material of ["__proto__", "constructor", "dibond\ntext", "wood"]) {
    assert.equal(signInquiryUrl({ ...empty, material, mount: "maybe" }), generic);
    const query = params(generic);
    query.set("material", material);
    query.set("montaz", "maybe");
    for (const distance of ["2", "41", "3.5", "3e1", "+10", "10 m"]) {
      query.set("vzdalenost", distance);
      assert.equal(signFields(query).description, "");
    }
  }
  for (const key of ["material", "montaz", "sirka", "vyska", "vzdalenost"]) {
    const query = params(signInquiryUrl(order));
    query.append(key, query.get(key));
    const fields = signFields(query);
    query.delete(key);
    assert.deepEqual(fields, signFields(query));
  }
});

test("another service, conflicting selections and duplicate service names cannot prefill a sign", () => {
  assert.equal(signFields(params(poptavkaUrl("svetelna-reklama"))), null);
  for (const key of ["sluzba", "produkt", "vyber", "realizace", "misto", "polep", "rozsah", "zadani", "pouziti", "svetlo", "kalkulacka"]) {
    const query = params(signInquiryUrl(order));
    query.append(key, query.get(key) ?? "1");
    assert.equal(signFields(query), null);
  }
});

test("sign form does not turn a partial or out-of-range pair into a dimensionless quote", () => {
  assert.equal(signPlan(empty).href, generic);
  assert.equal(signPlan(order).href, signInquiryUrl(order));
  assert.equal(signPlan(order).size.size, "200 × 100 cm");
  for (const value of ["", "0", "10000", "1234,5", "1.5", "-2"]) {
    assert.deepEqual(signPlan({ ...order, width: value }), { href: null, size: null, invalidWidth: true, invalidHeight: false });
    assert.deepEqual(signPlan({ ...order, height: value }), { href: null, size: null, invalidWidth: false, invalidHeight: true });
  }
});
