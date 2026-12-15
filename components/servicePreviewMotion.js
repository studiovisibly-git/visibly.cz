/** @param {HTMLElement} list */
export function mountServicePreviews(list) {
  const rows = Array.from(list.querySelectorAll("[data-service]"));
  if (!rows.length || !("ResizeObserver" in window)) return;
  const copies = rows.map(row => row.querySelector("[data-service-copy]"));
  const controller = new AbortController();
  const { signal } = controller;
  const mobile = matchMedia("(max-width: 720px)");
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
    const index = copies.findIndex(copy => copy.getBoundingClientRect().bottom > readingLine);
    select(rows[index < 0 ? rows.length - 1 : index]);
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(scroll);
  }

  function measure() {
    const preview = current.querySelector("[data-preview]");
    pinnedBottom = mobile.matches ? parseFloat(getComputedStyle(preview).top) + preview.offsetHeight : 0;
    // Na telefonu čteme pod snímkem. Na větším monitoru nesmí skok z úvodu přeskočit první volbu.
    readingLine = pinnedBottom
      ? pinnedBottom + Math.min(80, innerHeight * .11)
      : Math.min(innerHeight * .5, copies[0].offsetHeight * 1.28);
    list.style.setProperty("--last-height", copies.at(-1).offsetHeight + "px");
    schedule();
  }

  list.setAttribute("data-ready", "");
  select(rows[0]);
  list.addEventListener("pointermove", event => {
    // Přechod z textu na obrázek nesmí pod kurzorem zaměnit cíl odkazu.
    if (event.pointerType !== "mouse" || mobile.matches) return;
    const copy = event.target.closest("[data-service-copy]");
    if (copy) select(copy.closest("[data-service]"));
  }, { signal, passive: true });
  list.addEventListener("pointerleave", schedule, { signal });
  list.addEventListener("focusin", event => {
    if (!event.target.matches(":focus-visible")) return;
    const row = event.target.closest("[data-service]");
    if (!row) return;
    select(row);
    const box = row.querySelector("[data-service-copy]").getBoundingClientRect();
    if (box.top > readingLine || box.bottom < readingLine ||
        box.top < pinnedBottom || box.bottom > innerHeight - 24) {
      const top = pinnedBottom || Math.max(90, readingLine - box.height / 2);
      window.scrollBy({ top: box.top - top, behavior: "instant" });
    }
  }, { signal });
  window.addEventListener("scroll", schedule, { passive: true, signal });
  window.addEventListener("resize", measure, { signal });
  const observer = new ResizeObserver(measure);
  observer.observe(list);
  for (const copy of copies) observer.observe(copy);
  measure();
  return () => {
    controller.abort();
    observer.disconnect();
    cancelAnimationFrame(frame);
    current.removeAttribute("data-current");
    list.removeAttribute("data-ready");
    list.style.removeProperty("--last-height");
  };
}
