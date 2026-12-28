"""Kontrola nástupů nad lokálním produkčním sestavením. Vyžaduje Python Playwright a Chromium."""

import sys
from urllib.parse import urlsplit
from xml.etree import ElementTree

from playwright.sync_api import sync_playwright


BASE = sys.argv[1].rstrip("/") if len(sys.argv) > 1 else "http://localhost:3000"

# Zrychlíme až spuštěné animace. Průchod hranicí viditelnosti,
# pořadí snímků i výběr animace zůstávají na prohlížeči.
SCROLL = """async () => {
  await document.fonts.ready;
  const frame = () => new Promise(resolve => requestAnimationFrame(resolve));
  const seen = new Set();
  const problems = new Set();
  const main = document.querySelector("main");
  if (!main.querySelector("[data-pilot-enter]")) problems.add("chybí nástupy");
  if (main.querySelector("[data-pilot-enter] [data-pilot-enter]")) problems.add("vnořené nástupy");
  for (const h of main.querySelectorAll("h2:not(.sr-only)")) {
    if (h.offsetHeight && !h.closest("[data-pilot-enter]") && !h.querySelector("[data-pilot-enter]"))
      problems.add("nadpis bez nástupu: " + h.innerText);
  }
  for (let i = 0; i < 80; i++) {
    scrollTo({ top: i * innerHeight * .7, behavior: "instant" });
    await frame();
    await frame();
    await frame();
    for (const e of main.querySelectorAll("[data-pilot-enter]")) {
      const box = e.getBoundingClientRect();
      if (box.height && box.width && box.bottom > 0 && box.top < innerHeight * .77 &&
          box.right > 0 && box.left < innerWidth && e.checkVisibility()) seen.add(e);
      if (e.matches('.pilot-entering[data-pilot-enter="heading"]') &&
          getComputedStyle(e).getPropertyValue("--pilot-in-x").trim() !== "-100px")
        problems.add("jiný směr nadpisu: " + e.innerText);
    }
    for (const a of document.getAnimations()) {
      if (a.animationName?.startsWith("pilot-") && a.playState === "running") a.finish();
    }
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) break;
  }
  await frame();
  await frame();
  for (const e of seen) {
    if (e.isConnected && (!e.classList.contains("pilot-entered") || getComputedStyle(e).opacity === "0"))
      problems.add("nedokončený nástup: " + e.outerHTML.slice(0, 100));
  }
  return [...problems];
}"""


def check(browser, width, height):
    mobile = width < 700
    context = browser.new_context(viewport={"width": width, "height": height},
                                  is_mobile=mobile, has_touch=mobile, reduced_motion="no-preference")
    sitemap = ElementTree.fromstring(context.request.get(BASE + "/sitemap.xml").body())
    paths = [urlsplit(link.text).path or "/" for link in sitemap.findall(".//{*}loc")]
    assert paths
    missing = "/chybejici-stranka"
    failures = []
    for path in [*paths, missing]:
        page = context.new_page()
        # Změny rozložení řídí rozměry médií v HTML. Test nástupů nepotřebuje videa, fotky ani API.
        session = context.new_cdp_session(page)
        session.send("Network.enable")
        session.send("Network.setBlockedURLs", {"urls": [
            "*/_next/image*", "*/images/*", "*/video/*", "*/api/*", "*://onlinecatalog.malfini.com/*",
        ]})
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        response = page.goto(BASE + path, wait_until="domcontentloaded")
        assert response.status == (404 if path == missing else 200), (path, response.status)
        page.wait_for_selector("main .pilot-motion-ready", state="attached")
        errors.extend(page.evaluate(SCROLL))
        if errors:
            failures.append((width, path, errors))
            print(width, path, errors, flush=True)
        page.close()
    context.close()
    print(f"{width} × {height} – ověřeno {len(paths)} stránek a 404", flush=True)
    return failures


if __name__ == "__main__":
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch()
        failures = check(browser, 1440, 900)
        failures.extend(check(browser, 390, 844))
        browser.close()
        if failures:
            sys.exit(f"Počet neúspěšných kontrol – {len(failures)}")
