import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { registerHooks } from "node:module";
import test from "node:test";

// Next resolves local TypeScript imports without an extension. Node needs it explicitly.
const lib = new URL("./", import.meta.url).href;
const hooks = registerHooks({
  resolve(specifier, context, next) {
    const local = context.parentURL?.startsWith(lib) && /^\.\/[\w-]+$/.test(specifier);
    return next(local ? `${specifier}.ts` : specifier, context);
  },
});
const { portfolioGroups, portfolioShots } = await import("./portfolio.ts");
const { stitek } = await import("./stitky.ts");
const { projectOffer, projectFromPath, projectForForm } = await import("./workInquiries.ts");
const { getWork, works, realizaceProSluzbu, realizaceProStroj } = await import("./works.ts");
const { works2026 } = await import("./works-2026.ts");
hooks.deregister();

test("the 2026 projects have unique routes and all related projects and service links resolve", () => {
  assert.equal(works2026.length, 22);
  assert.equal(new Set(works.map(w => w.slug)).size, works.length);
  for (const work of works2026) assert.equal(getWork(work.slug), work);
  for (const work of works) {
    assert.match(work.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    for (const slug of work.related) {
      assert.notEqual(slug, work.slug);
      assert.equal(getWork(slug).slug, slug);
    }
    for (const section of work.sections) {
      if (section.link) assert.equal(stitek(section.link).slug, section.link);
    }
  }
});

test("each service and technology filter counts its tagged projects once", () => {
  const tags = work => [...work.stitky, ...(work.technologies ?? [])];
  const groups = portfolioGroups(works);
  const filters = groups.flatMap(group => group.services);
  assert.deepEqual(new Set(filters.map(f => f.slug)), new Set(works.flatMap(tags)));
  for (const group of groups) {
    const matches = works.filter(w => group.services.some(s => tags(w).includes(s.slug)));
    assert.equal(group.count, matches.length, group.slug);
    for (const filter of group.services) {
      assert.equal(filter.count, works.filter(w => tags(w).includes(filter.slug)).length, filter.slug);
      const examples = group.slug === "technologie" ? realizaceProStroj(filter.slug) : realizaceProSluzbu(filter.slug, []);
      for (const work of examples) {
        const view = portfolioShots(getWork(work.slug)).find(v => v.tags.includes(filter.slug));
        assert.ok(view, `${work.slug} / ${filter.slug}`);
        assert.equal(work.hero.src, view.src, work.slug);
        assert.equal(work.previewTitle, view.title, work.slug);
      }
    }
  }
});

test("project offers round-trip through the detail route and the matching contact form", () => {
  for (const work of works) {
    const primary = projectOffer(work.slug);
    assert.ok(primary, work.slug);
    assert.deepEqual(projectFromPath(`/realizace/${work.slug}`), primary);
    for (const offer of [projectOffer(work.slug, "primary"), projectOffer(work.slug, "alternative")].filter(Boolean)) {
      const params = new URL(offer.href, "https://www.visibly.cz").searchParams;
      assert.equal(params.get("realizace"), work.slug);
      assert.ok(work.stitky.includes(offer.service), work.slug);
      assert.deepEqual(projectForForm(params), offer);
    }
    assert.equal(projectForForm(new URLSearchParams({ realizace: work.slug, sluzba: "unknown" })), undefined);
  }
});

test("all project images exist and every card view identifies visualizations", () => {
  for (const work of works) {
    const media = [work.hero, work.cover, ...work.sections.flatMap(s => [s.media, s.second])].filter(Boolean);
    for (const photo of media) {
      assert.ok(photo.src && existsSync(new URL(`../public${photo.src}`, import.meta.url)), `${work.slug} ${photo.src}`);
      assert.ok(photo.alt && photo.label, photo.src);
    }
    const views = portfolioShots(work);
    assert.ok(views.length, work.slug);
    assert.deepEqual(new Set(views.flatMap(v => v.tags)), new Set([...work.stitky, ...(work.technologies ?? [])]), work.slug);
    for (const view of views) {
      const photo = media.find(item => item.src === view.src);
      assert.ok(photo, view.src);
      if (view.detail) assert.ok(media.some(item => item.src === view.detail), view.detail);
      assert.equal(/vizualizace/i.test(view.title), /vizualizace/i.test(photo.label), view.src);
    }
  }
  assert.match(portfolioShots(getWork("rage-fitness-polep-dveri-ostrava-poruba"))[0].title, /vizualizace/i);
});

test("Rage Fitness branches stay separate and both Hansen installation cities are filterable", () => {
  assert.equal(getWork("rage-fitness-polep-vyloh-orlova").location, "Orlová");
  assert.equal(getWork("rage-fitness-polep-dveri-ostrava-poruba").location, "Ostrava");
  const hansen = getWork("hansen-electric-bannery-ostrava-opava");
  assert.equal(hansen.location, "Ostrava");
  assert.deepEqual(hansen.locations.toSorted(), ["Opava", "Ostrava"]);
});

test("UV board printing and cut graphics select the documented examples", () => {
  assert.deepEqual(realizaceProStroj("uv-tisk-na-desky").map(w => w.slug).sort(), [
    "alkom-security-uv-tisk-ceduli-vitkov",
    "mestska-policie-vitkov-uv-tisk-tabulek",
    "zymax-firemni-cedule-brno",
  ]);
  const graphics = realizaceProSluzbu("rezana-grafika", []).map(w => w.slug);
  assert.ok(graphics.includes("vida-pura-polep-vyloh-ostrava"));
  assert.ok(graphics.includes("fashion-for-help-polep-vyloh-opava"));
});

test("Epson jobs and the two different methods of window lettering stay separate", () => {
  const film = realizaceProStroj("solventni-tisk");
  assert.deepEqual(film.map(w => w.client).sort(), ["MSA", "RKL Opava"]);
  const gym = getWork("xtreme-fitness-opava-tisk-plakatu");
  assert.ok(gym.stitky.includes("samolepky-a-folie"));
  assert.ok(!gym.stitky.includes("rezana-grafika"));
  const shots = portfolioShots(gym);
  const door = shots.find(view => view.tags.includes("samolepky-a-folie"));
  assert.notEqual(door.src, shots[0].src);
  assert.match(door.title, /zevnitř/);
  const studio = getWork("vida-pura-polep-vyloh-ostrava");
  assert.ok(studio.stitky.includes("rezana-grafika"));
  assert.ok(studio.stitky.includes("venkovni-reklama"));
});
