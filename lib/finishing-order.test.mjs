import test from "node:test";
import assert from "node:assert/strict";
import { readFinishing, finishingBrief, finishingHref, guideCardDefaults, guideStickerDefaults, qrSizes, sampleLabelSize } from "./finishing-order.ts";
import { labelFromQuery } from "./label-measure.ts";
import { cardOrder, stationeryFields } from "./stationery-order.ts";
import { posterOrder, posterFields } from "./poster-order.ts";
import { stickerOrder, stickerFields } from "./sticker-order.ts";

const params = href => new URL(href, "https://www.visibly.cz").searchParams;
const read = (query, product) => readFinishing(new URLSearchParams(query), product);

test("a QR guide starts with a single basic card, never the premium sample run", () => {
  const { people, perPerson, sides, finish } = guideCardDefaults;
  const order = cardOrder("90", "50", people, perPerson, sides, finish);
  const query = params(finishingHref(order, read("qr=30", "vizitka")));
  const brief = stationeryFields(query);
  assert.equal(brief.pocet, "1");
  assert.match(brief.description, /Jednostranný tisk na pevném papíru. Bez úpravy/);
  assert.match(finishingBrief(query), /QR kód 30 × 30 mm/);
});

test("label measurements, QR codes and cuts start with one copy of one design", () => {
  const { pieces, designs } = guideStickerDefaults;
  for (const [source, shape, size] of [
    ["etiketa=215.4x55", "obdelnik", labelFromQuery(params("?etiketa=215.4x55"))],
    ["qr=50", "obdelnik", sampleLabelSize(50)],
    ["vyrez=lem", "obrys", { width: "40", height: "30" }],
  ]) {
    const order = stickerOrder(shape, size.width, size.height, pieces, designs);
    const query = params(finishingHref(order, read(source, "etiketa"), shape));
    assert.deepEqual(stickerFields(query), { rozmer: order.size, pocet: "1 ks (1 motiv)" });
  }
});

test("QR code size stays separate from card and poster dimensions and paper", () => {
  for (const [product, order, fields, size, paper] of [
    ["vizitka", cardOrder("90", "50", "2", "100", "2", "mat"), stationeryFields, "90 × 50 mm", "Matná laminace"],
    ["plakat", posterOrder("420", "594", "10", "20", "matny"), posterFields, "A2 (420 × 594 mm)", "Silnější matný"],
  ]) {
    for (const side of qrSizes[product]) {
      const choice = read("qr=" + side, product);
      const query = params(finishingHref(order, choice));
      assert.equal(query.get("qr"), String(side));
      assert.ok(finishingBrief(query).includes(`QR kód ${side} × ${side} mm`));
      assert.equal(fields(query).rozmer, size);
      assert.ok(fields(query).description.includes(paper));
      assert.equal(finishingHref(order, null), order.href);
    }
  }
});

test("each sample label is larger than its QR code and circles require the full diagonal", () => {
  for (const side of qrSizes.etiketa) {
    const { width, height } = sampleLabelSize(side);
    const choice = read("qr=" + side, "etiketa");
    const shape = "obdelnik";
    const order = stickerOrder(shape, width, height, "150", "1");
    const query = params(finishingHref(order, choice, shape));
    assert.ok(order.w > side && order.h > side);
    assert.ok(finishingBrief(query).includes(`QR kód ${side} × ${side} mm`));
    assert.equal(stickerFields(query).rozmer, order.size);
    for (const [w, h] of [[width, side], [side - 1, height]]) {
      const small = stickerOrder(shape, String(w), String(h), "150", "1");
      assert.equal(finishingHref(small, choice, shape), undefined);
      query.set("sirka", String(w));
      query.set("vyska", String(h));
      assert.equal(finishingBrief(query), "");
    }
    const circle = d => stickerOrder("kruh", String(d), null, "100", "1");
    assert.equal(finishingHref(circle(Math.floor(side * Math.SQRT2)), choice, "kruh"), undefined);
    assert.ok(finishingBrief(params(finishingHref(circle(Math.ceil(side * Math.SQRT2)), choice, "kruh"))));
  }
});

test("contour cut is only carried to a custom-shaped sticker", () => {
  for (const [value, text] of [["lem", "bílým lemem"], ["tesne", "Těsný řez"], ["pripravit", "přípravu"]]) {
    const choice = read("vyrez=" + value, "etiketa");
    const order = stickerOrder("obrys", "40", "30", "100", "3");
    const query = params(finishingHref(order, choice, "obrys"));
    assert.equal(query.get("vyrez"), value);
    assert.ok(finishingBrief(query).includes(text));
    query.set("tvar", "obdelnik");
    assert.equal(finishingBrief(query), "");
    assert.equal(finishingHref(order, null, "obrys"), order.href);
  }
});

test("invalid, ambiguous and unrelated parameters are ignored at both ends", () => {
  for (const [product, value] of [["vizitka", 50], ["plakat", 25], ["etiketa", 15]]) {
    for (const query of ["qr=" + value, "qr=30&qr=30", "qr=30&vyrez=lem", "qr=030", "qr=30.0", "qr=3e1",
      "vyrez=lem&vyrez=tesne", "vyrez=chyba", "vyrez=constructor"]) {
      assert.equal(read(query, product), null);
    }
    if (product !== "etiketa") assert.equal(read("vyrez=lem", product), null);
  }
  for (const tail of ["qr=50", "qr=25&qr=20", "qr=25&sluzba=plakaty", "qr=25&vyrez=tesne", "qr=25&sirka=100"]) {
    assert.equal(finishingBrief(params("?sluzba=tiskoviny&tiskovina=vizitky&sirka=90&vyska=50&" + tail)), "");
  }
  for (const query of ["sluzba=tiskoviny&tiskovina=poukazy", "sluzba=bannery-a-plachty", "sluzba=plakaty&produkt=x"]) {
    assert.equal(finishingBrief(params("?" + query + "&sirka=100&vyska=100&qr=30")), "");
  }
});
