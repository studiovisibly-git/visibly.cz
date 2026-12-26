import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { citiesByRegion, regionFields, regionInquiryUrl } from "./region-order.ts";
import { OBLASTI, OSTATNI_STRANKY, poptavkaUrl, temaListy, tematStranky, vehicleFields } from "./poptavka.ts";

const params = href => new URL(href, "https://www.visibly.cz").searchParams;
const kraj = "moravskoslezsky-kraj";
const wraps = "polepy-ostrava";
const signs = "reklama-ostrava";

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
