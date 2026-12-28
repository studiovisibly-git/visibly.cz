import assert from "node:assert/strict";
import test from "node:test";
import { OBLASTI } from "./poptavka.ts";
import { projectForForm, projectFromPath, projectOffer } from "./workInquiries.ts";

const query = offer => new URL(offer.href, "https://www.visibly.cz").searchParams;

test("PS GREEN preselects the same three services from the project, header and mobile CTA", () => {
  const offer = projectOffer("ps-green");
  assert.deepEqual(projectFromPath("/realizace/ps-green"), offer);
  assert.equal(offer.href, "/kontakt?sluzba=firemni-sada&realizace=ps-green#poptavka");
  const preset = projectForForm(query(offer));
  assert.equal(preset.name, "PS GREEN");
  assert.deepEqual(preset.items.map(({ key, label }) => [OBLASTI[key], label]), [
    [OBLASTI.polep, "Polep auta"],
    [OBLASTI.textil, "Potisk oblečení"],
    [OBLASTI.tisk, "Vizitky"],
  ]);
});

test("single service links keep their own hints and never preselect a bundle", () => {
  for (const [slug, choice, service] of [
    ["ps-green", "primary", "reklamni-textil"],
    ["ps-green", "alternative", "polepy-aut"],
    ["bbq-art", undefined, "polepy-aut"],
    ["bbq-art", "alternative", "reklamni-textil"],
  ]) {
    const offer = projectOffer(slug, choice);
    const preset = projectForForm(query(offer));
    assert.equal(preset.service, service);
    assert.equal(preset.hint, offer.hint);
    assert.equal(preset.items, undefined);
  }
});

test("unknown, mismatched and repeated parameters cannot select a project bundle", () => {
  for (const value of [
    "sluzba=firemni-sada",
    "sluzba=firemni-sada&realizace=witwit",
    "sluzba=firemni-sada&realizace=constructor",
    "sluzba=firemni-sada&realizace=ps-green&realizace=bbq-art",
    "sluzba=firemni-sada&realizace=ps-green&sluzba=polepy-aut",
    "sluzba=tiskoviny&realizace=ps-green",
  ]) assert.equal(projectForForm(new URLSearchParams(value)), undefined);
});
