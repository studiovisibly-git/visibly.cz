// Jedna logika pro přehrávání na webu i v přenosném pilotu.
/** @param {HTMLVideoElement} video */
export function mountVideo(video) {
  const button = video.parentElement.querySelector("[data-video-toggle]");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const events = new AbortController();
  const { signal } = events;
  let visible = false;
  let stopped = reduced.matches;

  function update() {
    if (!button) return;
    button.toggleAttribute("data-playing", !video.paused);
    const subject = button.dataset.videoToggle || "video z dílny";
    const action = video.ended ? "Znovu přehrát" : video.paused ? "Přehrát" : "Pozastavit";
    button.setAttribute("aria-label", action + " " + subject);
  }
  function playIfVisible() {
    if (!visible || stopped || document.hidden) video.pause();
    else video.play().catch(update);
  }

  video.muted = true;
  video.addEventListener("play", update, { signal });
  video.addEventListener("pause", update, { signal });
  video.addEventListener("ended", () => { stopped = true; update(); }, { signal });
  button?.addEventListener("click", () => {
    stopped = !video.paused;
    playIfVisible();
  }, { signal });
  document.addEventListener("visibilitychange", playIfVisible, { signal });
  reduced.addEventListener("change", () => {
    stopped = reduced.matches;
    playIfVisible();
  }, { signal });

  const view = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting && entry.intersectionRatio >= .15;
    playIfVisible();
  }, { threshold: .15 });
  view.observe(video);
  // Bez JavaScriptu zůstává dostupné ovládání přehrávače v prohlížeči.
  if (button) video.controls = false;
  update();
  return () => {
    events.abort();
    view.disconnect();
    video.pause();
    if (button) video.controls = true;
  };
}
