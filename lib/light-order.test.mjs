import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { LIGHT_SLUG, lightFields, lightInquiryUrl, lightKinds } from "./light-order.ts";
import { OBLASTI, oblastSluzby, poptavkaUrl, temaListy, tematStranky } from "./poptavka.ts";

const params = href => new URL(href, "https://www.visibly.cz").searchParams;
const path = `/reklama/${LIGHT_SLUG}`;
const generic = poptavkaUrl(LIGHT_SLUG);

test("the day and night preview does not preselect a sign", () => {
  assert.equal(lightInquiryUrl(null), "/kontakt?sluzba=svetelna-reklama#poptavka");
  assert.equal(lightFields(params(generic)).description, "");
  assert.equal(oblastSluzby(LIGHT_SLUG, "reklama"), OBLASTI.reklama);
  assert.deepEqual(tematStranky(path), { label: "Poptat světelnou reklamu", slug: LIGHT_SLUG });
  assert.equal(temaListy(path, null).href, generic);
  assert.ok(existsSync(`public${temaListy(path, null).photo}`));
});

test("each lighting choice survives the header, floating action and contact form", () => {
  for (const [id, label] of Object.entries(lightKinds)) {
    const href = lightInquiryUrl(id);
    assert.equal(href, `/kontakt?sluzba=svetelna-reklama&svetlo=${id}#poptavka`);
    assert.equal(temaListy(path, href).href, href);
    assert.equal(temaListy("/reklama/3d-loga", href).href, poptavkaUrl("3d-loga"));
    assert.equal(temaListy("/reklama-ostrava", href).href, poptavkaUrl("reklama-ostrava"));
    assert.equal(temaListy("/kontakt", href).href, "#poptavka");
    const fields = lightFields(params(href));
    assert.equal(fields.description, label + "\n");
    assert.match(fields.question, id === "box" ? /box/ : /písmena/);
  }
  assert.equal(temaListy(path, "/kontakt?sluzba=svetelna-reklama&zadani=logo#poptavka").href, generic);
});

test("installation and photo instructions are available even without a specific sign", () => {
  for (const id of [null, ...Object.keys(lightKinds)]) {
    const fields = lightFields(params(lightInquiryUrl(id)));
    assert.match(fields.hint, /město.*výšku.*podklad.*přívod elektřiny/);
    assert.match(fields.files, /ve dne.*po setmění.*odkaz.*potvrzovací e-mail/);
  }
});

test("unknown, duplicate or conflicting parameters cannot prefill a sign", () => {
  const href = lightInquiryUrl("box");
  for (const key of ["sluzba", "svetlo", "produkt", "vyber", "realizace", "misto", "polep", "rozsah", "zadani", "pouziti"]) {
    const query = params(href);
    query.append(key, query.get(key) ?? "1");
    assert.equal(lightFields(query), null);
  }
  for (const value of ["", "noc", "den", "constructor", "__proto__", "box,pismena", "box\ntext"]) {
    const query = params(href);
    query.set("svetlo", value);
    assert.equal(lightFields(query), null);
    assert.equal(lightInquiryUrl(value), generic);
  }
  const differentService = params(href);
  differentService.set("sluzba", "3d-loga");
  assert.equal(lightFields(differentService), null);
});
