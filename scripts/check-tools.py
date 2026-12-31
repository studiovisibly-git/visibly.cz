"""Po sestavení webu ověří odkazy na nástroje v HTML a návrat z článku."""

import json
import sys
from urllib.parse import urlparse

from playwright.sync_api import expect, sync_playwright


def check_directory(browser, base):
    # Stejnou nabídku musí dostat i prohlížeč bez JavaScriptu.
    page = browser.new_page(java_script_enabled=False)
    page.route("**/*", lambda route: route.continue_()
               if route.request.url.startswith(base + "/") and route.request.resource_type == "document"
               else route.abort())
    assert page.goto(base + "/nastroje").status == 200
    expect(page.locator('header a[href="/nastroje"]')).to_have_count(0)
    expect(page.locator('footer a[href="/nastroje"]')).to_have_count(1)
    expect(page.locator("main section:has(a[data-tool])")).to_have_count(5)
    links = page.locator("main a[data-tool]").evaluate_all("links => links.map(a => a.getAttribute('href'))")
    assert len(set(links)) == len(links)
    schema = [json.loads(data) for data in page.locator('script[type="application/ld+json"]').all_text_contents()]
    listing = next(entry["mainEntity"] for entry in schema if entry.get("@type") == "CollectionPage")
    assert listing["numberOfItems"] == len(links)
    assert [entry["url"] for entry in listing["itemListElement"]] == ["https://www.visibly.cz" + link for link in links]

    targets = {}
    for link in links:
        path, anchor = link.split("#")
        targets.setdefault(path, []).append(anchor)
    for path, anchors in targets.items():
        assert page.goto(base + path).status == 200, path
        ids = page.locator("main [id]").evaluate_all("elements => elements.map(el => el.id)")
        for anchor in anchors:
            assert ids.count(anchor) == 1, f"{path}#{anchor}"
    print(f"Ověřeno {len(links)} odkazů na {len(targets)} stránkách.")
    page.close()


def check_search(browser, base):
    page = browser.new_page(viewport={"width": 390, "height": 844})
    page.route("**/*", lambda route: route.continue_()
               if route.request.url.startswith(base + "/") and route.request.method == "GET" else route.abort())
    page.add_init_script('localStorage.setItem("visibly-cookies",JSON.stringify({v:1,analytics:false,embeds:false}))')
    page.goto(base + "/pruvodce")
    page.locator('main a[href="/nastroje"]').click()
    search = page.get_by_role("searchbox", name="Hledat nástroj")
    search.fill("qr kod")
    page.locator('main a[href="#tiskova-data"]').click()
    page.locator("main a[data-tool]").click()
    expect(page.locator("#nastroj")).to_be_in_viewport()
    page.go_back()
    expect(search).to_have_value("qr kod")
    page.get_by_role("button", name="Vymazat hledání").click()
    expect(page.locator("main section:has(a[data-tool])")).to_have_count(5)
    page.close()


if __name__ == "__main__":
    url = sys.argv[1].rstrip("/") if len(sys.argv) > 1 else "http://localhost:3000"
    if urlparse(url).hostname not in ("localhost", "127.0.0.1", "::1"):
        sys.exit("Použijte lokální adresu sestaveného webu.")
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        check_directory(browser, url)
        check_search(browser, url)
        browser.close()
