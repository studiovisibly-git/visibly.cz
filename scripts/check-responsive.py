"""Kontrola úvodu a mobilního menu nad místním sestavením. Vyžaduje Python Playwright."""

import sys

from playwright.sync_api import expect, sync_playwright


def check_early_scroll(page, base, position, *, reload=False):
    page.set_viewport_size({"width": 390, "height": 780})
    # Uživatel začne číst dřív, než dorazí písmo a JavaScript.
    pending = []

    def delay(route):
        if route.request.resource_type in ("font", "script"):
            pending.append(route)
        else:
            route.fallback()

    page.route("**/*", delay)
    if reload:
        page.reload(wait_until="commit")
    else:
        page.goto(base + "/", wait_until="commit")
    page.locator("#rozcestnik").wait_for(state="attached")
    page.wait_for_function("document.body.scrollHeight > 2000")
    # Playwright pro WebKit nemá gesto tažení. Napodobíme událost a nativní posun.
    page.evaluate("window.dispatchEvent(new Event('touchmove'))")
    page.evaluate("y => window.scrollTo({top: y, behavior: 'instant'})", position)
    top = page.locator("#rozcestnik").evaluate("el => el.offsetTop")
    # Při prvním tahu se schová lišta Safari ještě před dokončením načítání.
    page.set_viewport_size({"width": 390, "height": 844})
    page.unroute("**/*", delay)
    for route in pending:
        route.fallback()
    page.wait_for_load_state("load")
    page.locator(".header .nav[data-ready]").wait_for(state="attached")
    page.evaluate("document.fonts.ready")
    page.locator(".hero--home").evaluate("""el => Promise.all(
        el.getAnimations({subtree: true}).filter(a => a.effect.getTiming().iterations !== Infinity)
            .map(a => a.finished.catch(() => {}))
    )""")
    assert abs(page.locator("#rozcestnik").evaluate("el => el.offsetTop") - top) <= 4
    page.wait_for_function("history.scrollRestoration === 'auto'")
    actual = page.evaluate("scrollY")
    assert abs(actual - position) <= 4, (reload, position, actual)


