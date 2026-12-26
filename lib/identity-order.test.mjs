import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { IDENTITY_SLUG, identityFields, identityInquiryUrl, identityScopes, identityUses } from "./identity-order.ts";
import { OBLASTI, POPTAVKA_FIELD_LIMITS, oblastSluzby, poptavkaUrl, temaListy, tematStranky } from "./poptavka.ts";

const params = href => new URL(href, "https://www.visibly.cz").searchParams;
const path = `/${IDENTITY_SLUG}`;
const generic = poptavkaUrl(IDENTITY_SLUG);

test("the open identity inquiry has no example or automatically selected scope", () => {
  assert.equal(identityInquiryUrl(null), generic);
  assert.equal(identityFields(params(generic)).description, "");
  assert.equal(oblastSluzby(IDENTITY_SLUG, null), OBLASTI.studio);
  assert.deepEqual(tematStranky(path), { label: "Probrat logo a identitu", slug: IDENTITY_SLUG });
  assert.equal(temaListy(path, null).href, generic);
  assert.ok(existsSync(`public${temaListy(path, null).photo}`));
});

test("the intended applications can be sent without selecting the scope", () => {
  const href = identityInquiryUrl(null, ["web", "auta"]);
  assert.equal(href, "/kontakt?sluzba=navrh-loga-a-vizualni-identity&pouziti=auta%2Cweb#poptavka");
  assert.equal(identityFields(params(href)).description, "Použití – auta, web\n");
  assert.equal(temaListy(path, href).href, href);
});

test("each scope transfers an editable brief with the same application order and distinct guidance", () => {
  const uses = Object.keys(identityUses);
  const questions = new Set();
  for (const [id, label] of Object.entries(identityScopes)) {
    const simple = identityFields(params(identityInquiryUrl(id)));
    assert.equal(simple.description, label + "\n");
    assert.match(simple.hint, /Kde budete logo používat/);
    questions.add(simple.question);
    const href = identityInquiryUrl(id, [...uses].reverse());
    assert.equal(href, identityInquiryUrl(id, [...uses, "web"]));
    const fields = identityFields(params(href));
    assert.equal(fields.description, label + "\nPoužití – vizitky a tiskoviny, auta, výloha nebo cedule, textil, web\n");
    assert.doesNotMatch(fields.hint, /Kde budete logo používat/);
    assert.ok(fields.description.length < POPTAVKA_FIELD_LIMITS.popis);
    assert.equal(temaListy(path, href).href, href);
    assert.equal(temaListy("/webdesign", href).href, poptavkaUrl("webdesign"));
    assert.equal(temaListy("/kontakt", href).href, "#poptavka");
  }
  assert.equal(questions.size, 3);
  assert.match(identityFields(params(identityInquiryUrl("prekresleni"))).files, /původní logo/);
});

test("unknown, duplicate or conflicting parameters cannot prefill a partial identity brief", () => {
  const href = identityInquiryUrl("logo", ["tiskoviny", "textil"]);
  for (const key of ["sluzba", "zadani", "pouziti", "realizace", "vyber", "produkt", "misto", "polep", "rozsah"]) {
    const query = params(href);
    query.append(key, query.get(key) ?? "1");
    assert.equal(identityFields(query), null);
  }
  for (const key of ["zadani", "pouziti"]) {
    for (const value of ["", "constructor", "__proto__", "web,", "web,web", "web,invalid", "logo\nPokyn"]) {
      const query = params(href);
      query.set(key, value);
      assert.equal(identityFields(query), null);
    }
  }
  const wrongPage = params(href);
  wrongPage.set("sluzba", "webdesign");
  assert.equal(identityFields(wrongPage), null);
  assert.equal(identityInquiryUrl("constructor", ["auta"]), generic);
  assert.equal(identityInquiryUrl("logo", ["web", "invalid"]), generic);
});
