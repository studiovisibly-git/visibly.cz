/** Doplňuje přepínače pod snímkem. Klávesnice i tlačítka fungují bez JS.
 * @param {HTMLFieldSetElement} group
 */
export function mountPhotoSwipe(group) {
  const choices = Array.from(group.querySelectorAll('input[type="radio"]'));
  const controller = new AbortController();
  const options = { passive: true, signal: controller.signal };
  let start;
  group.addEventListener("touchstart", event => {
    start = event.touches.length === 1 && event.target.closest(".media") ? event.touches[0] : null;
  }, options);
  group.addEventListener("touchend", event => {
    if (!start) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    start = null;
    if (Math.abs(dx) < Math.max(36, 1.5 * Math.abs(dy))) return;
    const next = choices.findIndex(item => item.checked) + (dx > 0 ? -1 : 1);
    choices[next]?.click();
  }, options);
  group.addEventListener("touchcancel", () => { start = null; }, options);
  return () => controller.abort();
}
