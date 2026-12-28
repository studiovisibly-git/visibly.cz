"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import type { createScene, Finish, View } from "./letter-scene";
import s from "./Letter.module.css";

const front = { yaw: 0, pitch: 0 };
const side = { yaw: 66, pitch: 10 };
const hero = { yaw: -31, pitch: 13 };
const limit = (x: number, max: number) => Math.min(max, Math.max(-max, x));
const ease = (t: number) => t * t * (3 - 2 * t);
const between = (from: View, to: View, t: number) => ({
  yaw: from.yaw + (to.yaw - from.yaw) * t,
  pitch: from.pitch + (to.pitch - from.pitch) * t,
});

type Props = { text: string; finish: Finish; toggle: () => void };
export function LetterView({ text, finish, toggle }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<ReturnType<typeof createScene>>(null);
  const current = useRef({ text, finish });
  const drag = useRef<(View & { x: number; y: number; id: number }) | null>(null);
  const view = useRef(hero);
  const glow = useRef(0);
  const frame = useRef(0);
  const paintFrame = useRef(0);
  const reduced = useRef(false);
  const touched = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const [angle, setAngle] = useState(hero.yaw);
  const lit = finish.light === "ano";

  const paint = useCallback(() => {
    if (paintFrame.current) return;
    paintFrame.current = requestAnimationFrame(() => {
      paintFrame.current = 0;
      const { text, finish } = current.current;
      scene.current?.(text, finish, view.current, glow.current);
      setAngle(Math.round(view.current.yaw));
    });
  }, []);

  const interrupt = useCallback(() => {
    touched.current = true;
    cancelAnimationFrame(frame.current);
    setPlaying(false);
  }, []);

  const rotate = useCallback((target?: View) => {
    const start = performance.now(), from = view.current;
    cancelAnimationFrame(frame.current);
    if (reduced.current) {
      view.current = target ?? hero;
      paint();
      return;
    }
    const duration = target ? 720 : 3400;
    setPlaying(!target);
    function tick(now: number) {
      const t = Math.min(1, Math.max(0, (now - start) / duration));
      view.current = target ? between(from, target, ease(t))
        : t < .52 ? between(front, side, ease(t / .52))
        : between(side, hero, ease((t - .52) / .48));
      paint();
      if (t < 1) frame.current = requestAnimationFrame(tick);
      else setPlaying(false);
    }
    frame.current = requestAnimationFrame(tick);
  }, [paint]);

  useEffect(() => {
    const el = canvas.current!;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    reduced.current = preference.matches;
    const change = () => {
      reduced.current = preference.matches;
      if (reduced.current) interrupt();
    };
    preference.addEventListener("change", change);
    let disposed = false;
    const resize = new ResizeObserver(() => {
      const ratio = Math.min(devicePixelRatio || 1, 2, 1600 / Math.max(1, el.clientWidth));
      el.width = Math.round(el.clientWidth * ratio);
      el.height = Math.round(el.clientHeight * ratio);
      paint();
    });
    const intro = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < .55) return;
      intro.disconnect();
      if (!reduced.current && !touched.current) rotate();
    }, { threshold: .55 });
    const preload = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      preload.disconnect();
      const [{ createScene }] = await Promise.all([import("./letter-scene"), document.fonts.ready]);
      if (disposed) return;
      scene.current = createScene(el);
      if (!scene.current) return;
      if (!reduced.current && !touched.current) view.current = front;
      resize.observe(el);
      intro.observe(el);
      setReady(true);
    }, { rootMargin: "700px" });
    preload.observe(el);
    return () => {
      disposed = true;
      resize.disconnect();
      preload.disconnect();
      intro.disconnect();
      preference.removeEventListener("change", change);
      cancelAnimationFrame(frame.current);
      cancelAnimationFrame(paintFrame.current);
      paintFrame.current = 0;
      scene.current = null;
    };
  }, [interrupt, paint, rotate]);

  useEffect(() => {
    if (current.current.text !== text || current.current.finish !== finish) interrupt();
    current.current = { text, finish };
    const from = glow.current, to = lit ? 1 : 0, start = performance.now();
    let id = 0;
    function light(now: number) {
      const k = reduced.current || from === to ? 1 : Math.min(1, Math.max(0,(now - start) / 550));
      glow.current = from + (to - from) * ease(k);
      paint();
      if (k < 1) id = requestAnimationFrame(light);
    }
    light(start);
    return () => cancelAnimationFrame(id);
  }, [text, finish, lit, paint, interrupt]);

  function begin(e: PointerEvent<HTMLCanvasElement>) {
    if (!e.isPrimary || e.button !== 0) return;
    interrupt();
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { ...view.current, x: e.clientX, y: e.clientY, id: e.pointerId };
  }
  function turn(e: PointerEvent<HTMLCanvasElement>) {
    const start = drag.current;
    if (!start || start.id !== e.pointerId) return;
    const speed = 160 / e.currentTarget.clientWidth;
    view.current = {
      yaw: limit(start.yaw + (start.x - e.clientX) * speed, 74),
      pitch: limit(start.pitch + (start.y - e.clientY) * speed, 24),
    };
    paint();
  }

  return (
    <figure className={s.viewer} data-pilot-enter>
      <div className={s.stage}>
        {!ready && <span className={s.fallback}>{text || "FORMA"}</span>}
        <canvas data-model="" ref={canvas} tabIndex={0} role="slider" aria-label="Natočení 3D nápisu"
          aria-valuemin={-74} aria-valuemax={74} aria-valuenow={angle}
          aria-valuetext={angle === 0 ? "Zepředu" : `${Math.abs(angle)}° ${angle < 0 ? "zleva" : "zprava"}`}
          aria-describedby="otoceni"
          onPointerDown={begin} onPointerMove={turn} onLostPointerCapture={() => { drag.current = null; }}
          onKeyDown={e => {
            const values: Record<string, number> = { ArrowRight: angle + 5, ArrowLeft: angle - 5, ArrowUp: angle + 5, ArrowDown: angle - 5, Home: -74, End: 74 };
            if (!(e.key in values)) return;
            e.preventDefault();
            interrupt();
            view.current = { yaw: limit(values[e.key],74), pitch: 0 };
            paint();
          }} />
        <button id="podsviceni" className={s.light} type="button" aria-pressed={lit} onClick={toggle}>
          <span aria-hidden="true" /> LED podsvit
        </button>
        <div className={s.views} role="group" aria-label="Úhel pohledu">
          <button type="button" data-view="front" onClick={() => { interrupt(); rotate(front); }}
            aria-pressed={angle === 0}>Zepředu</button>
          <button type="button" data-view="side" onClick={() => { interrupt(); rotate(side); }}
            aria-pressed={Math.abs(angle) >= 60}>Z boku</button>
        </div>
      </div>
      <figcaption className={s.caption}>
        <span id="otoceni">Otáčejte tažením nebo šipkami.</span>
        <button type="button" data-replay="" onClick={() => { interrupt(); if (!playing) rotate(); }}>
          <svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            {playing ? <path d="M7 3v14M13 3v14"/> : <path d="M3 3v5h5M3 8a7.3 7.3 0 1 1 .5 5" />}
          </svg>
          {playing ? "Zastavit" : "Přehrát"}
        </button>
      </figcaption>
    </figure>
  );
}
