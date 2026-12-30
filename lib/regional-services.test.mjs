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
const { ostravaServices, ostravaWraps, ostravaPrint, regionalServices, servicePhoto } = await import("./regional-services.ts");
resolver.deregister();

const print = ostravaPrint.flatMap(group => group.items);
const services = ostravaServices.flatMap(group => group.items);
const urls = items => items.map(item => item.href.split("#")[0]).sort();

test("The printer offers print services first and only the related merchandise", () => {
  assert.equal(print[0].href, "/tisk/velkoformatovy-tisk");
  assert.deepEqual(urls(print), [...urls(tiskLinks), "/pro-agentury", "/reklama/reklamni-textil", "/reklama/reklamni-predmety"].sort());
});

test("The Ostrava advertising hub covers all services and links to both local specialists", () => {
  assert.deepEqual(urls(services), [...urls([...tiskLinks, ...reklamaLinks, ...polepyLinks, ...studioLinks]), "/pro-agentury"].sort());
  const links = ostravaServices.map(group => group.more?.href);
  assert.ok(links.includes("/tiskarna-ostrava") && links.includes("/polepy-ostrava"));
  assert.deepEqual(urls(ostravaWraps), urls(polepyLinks));
  for (const { items } of [...ostravaPrint, ...ostravaServices]) assert.ok(items.length > 0 && items.length <= 6);
});

test("Regional directories have unique destinations and local photos", () => {
  for (const list of [print, services, ostravaWraps, regionalServices]) {
    assert.equal(new Set(urls(list)).size, list.length);
    for (const { href } of list) {
      const photo = servicePhoto(href);
      assert.ok(existsSync(new URL("../public" + photo, import.meta.url)), href + " → " + photo);
    }
  }
});
