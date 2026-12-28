/** @param {HTMLElement} list */
export function mountServicePreviews(list) {
  const mobile = matchMedia("(max-width: 720px)");
  let cleanup;
  function updateLayout() {
    cleanup?.();
    cleanup = mobile.matches ? undefined : pinPreviews(list);
  }
  updateLayout();
  mobile.addEventListener("change", updateLayout);
  return () => {
    mobile.removeEventListener("change", updateLayout);
    cleanup?.();
  };
}

/** @param {HTMLElement} list */
function pinPreviews(list) {
  const rows = Array.from(list.querySelectorAll("[data-service]"));
  if (!rows.length || !("ResizeObserver" in window)) return;
  const copies = rows.map(row => row.querySelector("[data-service-copy]"));
  const controller = new AbortController();
  const { signal } = controller;
  let current;
  let frame = 0;
  let readingLine;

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
    readingLine = Math.min(innerHeight * .5, copies[0].offsetHeight * 1.28);
    schedule();
  }

  list.setAttribute("data-ready", "");
  select(rows[0]);
  list.addEventListener("pointermove", event => {
    // Přechod z textu na obrázek nesmí pod kurzorem zaměnit cíl odkazu.
    if (event.pointerType !== "mouse") return;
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
        box.top < 0 || box.bottom > innerHeight - 24) {
      const top = Math.max(90, readingLine - box.height / 2);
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
  };
}
