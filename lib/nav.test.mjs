import assert from "node:assert/strict";
import test from "node:test";
import { byMenuOrder, groupedNav } from "./nav.ts";

for (const path of ["/tisk", "/polepy", "/reklama"]) {
  test(`${path} follows the header groups and keeps unlisted services last`, () => {
    const { groups } = groupedNav.find(item => item.href === path);
    const links = groups.flatMap(group => group.links);
    const cards = links.map(({ href }) => ({ href }));
    const extra = [{ href: `${path}/novinka-b` }, { href: `${path}/novinka-a` }];
    const shuffled = [...extra, ...cards.slice().reverse()];

    assert.deepEqual(shuffled.sort(byMenuOrder(path)), [...cards, ...extra]);
  });
}
