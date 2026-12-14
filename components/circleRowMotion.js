/** @param {HTMLElement} row */
export function mountCircleRow(row) {
  const enabled = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 992px) and (prefers-reduced-motion: no-preference)");
  const events = new AbortController();
  const { signal } = events;
  const normalize = value => Math.max(-1, Math.min(1, value * 2 - 1));
  let active;

  function reset() {
    if (!active) return;
    for (const name of ["--circle-x", "--circle-y", "--circle-text-x", "--circle-text-y"]) {
      active.style.removeProperty(name);
    }
    active = null;
  }

  function move(event) {
    if (!enabled.matches || event.pointerType !== "mouse") return;
    const chip = event.currentTarget;
    const { left, top, width, height } = chip.getBoundingClientRect();
    if (!width || !height) return;
    const dx = normalize((event.clientX - left) / width);
    const dy = normalize((event.clientY - top) / height);
    active = chip;
    chip.style.setProperty("--circle-x", -10 * dx + "px");
    chip.style.setProperty("--circle-y", -10 * dy + "px");
    // V Circle se nápis pohybuje po prohozených osách.
    chip.style.setProperty("--circle-text-x", -5 * dy + "px");
    chip.style.setProperty("--circle-text-y", -5 * dx + "px");
  }

  for (const chip of row.querySelectorAll(".circle-chip")) {
    chip.addEventListener("pointermove", move, { signal, passive: true });
    chip.addEventListener("pointerleave", reset, { signal });
    chip.addEventListener("pointercancel", reset, { signal });
  }
  enabled.addEventListener("change", reset, { signal });
  return () => {
    events.abort();
    reset();
  };
}
