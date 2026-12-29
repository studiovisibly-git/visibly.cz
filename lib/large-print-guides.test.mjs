import test from "node:test";
import assert from "node:assert/strict";
import { bannerDistance, bannerReading, readBannerExample } from "./banner-reading.ts";
import { bannerSize } from "./print-size.ts";
import { rollupExampleOrder, rollupFields, rollupInquiryUrl } from "./rollup-order.ts";
import { signGraphic, signFields, signInquiryUrl } from "./sign-order.ts";
import { temaListy, tematStranky } from "./poptavka.ts";
import { tiskServices } from "./services-tisk.ts";
import { reklamaServices } from "./services-reklama.ts";
import { largePrintGuides } from "./guides-large-print.ts";

const params = href => new URL(href, "https://www.visibly.cz").searchParams;
const products = [...tiskServices, ...reklamaServices];

for (const [guide, source, product, ...related] of [
  ["uv-tisk-na-desku-nebo-polep", "jaky-material-na-reklamni-ceduli", "reklamni-cedule", "samolepky-a-folie"],
  ["jak-pripravit-grafiku-na-roll-up", "jak-pripravit-data-pro-tisk", "roll-upy"],
  ["velikost-pisma-na-banner", "jak-vybrat-reklamni-banner", "bannery-a-plachty", "velkoformatovy-tisk"],
]) {
  test(guide + " has a related guide, service backlinks and a matching inquiry", () => {
    const path = "/pruvodce/" + guide;
    assert.equal(tematStranky(path).slug, product);
    assert.equal(temaListy(path, null).href, "/kontakt?sluzba=" + product + "#poptavka");
    const article = largePrintGuides.find(g => g.slug === guide);
    assert.ok(article.related.some(item => item.href === "/pruvodce/" + source));
    assert.ok(article.service.href.endsWith("/" + product));
    for (const slug of [product, ...related])
      assert.ok(products.find(p => p.slug === slug).guides.some(g => g.href === path));
  });
}

test("sign printing choice survives the planner and only known values are described", () => {
  for (const [value, text] of [["folie", "polep fólií"], ["uv", "přímý UV tisk"]]) {
    const graphic = signGraphic(params("?grafika=" + value));
    const query = params(signInquiryUrl({ graphic, material: "dibond" }));
    assert.equal(query.get("grafika"), value);
    assert.ok(signFields(query).description.includes(text));
  }
  for (const bad of ["uv&grafika=folie", "constructor", "", "vlastni"]) {
    const query = params("?sluzba=reklamni-cedule&grafika=" + bad);
    assert.equal(signGraphic(query), null);
    assert.equal(signFields(query).description, "");
  }
});

test("roll-up offers the new 85 cm stand or a replacement with an unknown width", () => {
  const order = query => rollupExampleOrder(params(query));
  const offer = query => rollupFields(params(rollupInquiryUrl(order(query))));
  assert.equal(offer("?varianta=nova&sirka=85").rozmer, "šířka 85 cm");
  assert.equal(offer("?varianta=vymena").rozmer, "");
  assert.match(offer("?varianta=vymena").description, /Výměna/);
  for (const wrong of ["", "?varianta=nova", "?varianta=nova&sirka=85&sirka=85", "?varianta=vymena&varianta=nova", "?varianta=vymena&sirka=85"])
    assert.equal(order(wrong), null);
});

test("each printed sample subtends the same angle as the chosen banner lettering", () => {
  for (const width of [200, 400]) for (const distance of [5, 10, 20]) for (const short of [true, false]) {
    const result = bannerReading(width, distance, short);
    assert.equal(result.letter, width * (short ? 0.1 : 0.05));
    assert.equal(result.letter / distance, 5 / result.smallTest);
    assert.equal(result.letter / distance, 10 / result.largeTest);
    const example = readBannerExample(params(result.href));
    assert.deepEqual(example, { width: String(width), height: String(width / 2), distance });
    const query = params(bannerSize(example.width, example.height, "2", example.distance).href);
    assert.equal(bannerDistance(query), distance);
    assert.equal(query.get("pocet"), "2");
  }
});

test("other sizes and repeated or unsupported distances cannot override a banner", () => {
  const link = "?sirka=400&vyska=200&vzdalenost=";
  for (const value of ["", "-20", "20 cm", "10&vzdalenost=5", "20.5", "1e1"]) {
    assert.equal(readBannerExample(params(link + value)), null);
    assert.equal(bannerDistance(params(link + value)), undefined);
  }
  assert.equal(readBannerExample(params(link + "20&sirka=400")), null);
  assert.equal(readBannerExample(params("?sirka=400&vyska=100&vzdalenost=10")), null);
  assert.equal(bannerSize("200", "100", "1").href, "/kontakt?sluzba=bannery-a-plachty&sirka=200&vyska=100&pocet=1#poptavka");
});
