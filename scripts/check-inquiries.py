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


def check_ostrava(page, base):
    # Stejné zachycení požadavků jako při kontrole krajské stránky.
    page.goto(base + "/tiskarna-ostrava#zakazky")
    page.locator(".header .nav[data-ready]").wait_for(state="attached")
    expect(page.get_by_role("link", name="Ověřit rozměr pro Ostravu", exact=True)).to_have_attribute(
        "href", "/tisk/velkoformatovy-tisk?lokalita=Ostrava#rozmer")
    example = page.locator("#zakazky")
    example.get_by_role("button", name="Prodejny").click()
    example.locator("a.btn:visible").click()
    page.locator('#serie a.btn[href*="pocet=8"][href*="ucel=vyloha"]').click()
    form = page.locator("form")
    description = form.locator('[name="popis"]')
    expect(form.locator('[name="rozmer"]')).to_have_value("Obdélník, 900 × 1200 mm")
    assert "Ostrava" in description.input_value() and "do výlohy" in description.input_value()
    page.goto(base + "/tiskarna-ostrava#zakazky")
    page.locator(".header .nav[data-ready]").wait_for(state="attached")
    example.get_by_role("button", name="Agentura").click()
    example.locator("a.btn:visible").click()
    count = form.locator('[name="pocet"]')
    expect(count).to_have_value("6")
    count.fill("10")
    submit = form.locator('button[type="submit"]')
    submit.click()
    expect(description).to_be_focused()
    assert "rozpis" in description.evaluate("el => el.validationMessage")
    description.fill(description.input_value().replace("4 ks", "8 ks"))
    submit.click()
    expect(form.locator('[name="jmeno"]')).to_be_visible()


def check_ostrava_services(page, base):
    page.goto(base + "/tiskarna-ostrava#dalsi-sluzby")
    page.locator(".header .nav[data-ready]").wait_for(state="attached")
    pair = page.locator("#dalsi-sluzby")
    expect(pair.locator("h2")).to_be_in_viewport(ratio=0.9)
    expect(pair.locator('a[href="/polepy-ostrava"]')).to_have_count(1)
    pair.locator('a[href="/reklama-ostrava"]').click()
    page.locator('.hero a.btn[href*="sluzba=reklama-ostrava"]').click()
    form = page.locator("form")
    area = form.locator('[name="oblast"]')
    description = form.locator('[name="popis"]')
    expect(area).to_have_value("")
    expect(description).to_have_value("")
    area.select_option(label="Více služeb najednou")
    form.locator('input[name="sluzby"][value^="Tisk"]').check()
    form.locator('input[name="sluzby"][value^="Logo"]').check()
    description.fill("Nové logo a 100 plakátů pro pobočku v Ostravě.")
    form.locator('button[type="submit"]').click()
    expect(form.locator('[name="jmeno"]')).to_be_visible()

    # Při volbě konkrétního nápisu zůstává specializované zadání.
    page.goto(base + "/reklama-ostrava#nabidka")
    page.locator(".header .nav[data-ready]").wait_for(state="attached")
    page.locator('#nabidka a[href="#rozcestnik"]').click()
    facade = page.locator("#rozcestnik")
    facade.locator('label[for="facade-box"]').click()
    facade.locator('a[href*="oznaceni=box"]').click()
    expect(area.locator("option:checked")).to_have_text("Reklama")
    assert "Světelný box v Ostravě" in description.input_value()
    expect(form).to_contain_text("Jak chcete označit provozovnu v Ostravě?")


def check_print(page, base):
    examples = [
        ("/tisk/bannery-a-plachty", "cena", "Tisk", "2", "300 × 100 cm", ("oky", "Ostravě", "dopravy")),
        ("/polepy/polepy-vyloh", "cena", "Polep", "2", "200 × 100 cm", ("Tištěná fólie", "Matná laminace", "montáže")),
        ("/reklama/reklamni-cedule", "zadani", "Reklama", "5", "120 × 80 cm", ("Dibond", "UV tisk", "3 mm", "odběr v Opavě")),
    ]
    for path, anchor, area, initial, size, details in examples:
        page.goto(base + "/tisk")
        page.locator(".header .nav[data-ready]").wait_for(state="attached")
        page.locator(f'#velkoplosny-tisk article a[href^="{path}?"][href$="#{anchor}"]').click()
        editor = page.locator("#" + anchor)
        count = editor.locator('input[inputmode="numeric"]')
        expect(count).to_have_value(initial)
        count.fill("7")
        slug = path.rsplit("/", 1)[1]
        inquiry = editor.locator(f'a.btn[href^="/kontakt?sluzba={slug}&"]')
        edited = inquiry.get_attribute("href")
        inquiry.click()

        form = page.locator("form")
        expect(form.locator('[name="oblast"] option:checked')).to_have_text(area)
        expect(form.locator('[name="rozmer"]')).to_have_value(size)
        expect(form.locator('[name="pocet"]')).to_have_value("7")
        description = form.locator('[name="popis"]').input_value()
        assert all(text in description for text in details), description

        form.locator(f'.form-prefill a[href^="{path}?"][href$="#{anchor}"]').click()
        expect(count).to_have_value("7")
        expect(inquiry).to_have_attribute("href", edited)


def check_wraps(page, base):
    page.goto(base + "/moravskoslezsky-kraj")
    page.locator(".header .nav[data-ready]").wait_for(state="attached")
    page.locator("main select").select_option(label="Krnov")
    page.locator('#nabidka a[href="/polepy?lokalita=Krnov"]').click()
    page.locator('.hero__actions a[href="#rozcestnik"]').click()
    directory = page.locator("#rozcestnik")
    expect(directory.locator("h2")).to_be_in_viewport()
    for slug, anchors in [
        ("polepy-aut", ["varianty"]), ("polepy-dodavek", ["varianty"]),
        ("polepy-vyloh", ["varianty", "cena"]), ("interierove-polepy", ["soukromi", "zadani"]),
        ("rezana-grafika", ["cena"]),
    ]:
        detail = f"/polepy/{slug}?lokalita=Krnov"
        row = directory.locator("article").filter(has=page.locator(f'a[href="{detail}"]'))
        expect(row.locator(f'a[href="/kontakt?sluzba={slug}&lokalita=Krnov#poptavka"]')).to_be_visible()
        for anchor in anchors:
            expect(row.locator(f'a[href="{detail}#{anchor}"]')).to_be_visible()

    directory.locator('a[href="/pruvodce/kolik-stoji-polep-auta?lokalita=Krnov#kalkulacka"]').click()
    editor = page.locator("#kalkulacka")
    editor.locator('label:has([name="vozidlo"][value="dodavka"])').click()
    editor.locator('label:has([name="rozsah"][value="castecny"])').click()
    editor.locator("#pocet-vozu").fill("3")
    editor.locator("#odstraneni").check()
    editor.locator('a.btn[href*="sluzba=polepy-dodavek"][href*="odstraneni=1"]').click()
    form = page.locator("#poptavka form")
    expect(form.locator('[name="pocet"]')).to_have_value("3")
    description = form.locator('[name="popis"]').input_value()
    for value in ("Krnov", "Dodávka", "částečný polep", "odstranění starého polepu"):
        assert value in description, description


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
            check_ostrava(page, url)
            check_ostrava_services(page, url)
            check_print(page, url)
            check_wraps(page, url)
            print(width, "OK")
            page.close()
        browser.close()
