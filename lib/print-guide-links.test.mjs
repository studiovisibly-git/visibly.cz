import assert from "node:assert/strict";
import test from "node:test";
import { temaListy, tematStranky } from "./poptavka.ts";
import { tiskServices } from "./services-tisk.ts";
import { guidesPripravaTisk } from "./guides-priprava-tisk.ts";

const services = [
  ["jak-pripravit-pdf-pro-tisk-z-canvy", "letaky", "tiskoviny"],
  ["rozmery-plakatu-a-rozliseni-pro-tisk", "plakaty", "velkoformatovy-tisk"],
  ["jak-zmerit-etiketu-na-lahev-nebo-sklenici", "samolepky-a-folie"],
];

for (const [guide, product, ...related] of services) {
  test(`/pruvodce/${guide} links back from print services and opens a ${product} inquiry`, () => {
    const path = "/pruvodce/" + guide;
    assert.equal(tematStranky(path).slug, product);
    assert.equal(temaListy(path, null).href, `/kontakt?sluzba=${product}#poptavka`);
    for (const slug of [product, ...related]) {
      const service = tiskServices.find(item => item.slug === slug);
      assert.ok(service.guides.some(link => link.href === path));
    }
    assert.ok(guidesPripravaTisk.some(item => item.body?.some(block => block.link?.href === path)));
  });
}
