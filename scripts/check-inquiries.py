"""Kontrola předání zakázky v lokálním sestavení. Vyžaduje Python Playwright."""

import sys
from urllib.parse import urlparse

from playwright.sync_api import expect, sync_playwright


def check(page, base):
    attempts = []

    def intercept(route):
        req = route.request
        if req.url == base + "/api/poptavka" and req.method == "POST":
            attempts.append(req.post_data_json)
            if len(attempts) == 1:
                return route.fulfill(status=503, json={})
            return route.fulfill(status=201, json={"reference": "TEST-LOCAL"})
        if req.url.startswith(base + "/") and req.method == "GET" and "/api/" not in req.url:
            if req.resource_type not in ("image", "media"):
                return route.continue_()
        return route.abort()

    page.route("**/*", intercept)
    page.add_init_script('localStorage.setItem("visibly-cookies", JSON.stringify({v:1, analytics:false, embeds:false}))')
    page.goto(base + "/moravskoslezsky-kraj")
    page.locator(".header .nav[data-ready]").wait_for(state="attached")
    page.locator("main select").select_option(label="Karviná")
    page.locator('main a[href*="lokalita="][href$="#rozmer"]').click()

    study = page.locator("#rozmer")
    study.locator('input[inputmode="numeric"]').fill("3")
    study.locator('a[href*="pocet=3"][href*="lokalita="][href$="#cena"]').click()
    banner = page.locator("#cena")
    count = banner.locator('input[inputmode="numeric"]')
    expect(count).to_have_value("3")
    count.fill("10000")
    expect(count).to_have_value("10000")
    expect(banner.locator('a.btn[href*="/kontakt?"]')).to_have_count(0)
    banner.get_by_role("button", name="Opravit zadání").click()
    expect(count).to_be_focused()
    count.fill("4")
    banner.locator('input[value="montaz"]').check()
    banner.locator('a.btn[href*="pocet=4"]').click()

    form = page.locator("form")
    area = form.locator('[name="oblast"]')
    description = form.locator('[name="popis"]')
    fields = [form.locator(f'[name="{key}"]') for key in ("rozmer", "pocet", "termin", "odkaz")]
    expect(fields[1]).to_have_value("4")
    assert "Karviná" in description.input_value() and "montáž" in description.input_value()
    note = description.input_value() + "Doplněno zákazníkem"
    description.fill(note)
    fields[2].fill("V dubnu")
    fields[3].fill("https://example.invalid/grafika")
    original = [el.input_value() for el in fields]
    area.select_option(label="Polep")
    assert all(not el.input_value() for el in fields)
    assert "montáž" not in description.input_value()
    area.select_option(label="Tisk")
    assert original == [el.input_value() for el in fields]
    expect(description).to_have_value(note)

    submit = form.locator('button[type="submit"]')
    submit.click()
    form.locator('[name="jmeno"]').fill("Test webu")
    form.locator('[name="email"]').fill("test@example.invalid")
    summary = form.locator("details")
    summary.locator("summary").click()
    expect(summary).to_contain_text("Doplněno zákazníkem")
    expect(summary).to_contain_text("4 ks")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
    submit.click()
    expect(form.locator(".form-error")).to_be_visible()
    submit.click()
    expect(page.locator(".form-reference")).to_contain_text("TEST-LOCAL")
    assert len(attempts) == 2 and attempts[0]["idempotencyKey"] == attempts[1]["idempotencyKey"]
    assert attempts[1]["popis"] == note.strip()
    assert [attempts[1][k] for k in ("rozmer", "pocet", "termin", "odkaz")] == original
    page.get_by_role("button", name="Poslat další poptávku").click()
    expect(area).to_have_value("")
    expect(description).to_have_value("")
    assert all(not el.input_value() for el in fields)


if __name__ == "__main__":
    url = sys.argv[1].rstrip("/") if len(sys.argv) > 1 else "http://localhost:3000"
    if urlparse(url).hostname not in ("localhost", "127.0.0.1", "::1"):
        sys.exit("Použijte lokální adresu sestaveného webu.")
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        for width in (390, 1440):
            page = browser.new_page(viewport={"width": width, "height": 864}, is_mobile=width < 500,
                                    has_touch=width < 500, locale="cs-CZ", service_workers="block")
            check(page, url)
            print(width, "OK")
            page.close()
        browser.close()
