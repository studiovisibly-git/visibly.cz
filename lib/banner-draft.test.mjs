import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import test from "node:test";

const resolver = registerHooks({
  resolve(specifier, context, next) {
    return next(specifier.startsWith("./") && !specifier.endsWith(".ts") ? specifier + ".ts" : specifier, context);
  },
});
const { saveBannerDraft, readBannerDraft, readBannerPreset, regionalBannerHref, editBannerHref, bannerInquiryHref } = await import("./banner-draft.ts");
const { bannerBatch } = await import("./banner-batch.ts");
const { bannerFields, bannerOrder, readBannerConfig, defaultBanner } = await import("./banner-order.ts");
const { temaListy } = await import("./poptavka.ts");
const { withRegion } = await import("./region-order.ts");
resolver.deregister();

const page = "/tisk/bannery-a-plachty";
const query = href => new URL(href, "https://www.visibly.cz").searchParams;
const row = { config: defaultBanner, branch: "Opava" };
const id = "3a458d78-a434-4176-9aa4-e086cc03778e";

test("the public regional example starts a fresh, editable 14 m² batch without mixing in private changes", () => {
  assert.equal(regionalBannerHref, page + "?vzor=kraj#cena");
  const lines = readBannerPreset(query(regionalBannerHref));
  const batch = bannerBatch(lines);
  assert.deepEqual([batch.count, batch.area, batch.hem], [3, "14", "28"]);
  assert.match(batch.description, /Krnov · 2 ks · 300 × 100 cm\nNa plot · plná plachta · lem s oky \(rozteč doporučit\) · doprava\n/);
  assert.match(batch.description, /Havířov · 1 ks · 400 × 200 cm\nNa fasádu · plná plachta · lem s oky \(rozteč doporučit\) · doprava a montáž/);
  const draft = crypto.randomUUID();
  lines[0].branch = "Krnov sever";
  lines[1].config.quantity = "2";
  saveBannerDraft(draft, lines);
  const inquiry = readBannerDraft(query(bannerInquiryHref(draft)));
  assert.equal(bannerBatch(inquiry.lines).area, "22");
  assert.deepEqual(readBannerDraft(query(editBannerHref(draft)), true).lines, lines);
  assert.deepEqual(bannerBatch(readBannerPreset(query(regionalBannerHref))), batch);
});

test("a regional sample never replaces an existing draft, a city or explicit banner parameters", () => {
  for (const extra of ["vzor=kraj", "sluzba=tisk", "plachty=" + id, "sirka=100", "lokalita=Opava", "mesto=ostrava",
    "pocet=2", "umisteni=plot", "material=plna", "uchyceni=oka", "roztec=50", "predani=doprava", "vzdalenost=5"]) {
    assert.equal(readBannerPreset(query("?vzor=kraj&" + extra)), null, extra);
  }
  for (const search of ["", "?vzor=", "?vzor=jinak", "?vzor=kraj&vzor=jinak"]) {
    assert.equal(readBannerPreset(query(search)), null);
  }
});

test("the header and edit link carry only the draft token, never the branch or preview", () => {
  saveBannerDraft(id, [{ ...row, file: "artwork.jpg", id: 33 }, { ...row, branch: "Sklad & expedice" }]);
  const href = bannerInquiryHref(id);
  const edit = editBannerHref(id);
  const lines = [row, { ...row, branch: "Sklad & expedice" }];
  assert.deepEqual(readBannerDraft(query(href)), { id, lines });
  assert.deepEqual(readBannerDraft(query(edit), true), { id, lines });
  for (const url of [href, edit]) {
    assert.doesNotMatch(url, /Opava|Sklad|artwork/);
    assert.equal(withRegion(url, "Ostrava"), url);
  }
  assert.equal(temaListy(page, href).href, href);
  assert.equal(temaListy(page, "#cena").href, "#cena");
});

test("incomplete changes can be corrected on return but cannot enter the inquiry", () => {
  const part = { ...row, config: { ...defaultBanner, width: "" } };
  saveBannerDraft(id, [row, part]);
  assert.deepEqual(readBannerDraft(query(editBannerHref(id)), true).lines, [row, part]);
  assert.equal(readBannerDraft(query(bannerInquiryHref(id))), null);
  saveBannerDraft(id, [{ ...part, config: { ...part.config, material: "other" } }]);
  assert.equal(readBannerDraft(query(editBannerHref(id)), true), null);
});

test("mixed, malformed and expired drafts cannot prefill a single or multiple order", () => {
  saveBannerDraft(id, [row]);
  const single = query(bannerOrder(defaultBanner).href);
  single.set("plachty", id);
  assert.equal(bannerFields(single), null);
  assert.equal(readBannerDraft(single), null);
  single.delete("sluzba");
  assert.equal(readBannerConfig(single), null);
  for (const key of ["sirka", "sluzba", "mesto", "plachty", "lokalita", "roztec", "pocet", "material", "vyber", "pobocky"]) {
    const params = query(bannerInquiryHref(id));
    params.append(key, id);
    assert.equal(readBannerDraft(params), null, key);
  }
  for (const bad of ["", "neplatny", crypto.randomUUID()]) {
    assert.equal(readBannerDraft(query(bannerInquiryHref(bad))), null);
    assert.equal(readBannerDraft(query(editBannerHref(bad)), true), null);
  }
  assert.equal(readBannerDraft(query(editBannerHref(id))), null);
  assert.equal(readBannerDraft(query(bannerInquiryHref(id)), true), null);
});
