import assert from "node:assert/strict";
import test from "node:test";
import { byMenuOrder, desktopNav, groupedNav, studioLinks } from "./nav.ts";

test("studio groups two direct links after the production services without a separate hub", () => {
  const menus = desktopNav.filter(item => "services" in item);
  assert.equal(menus.length, 1);
  assert.equal(desktopNav[desktopNav.indexOf(menus[0]) - 1].href, "/reklama");
  assert.deepEqual(menus[0].services, studioLinks);
  assert.deepEqual(studioLinks.map(link => link.href), ["/navrh-loga-a-vizualni-identity", "/webdesign"]);
  assert.deepEqual(desktopNav.filter(item => "href" in item), groupedNav);
});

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
