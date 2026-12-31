/** Progressive enhancement over server-rendered WorkCards. Also mounted by the HTML pilot.
 * @param {HTMLElement} root
 * @param {(src: string) => string} [imageURL]
 * @param {(slug: string) => void} [onService]
 */
export function mountPortfolio(root, imageURL = src => src, onService = () => {}) {
  const size = 12;
  const motion = matchMedia("(prefers-reduced-motion: no-preference)");
  const controller = new AbortController();
  const on = (el, type, fn) => el.addEventListener(type, fn, { signal: controller.signal });
  const one = selector => root.querySelector(selector);
  const all = selector => [...root.querySelectorAll(selector)];
  const tabs = all("[data-filter]");
  const services = all("[data-service]");
  const places = all("[data-place]");
  const clearPlace = one("[data-clear-place]");
  const serviceLink = one("[data-service-link]");
  const serviceLabel = one("[data-service-link] .link-label");
  const inquiry = { textil: "reklamni-textil", tisk: "tisk", polepy: "polepy", reklama: "reklama" };
  const modes = all("[data-mode]");
  const gallery = one("[data-gallery]");
  const filters = one("[data-filters]");
  const anchor = one("#prace");
  const panel = one("#sluzby");
  const toggle = one("[data-toggle]");
  const selection = one("[data-selection]");
  const line = one("[data-underline]");
  const more = one("[data-more]");
  const cards = all("[data-work]").map(el => ({
    el, tags: el.dataset.work.split(" "), views: JSON.parse(el.dataset.shots),
    // The portable HTML pilot may only supply the original single-city label.
    places: el.dataset.places ? JSON.parse(el.dataset.places) : [el.querySelector("[data-city]").textContent],
    img: el.querySelector("[data-photo] img"), label: el.querySelector("h2 .link-label"),
    detail: el.querySelector("[data-detail]"),
  }));
  let active = tabs[0];
  let page = 1;
  let shown = [];
  let previousKey;

  function underline() {
    // At phone widths the buttons wrap, so both axes matter.
    const bottom = active.offsetTop + active.offsetHeight;
    line.style.width = active.offsetWidth + "px";
    line.style.translate = active.offsetLeft + "px " + (bottom - 2) + "px";
  }
  function expand(open) {
    toggle.setAttribute("aria-expanded", String(open));
    panel.inert = !open;
    if (open && motion.matches) {
      panel.querySelectorAll('[role="group"]').forEach((group, i) => {
        group.animate([{ opacity: 0, transform: "translateY(18px)" }, { opacity: 1, transform: "none" }],
          { duration: 420, delay: 50 + i * 44, fill: "backwards", easing: "cubic-bezier(.22,1,.36,1)" });
      });
    }
  }

  // Keep the pixels in a visible slot, even when the next project is a different
  // card. A canvas doesn't re-request no-store photos or alter the link's alt text.
  function snapshot(card) {
    if (!card?.img) return;
    const r = card.img.parentElement.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight || !r.width) return;
    const frame = document.createElement("canvas");
    frame.setAttribute("aria-hidden", "true");
    const side = Math.round(r.width * Math.min(devicePixelRatio, 2));
    frame.width = frame.height = side;
    const ctx = frame.getContext("2d");
    if (!ctx) return;
    const { img, cover } = card;
    const crop = Math.min(img.naturalWidth, img.naturalHeight);
    if (crop) {
      ctx.drawImage(img, (img.naturalWidth - crop) / 2, (img.naturalHeight - crop) / 2, crop, crop, 0, 0, side, side);
    } else if (!cover) return;
    // Rapid input can interrupt a dissolve. Start from the composite on screen.
    if (cover) {
      ctx.globalAlpha = crop ? Number(getComputedStyle(cover).opacity) : 1;
      ctx.drawImage(cover, 0, 0, side, side);
    }
    return frame;
  }

  function updateCaption(card) {
    if (card.label.textContent === card.shot.title) return;
    card.label.textContent = card.shot.title;
    if (motion.matches && card.cover) {
      card.label.parentElement.animate([{translate: "0 .38em"}, {translate: "0 0"}],
        {duration: 500, easing: "cubic-bezier(.22,1,.36,1)"});
    }
  }

  async function dissolve(card, frame) {
    const {img} = card;
    const photo = card.detail.parentElement;
    photo.classList.remove("pilot-entering");
    photo.classList.add("pilot-entered");
    img.parentElement.append(frame);
    card.cover = frame;
    try {
      await img.decode();
      if (!frame.isConnected || controller.signal.aborted) return;
      updateCaption(card);
      if (motion.matches) {
        await frame.animate([{opacity:1}, {opacity:0}], {
          duration:480, easing:"cubic-bezier(.36,.04,.22,1)", fill:"forwards",
        }).finished;
      }
    } catch {
      // Another selection can cancel decoding. Never uncover the replacement frame.
    } finally {
      frame.remove();
      if (card.cover === frame) {
        card.cover = null;
        if (!controller.signal.aborted) updateCaption(card);
      }
    }
  }

  function showPhoto(card, shot) {
    if (card.shot === shot) return;
    const other = card.views.find(v => v.src && v.src !== shot.src);
    card.secondary = shot.detail || other?.src;
    card.detail.removeAttribute("data-loaded");
    card.detail.style.backgroundImage = "";
    if (card.img && shot.src && shot.src !== (card.shot ?? card.views[0]).src) {
      if (shot.src === card.views[0].src) {
        if (card.srcset) card.img.srcset = card.srcset;
        card.img.src = card.src;
      } else {
        card.img.removeAttribute("srcset");
        card.img.src = imageURL(shot.src);
      }
    }
    if (card.img) card.img.alt = shot.alt;
    card.shot = shot;
  }

  function reveal(card) {
    if (!card.secondary || root.dataset.view !== "galerie" || card.detail.hasAttribute("data-loaded")) return;
    const source = card.secondary;
    const image = new Image();
    image.onload = () => {
      if (source !== card.secondary) return;
      card.detail.style.backgroundImage = 'url("' + image.src + '")';
      card.detail.setAttribute("data-loaded", "");
    };
    image.src = imageURL(source);
  }
  for (const card of cards) {
    card.src = card.img?.src;
    card.srcset = card.img?.srcset;
    const photo = card.detail.parentElement;
    on(photo, "pointerenter", e => { if (e.pointerType === "mouse") reveal(card); });
    on(card.el, "focus", () => { if (card.el.matches(":focus-visible")) reveal(card); });
    on(photo, "pointermove", e => {
      if (!motion.matches || e.pointerType !== "mouse" || root.dataset.view !== "galerie") return;
      const r = photo.getBoundingClientRect();
      const position = n => 29 + 42 * Math.min(1, Math.max(0, n)) + "%";
      card.detail.style.setProperty("--x", position((e.clientX - r.left) / r.width));
      card.detail.style.setProperty("--y", position((e.clientY - r.top) / r.height));
    });
  }

  function setCount(button, count) {
    button.querySelector("sup").textContent = count;
    button.disabled = !count;
  }

  function render(action) {
    const params = new URLSearchParams(location.protocol === "file:" ? location.hash.slice(1) : location.search);
    const key = params.get("sluzba");
    const service = services.find(b => b.dataset.service === key);
    active = tabs.find(b => service ? b.dataset.tags?.split(" ").includes(key) : b.dataset.filter === key) ?? tabs[0];
    const tags = service ? [key] : active.dataset.tags?.split(" ") ?? [];
    const view = params.get("zobrazeni") === "seznam" ? "seznam" : "galerie";
    const byService = cards.filter(card => !tags.length || card.tags.some(t => tags.includes(t)));
    const city = places.find(b => b.dataset.place.toLocaleLowerCase("cs") === params.get("mesto")
      && byService.some(card => card.places.includes(b.dataset.place)));
    const local = card => !city || card.places.includes(city.dataset.place);
    const matches = byService.filter(local);
    const region = cards.filter(local);
    const filterKey = [service?.dataset.service || active.dataset.filter, city?.dataset.place].join("/");
    page = Math.min(Math.ceil(matches.length / size), Math.max(1, Math.floor(Number(params.get("strana"))) || 1));
    const visible = matches.slice(0, page * size);
    const remaining = matches.length - visible.length;
    const positions = new Map(visible.map((card, i) => [card, i]));

    const shots = visible.map(c => c.views.find(v => v.tags.some(t => tags.includes(t))) ?? c.views[0]);
    const filtering = previousKey !== undefined && previousKey !== filterKey && root.dataset.view === view;
    const frames = filtering ? visible.map((card, i) => {
      const last = shown[i];
      if (!last || !card.img || (card === last && last.shot?.src === shots[i].src)) return;
      return snapshot(last);
    }) : [];
    const previous = shown;
    for (const [i, card] of shown.entries()) {
      if (card.cover && (visible[i] !== card || card.shot?.src !== shots[i].src)) {
        card.cover.remove();
        card.cover = null;
      }
    }
    previousKey = filterKey;
    shown = visible;
    root.dataset.view = view;
    tabs.forEach(b => {
      b.setAttribute("aria-pressed", String(b === active));
      const group = b.dataset.tags?.split(" ");
      setCount(b, group ? region.filter(c => c.tags.some(t => group.includes(t))).length : region.length);
    });
    services.forEach(b => {
      b.setAttribute("aria-pressed", String(b === service));
      setCount(b, region.filter(c => c.tags.includes(b.dataset.service)).length);
    });
    places.forEach(b => {
      b.setAttribute("aria-pressed", String(b === city));
      setCount(b, byService.filter(c => c.places.includes(b.dataset.place)).length);
    });
    clearPlace.hidden = !city;
    if (city) {
      clearPlace.querySelector("span").textContent = city.dataset.place;
      clearPlace.setAttribute("aria-label", "Zrušit filtr města " + city.dataset.place);
    }
    onService(service?.dataset.service || inquiry[active.dataset.filter] || "");
    modes.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.mode === view)));
    selection.hidden = !service;
    if (service) {
      const label = service.firstElementChild.textContent;
      const linkText = active.dataset.filter === "technologie" ? "O technologii" : "O službě";
      serviceLink.href = service.dataset.href;
      if (serviceLabel) serviceLabel.textContent = linkText;
      serviceLink.setAttribute("aria-label", linkText + " " + label);
      selection.querySelector("span").textContent = label;
      selection.querySelector("button").setAttribute("aria-label", "Zrušit filtr " + label);
    }
    gallery.toggleAttribute("data-even", visible.length % 2 === 0);
    for (const card of cards) {
      const i = positions.get(card);
      card.el.hidden = i === undefined;
      if (card.el.hidden) continue;
      card.el.dataset.side = i % 2 ? "right" : "left";
      showPhoto(card, shots[i]);
      if ((!frames[i] && !card.cover) || previous[i] !== card) updateCaption(card);
      if (frames[i]) dissolve(card, frames[i]);
    }
    one("[data-status]").textContent = "Zobrazeno " + visible.length + " z " + matches.length + " realizací.";
    more.hidden = !remaining;
    more.textContent = "Další realizace (" + remaining + ")";
    underline();
    if (action === "more") {
      const first = visible[(page - 1) * size]?.el;
      first?.focus({preventScroll:true});
      first?.scrollIntoView({block:"start", behavior:"instant"});
    }
  }

  function change(values, action = "change") {
    const file = location.protocol === "file:";
    const url = new URL(location.href);
    const params = file ? new URLSearchParams(url.hash.slice(1)) : url.searchParams;
    for (const [k,v] of Object.entries(values)) {
      if (v) params.set(k, v);
      else params.delete(k);
    }
    url.hash = file ? params.toString() : "";
    if (url.href !== location.href) history.pushState(null, "", url);
    else { expand(false); return; }
    expand(false);
    if (action !== "more" && anchor.getBoundingClientRect().top < parseFloat(getComputedStyle(anchor).scrollMarginTop)) {
      anchor.scrollIntoView({behavior: "instant"});
    }
    render(action);
  }

  tabs.forEach(b => on(b, "click", () => change({ sluzba: b.dataset.filter, strana: "" })));
  modes.forEach(b => on(b, "click", () => change({ zobrazeni: b.dataset.mode === "galerie" ? "" : b.dataset.mode })));
  on(toggle, "click", () => expand(panel.inert));
  places.forEach(b => on(b, "click", () => {
    toggle.focus({preventScroll:true});
    change({mesto:b.getAttribute("aria-pressed") === "true" ? "" : b.dataset.place.toLocaleLowerCase("cs"), strana:""});
  }));
  on(clearPlace, "click", () => {
    change({mesto:"", strana:""});
    active.focus({preventScroll:true});
  });
  services.forEach(b => on(b, "click", () => {
    toggle.focus({preventScroll:true});
    change({ sluzba: b.getAttribute("aria-pressed") === "true" ? "" : b.dataset.service, strana: "" });
  }));
  on(one("[data-clear]"), "click", () => {
    change({sluzba:"", strana:""});
    active.focus({preventScroll:true});
  });
  on(more, "click", () => change({strana:String(page + 1)}, "more"));
  on(one('a[href="#prace"]'), "click", e => {
    e.preventDefault();
    active.focus({preventScroll:true});
    anchor.scrollIntoView({behavior:motion.matches ? "smooth" : "instant"});
  });
  on(document, "keydown", e => {
    if (e.key === "Escape" && !panel.inert) {
      expand(false);
      toggle.focus();
    }
  });
  on(document, "click", e => { if (!panel.inert && !filters.contains(e.target)) expand(false); });
  on(window, "popstate", () => { expand(false); render(); });
  root.setAttribute("data-ready", "");
  render();
  const resize = new ResizeObserver(underline);
  resize.observe(filters);
  resize.observe(tabs[0].parentElement);
  document.fonts.ready.then(underline);
  const frame = requestAnimationFrame(() => line.setAttribute("data-measured",""));
  return () => {
    controller.abort();
    // A remount on a filtered URL must capture the original responsive image.
    for (const card of cards) {
      card.cover?.remove();
      card.cover = null;
      if (card.shot) {
        showPhoto(card, card.views[0]);
        updateCaption(card);
      }
    }
    cancelAnimationFrame(frame);
    resize.disconnect();
  };
}