def check(page, base):
    page.add_init_script('localStorage.setItem("visibly-cookies", JSON.stringify({v:1, analytics:false, embeds:false}))')

    check_early_scroll(page, base, 480)
    page.evaluate("window.scrollTo({top: 0, behavior: 'instant'})")
    check_early_scroll(page, base, 210, reload=True)

    palette = page.get_by_role("button", name="Barevný vzorník")
    page.evaluate("window.scrollTo({top: 480, behavior: 'instant'})")
    for expanded in ("false", "true"):
        box = palette.bounding_box()
        page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
        expect(palette).to_have_attribute("aria-expanded", expanded)
        palette.evaluate("el => Promise.all(el.getAnimations({subtree: true}).map(a => a.finished.catch(() => {})))")
        assert abs(page.evaluate("scrollY") - 480) <= 4

    # Po dojezdu uvolnit vrstvy listů i v případě, že paleta zůstala v záběru.
    leaf = palette.locator("[style]").first
    expect(leaf).to_have_css("will-change", "auto")
    padding = page.evaluate("getComputedStyle(document.documentElement).scrollPaddingBottom")
    expect(page.locator(".mobile-cta")).to_have_attribute("inert", "")

    # Schování lišty během dalšího tahu nesmí znovu nastartovat paletu
    # ani měnit měřítko fotek ve chvíli, kdy se objevují služby.
    for y, h in [(520, 780), (600, 805), (680, 844)]:
        page.evaluate("y => window.scrollTo({top: y, behavior: 'instant'})", y)
        page.set_viewport_size({"width": 390, "height": h})
        page.evaluate("new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))")
        assert abs(page.evaluate("scrollY") - y) <= 4
        assert palette.evaluate("el => !el.getAnimations({subtree: true}).some(a => a.playState === 'running')")
    image = page.locator(".showcase__media").first
    expect(image).to_have_css("opacity", "1")
    expect(image.locator(".media__parallax")).to_have_css("transform", "none")

    # Zpomalíme nové otevření, aby během testu nemohlo doběhnout samo.
    # Ani rychlý přejezd přes vzorník nesmí změnit odsazení dokumentu.
    if page.evaluate("matchMedia('(prefers-reduced-motion: no-preference)').matches"):
        palette.evaluate("el => el.click()")
        expect(palette).to_have_attribute("aria-expanded", "false")
        palette.evaluate("el => Promise.all(el.getAnimations({subtree: true}).map(a => a.finished))")
        palette.evaluate("el => el.click()")
        expect(palette).to_have_attribute("aria-expanded", "true")
        palette.evaluate("""el => {
          const opening = el.getAnimations({subtree: true})
            .filter(a => a.effect.target.parentElement === el.firstElementChild);
          if (!opening.length) throw Error('Vzorník se nerozevírá');
          for (const a of opening) a.playbackRate = .05;
        }""")
        expect(palette).to_have_attribute("data-moving", "")
    page.evaluate("window.scrollTo({top: 1350, behavior: 'instant'})")
    page.locator(".mobile-cta:not([inert])").wait_for()
    expect(leaf).to_have_css("will-change", "auto", timeout=2500)
    expect(palette).to_have_attribute("aria-expanded", "true")
    assert page.evaluate("getComputedStyle(document.documentElement).scrollPaddingBottom") == padding
    assert page.evaluate("parseFloat(getComputedStyle(document.documentElement).scrollPaddingBottom) > 0")
    page.evaluate("window.scrollTo({top: 0, behavior: 'instant'})")
    expect(page.locator(".mobile-cta")).to_have_attribute("inert", "")
    expect(leaf).to_have_css("will-change", "auto")
    for w, h in [(320, 568), (600, 960), (768, 1024), (1024, 768), (1366, 768), (1920, 1080), (2560, 1440)]:
        page.set_viewport_size({"width": w, "height": h})
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), w
        assert page.locator(".hero--home .btn").evaluate("el => el.getBoundingClientRect().bottom <= innerHeight"), w
        if w >= 600:
            assert page.locator(".hero--home .hero__media").evaluate(
                "el => el.getBoundingClientRect().bottom <= innerHeight"), w

    page.set_viewport_size({"width": 390, "height": 844})
    page.evaluate("window.scrollTo({top: 1650, behavior: 'instant'})")
    page.locator(".mobile-cta:not([inert])").wait_for()
    expect(leaf).to_have_css("will-change", "auto")
    menu = page.locator("#mobile-menu")

    def tap_toggle():
        # Locator.tap() ve WebKitu sám odroluje stránku ke středu pevné hlavičky.
        box = page.locator(".header .nav-toggle").bounding_box()
        page.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
        menu.wait_for(state="visible")

    tap_toggle()
    menu.locator(".mobile-menu__close").tap()
    menu.wait_for(state="hidden")
    assert page.evaluate("Math.abs(scrollY - 1650) < 4 && document.activeElement.matches('.nav-toggle')")

    tap_toggle()
    page.wait_for_function("getComputedStyle(document.querySelector('.mobile-cta')).visibility === 'hidden'")
    # Sledujeme každý snímek, i když se lišta před kontrolou cílové stránky zase skryje.
    page.evaluate("""() => {
      window.flashes = [];
      function sample() {
        const bar = document.querySelector('.mobile-cta');
        if (bar && getComputedStyle(bar).visibility === 'visible' && Number(getComputedStyle(bar).opacity) > .02)
          window.flashes.push([location.pathname, scrollY]);
        window.sampleId = requestAnimationFrame(sample);
      }
      sample();
    }""")
    menu.locator('a.mobile-nav__hub[href="/tisk"]').tap()
    page.wait_for_url(base + "/tisk")
    menu.wait_for(state="hidden")
    page.wait_for_timeout(600)
    flashes = page.evaluate("() => { cancelAnimationFrame(window.sampleId); return window.flashes; }")
    assert flashes == [], flashes
    assert page.evaluate("scrollY < 4")
    # I po výměně úvodního odkazu za regionální patří lišta až pod úvod.
    bar = page.locator(".mobile-cta")
    expect(bar).to_have_attribute("inert", "")
    page.evaluate("window.scrollTo({top: 1550, behavior: 'instant'})")
    expect(bar).not_to_have_attribute("inert", "")
    page.evaluate("window.scrollTo({top: 0, behavior: 'instant'})")
    expect(bar).to_have_attribute("inert", "")


if __name__ == "__main__":
    url = sys.argv[1].rstrip("/") if len(sys.argv) > 1 else "http://localhost:3000"
    engines = sys.argv[2:] or ["chromium"]
    with sync_playwright() as pw:
        for name in engines:
            browser = getattr(pw, name).launch()
            for motion in ["no-preference", "reduce"]:
                check(browser.new_page(is_mobile=True, has_touch=True, reduced_motion=motion), url)
                print(name, motion, "OK")
            browser.close()
