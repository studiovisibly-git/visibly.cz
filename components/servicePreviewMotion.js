/** @param {HTMLElement} list */
export function mountServicePreviews(list) {
  const rows = Array.from(list.querySelectorAll("[data-service]"));
  if (!rows.length) return;
  const copies = rows.map(row => row.querySelector("[data-service-copy]"));
  const preview = rows[0].querySelector("[data-preview]");
  const controller = new AbortController();
  const { signal } = controller;
  let current;
  let frame = 0;
  let readingLine;
  let pinnedBottom;

  function select(row) {
    if (row === current) return;
    current?.removeAttribute("data-current");
    current = row;
    current.setAttribute("data-current", "");
  }

  function scroll() {
    frame = 0;
    const rect = list.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > innerHeight) return;
    // Na telefonu čteme hned pod připnutým kruhem.
    const index = copies.findIndex(copy => copy.getBoundingClientRect().bottom > readingLine);
    select(rows[index < 0 ? rows.length - 1 : index]);
    list.style.removeProperty("--drift-x");
    list.style.removeProperty("--drift-y");
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(scroll);
  }

  function measure() {
    const style = getComputedStyle(preview);
    pinnedBottom = style.position === "sticky" ? parseFloat(style.top) + preview.offsetHeight : 0;
    // Na vysokém displeji by střed okna po skoku na výběr přeskočil první službu.
    readingLine = pinnedBottom
      ? pinnedBottom + Math.min(110, innerHeight * .15)
      : Math.min(innerHeight * .52, copies[0].offsetHeight * 1.5);
    list.style.setProperty("--last-height", copies.at(-1).offsetHeight + "px");
    schedule();
  }

  function point(event) {
    // Dotyk a nehybná myš při jízdě kolečkem nesmějí přebít výběr podle čtení.
    if (event.pointerType !== "mouse") return;
    const row = event.target.closest("[data-service]");
    if (!row) return;
    select(row);
    const box = row.querySelector("[data-service-copy]").getBoundingClientRect();
    const drift = ratio => Math.max(-12, Math.min(12, (ratio - .5) * 24)) + "px";
    list.style.setProperty("--drift-x", drift((event.clientY - box.top) / box.height));
    list.style.setProperty("--drift-y", drift((event.clientX - box.left) / box.width));
  }

  list.setAttribute("data-ready", "");
  select(rows[0]);
  list.addEventListener("pointermove", point, { signal, passive: true });
  list.addEventListener("pointerleave", schedule, { signal });
  list.addEventListener("focusin", event => {
    const row = event.target.closest("[data-service]");
    if (!row) return;
    select(row);
    // Po Tabu má zůstat vidět celá volba včetně poptávky. Dotyk ani klik
    // neposouvá stránku pod prstem před aktivací odkazu.
    if (!event.target.matches(":focus-visible")) return;
    const box = row.querySelector("[data-service-copy]").getBoundingClientRect();
    if (box.top > readingLine || box.bottom < readingLine ||
        box.top < pinnedBottom || box.bottom > innerHeight - 64) {
      const top = pinnedBottom || readingLine - box.height / 2;
      window.scrollBy({ top: box.top - top, behavior: "instant" });
    }
  }, { signal });
  window.addEventListener("scroll", schedule, { passive: true, signal });
  window.addEventListener("resize", measure, { signal });
  const observer = new ResizeObserver(measure);
  observer.observe(list);
  observer.observe(copies.at(-1));
  measure();
  return () => {
    controller.abort();
    observer.disconnect();
    cancelAnimationFrame(frame);
    current.removeAttribute("data-current");
    list.removeAttribute("data-ready");
    for (const prop of ["--drift-x", "--drift-y", "--last-height"]) list.style.removeProperty(prop);
  };
}
