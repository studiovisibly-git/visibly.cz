import assert from "node:assert/strict";
import test from "node:test";
import {
  ostravaWindowInquiry, paneValue, printPane, printStorefrontHref, readStorefrontConfig,
  storefrontFields, storefrontInquiry,
} from "./storefront.ts";
import { cityForOrder, regionFields, withRegion } from "./region-order.ts";

const params = href => new URL(href, "https://www.visibly.cz").searchParams;
const pane = { width: "120,5", height: "200", count: "2" };

test("the print example opens a complete editable storefront order and keeps the selected town", () => {
  const href = withRegion(printStorefrontHref, "Hlučín");
  assert.ok(href.startsWith("/polepy/polepy-vyloh?") && href.endsWith("#cena"));
  const config = readStorefrontConfig(params(href));
  assert.deepEqual(config, { film: "tistena", panes: [printPane], finish: "mat", delivery: "montaz" });
  const order = storefrontInquiry(config.film, config.panes, config);
  assert.equal(order.area, "4");
  const contact = params(withRegion(order.href, cityForOrder(params(href))));
  assert.equal(contact.get("sluzba"), "polepy-vyloh");
  assert.match(regionFields(contact).description, /Hlučín/);
  const fields = storefrontFields(contact);
  assert.equal(fields.rozmer, "200 × 100 cm");
  assert.equal(fields.pocet, "2");
  assert.match(fields.description, /Tištěná fólie\nMatná laminace\.\n.*montáže/);
  assert.equal(withRegion(fields.editHref, cityForOrder(contact)), href);
});

test("editing a multi-size storefront restores quantities, lamination and handover", () => {
  for (const delivery of ["odber", "doprava", "montaz"]) {
    for (const finish of ["mat", "lesk", "bez", "poradit"]) {
      const options = { finish, delivery };
      const panes = [pane, printPane];
      const order = storefrontInquiry("tistena", panes, options);
      const fields = storefrontFields(params(order.href));
      assert.equal(fields.pocet, "A 2 ks / B 2 ks");
      assert.equal(order.area, "8,82");
      const edited = readStorefrontConfig(params(fields.editHref));
      assert.deepEqual(edited, { film: "tistena", panes, ...options });
      assert.equal(storefrontInquiry(edited.film, edited.panes, edited).href, order.href);
    }
  }
});

test("switching away from printed film removes lamination without losing the glass sizes or delivery", () => {
  const config = readStorefrontConfig(params(printStorefrontHref));
  for (const film of [null, "mlecna", "rezana", "perforovana"]) {
    const updated = params(storefrontInquiry(film, config.panes, config).href);
    assert.equal(updated.has("laminace"), false);
    const result = storefrontFields(updated);
    assert.equal(result.rozmer, "200 × 100 cm");
    assert.doesNotMatch(result.description, /laminace/);
    assert.match(result.description, /montáže/);
    assert.equal(readStorefrontConfig(params(result.editHref)).film, film);
  }
});

test("invalid or duplicate print settings cannot create a partial editable order", () => {
  for (const key of ["folie", "skla", "laminace", "predani"]) {
    for (const duplicate of [true, false]) {
      const query = params(printStorefrontHref);
      if (duplicate) query.append(key, query.get(key));
      else query.set(key, "constructor");
      assert.equal(readStorefrontConfig(query), null);
      query.set("sluzba", "polepy-vyloh");
      assert.equal(storefrontFields(query), null);
    }
  }
  const query = params(printStorefrontHref);
  query.set("folie", "rezana");
  assert.equal(readStorefrontConfig(query), null);
  query.set("sluzba", "polepy-vyloh");
  assert.equal(storefrontFields(query), null);
});

test("both storefront planners reject whole invalid entries and recover after correction", () => {
  for (const inquiry of [storefrontInquiry, ostravaWindowInquiry]) {
    for (const field of ["width", "height", "count"]) {
      for (const number of ["", "0", "999.1", "1000", "123456789", "120,50001", "1e2"]) {
        assert.equal(paneValue(field, number), 0);
        const invalid = inquiry("mlecna", [pane, { ...pane, [field]: number }]);
        assert.deepEqual(invalid.invalid, [1]);
        assert.equal(invalid.area, null);
        assert.equal(params(invalid.href).has("skla"), false);
      }
    }
    const valid = inquiry("mlecna", [pane, { width: "100", height: "100", count: "1" }]);
    assert.deepEqual(valid.invalid, []);
    assert.equal(valid.area, "5,82");
    assert.equal(storefrontFields(params(valid.href)).pocet, "A 2 ks / B 1 ks");
  }
});

test("glass sizes allow one decimal within 1–999 cm, quantities must be whole", () => {
  for (const field of ["width", "height", "count"]) {
    assert.equal(paneValue(field, "1"), 1);
    assert.equal(paneValue(field, "999"), 999);
    assert.equal(paneValue(field, "998,9"), field === "count" ? 0 : 998.9);
  }
});
