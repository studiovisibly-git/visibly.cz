// Stejné ovládání v aplikaci i v přenosném HTML pilotu.
/** @param {HTMLElement} root */
export function mountWorkStrip(root) {
  const track = root.querySelector("[data-strip-track]");
  const controls = root.querySelector("[data-strip-controls]");
  const prev = controls.querySelector("[data-strip-prev]");
  const next = controls.querySelector("[data-strip-next]");
  const current = controls.querySelector("[data-strip-current]");
  const total = controls.querySelector("[data-strip-total]");
  const items = Array.from(track.children);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const events = new AbortController();
  const { signal } = events;
  const number = value => String(value).padStart(2, "0");
  let step, end, perView;

  // Počítáme celé viditelné fotografie. Na telefonu je to jedna,
  // na desktopu rozsah, který se při posledním posunu zarovná zprava.
  function showPosition() {
    if (controls.hidden) return;
    const x = track.scrollLeft;
    const atEnd = x >= end - 1;
    const first = atEnd ? items.length - perView + 1 : Math.max(1, Math.round(x / step) + 1);
    const label = perView === 1 ? number(first) : number(first) + "–" + number(first + perView - 1);
    if (current.textContent !== label) current.textContent = label;
    prev.setAttribute("aria-disabled", String(x <= 1));
    next.setAttribute("aria-disabled", String(atEnd));
  }

  function measure() {
    end = track.scrollWidth - track.clientWidth;
    controls.hidden = !items.length || end <= 1;
    if (controls.hidden) return;
    step = items[0].getBoundingClientRect().width;
    perView = Math.max(1, Math.floor(track.clientWidth / step));
    total.textContent = number(items.length);
    showPosition();
  }

  function move(direction) {
    if (controls.hidden) return;
    const x = track.scrollLeft;
    const index = direction > 0 ? Math.floor((x + 1) / step) + 1 : Math.ceil((x - 1) / step) - 1;
    track.scrollTo({
      left: Math.max(0, Math.min(end, index * step)),
      behavior: reduced.matches ? "instant" : "smooth",
    });
  }

  prev.addEventListener("click", () => move(-1), { signal });
  next.addEventListener("click", () => move(1), { signal });
  track.addEventListener("scroll", showPosition, { signal, passive: true });
  root.addEventListener("keydown", event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    const direction = event.key === "ArrowRight" ? 1 : -1;
    if (controls.contains(event.target)) {
      event.preventDefault();
      move(direction);
    } else if (items.includes(event.target)) {
      event.preventDefault();
      items[items.indexOf(event.target) + direction]?.focus();
    }
  }, { signal });

  const size = new ResizeObserver(measure);
  size.observe(track);
  measure();
  return () => {
    events.abort();
    size.disconnect();
  };
}
