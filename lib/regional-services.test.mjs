import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { registerHooks } from "node:module";
import test from "node:test";
import { polepyLinks, reklamaLinks, studioLinks, tiskLinks } from "./nav.ts";

const resolver = registerHooks({
  resolve(specifier, context, next) {
    return next(specifier.startsWith("./") && !specifier.endsWith(".ts") ? specifier + ".ts" : specifier, context);
  },
});
const { ostravaServices, ostravaWraps, ostravaAds, regionalServices, servicePhoto } = await import("./regional-services.ts");
resolver.deregister();

const services = ostravaServices.flatMap(group => group.items);
const urls = items => items.map(item => item.href.split("#")[0]).sort();

test("Ostrava lists every service once, with large format first", () => {
  assert.equal(services[0].href, "/tisk/velkoformatovy-tisk");
  assert.deepEqual(urls(services), [...urls([...tiskLinks, ...reklamaLinks, ...polepyLinks, ...studioLinks]), "/pro-agentury"].sort());
  assert.deepEqual(urls(ostravaWraps), urls(polepyLinks));
  assert.deepEqual(urls(ostravaAds), urls(reklamaLinks));
  for (const { items } of ostravaServices) assert.ok(items.length > 0 && items.length <= 5);
});

test("Regional directories have unique destinations and local photos", () => {
  for (const list of [services, ostravaWraps, ostravaAds, regionalServices]) {
    assert.equal(new Set(urls(list)).size, list.length);
    for (const { href } of list) {
      const photo = servicePhoto(href);
      assert.ok(existsSync(new URL("../public" + photo, import.meta.url)), href + " → " + photo);
    }
  }
});
