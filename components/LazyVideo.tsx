"use client";

import { useEffect, useRef } from "react";
import { mountVideo } from "./videoMotion";

/**
 * Smyčkové video, které hraje jen když je vidět. Autoplay video, které běží
 * pořád (i mimo obrazovku), nepřetržitě dekóduje na hlavním vlákně a na
 * mobilu viditelně zadrhává scroll — šablona žádné autoplay video nemá.
 * Přehrání spouští IntersectionObserver; muted + playsInline dovolí
 * programové play() i na iOS.
 */
export function LazyVideo({
  src,
  webm,
  poster,
  label,
  toggle = false,
  loop = true,
}: {
  src: string;
  webm?: string;
  poster?: string;
  label?: string;
  toggle?: boolean;
  loop?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (video) return mountVideo(video);
  }, [toggle, loop]);

  return (
    <>
      <video
        ref={ref}
        className="media__video"
        src={webm ? undefined : src}
        poster={poster}
        controls={toggle}
        muted
        loop={loop}
        playsInline
        preload="metadata"
        aria-label={label}
      >
        {webm && <source src={webm} type="video/webm" />}
        {webm && <source src={src} type="video/mp4" />}
      </video>
      {toggle && (
        <button type="button" aria-label={loop ? "Přehrát video z dílny" : "Přehrát ukázku tisku"} data-video-toggle={loop ? "" : "ukázku tisku"}>
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="M8 4 20 12 8 20Z" />
            <path d="M7 5h3v14H7zM14 5h3v14h-3z" />
          </svg>
        </button>
      )}
    </>
  );
}
