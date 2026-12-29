import { useRef, type PointerEvent } from "react";
import { photoFinishes, type PhotoFinish } from "@/lib/photo-order";
import { onWall, photoCrop, rooms, type Room } from "@/lib/photo-preview";
import s from "./Studio.module.css";

export type Picture = { src: string; px: number; py: number };
export type Position = { cropX: number; cropY: number; zoom: number };
type Preview = {
  source: Picture; width: number; height: number; position: Position;
};
const percent = (n: number) => Math.round(Math.max(0, Math.min(100, n)));
const labels = Object.keys(rooms) as Room[];

export function Rooms({ active, choose }: { active: Room; choose: (key: Room) => void }) {
  return <div className={s.rooms} role="group" aria-label="Místnost">
    {labels.map(key => <button key={key} type="button" aria-pressed={key === active}
      onClick={() => choose(key)}>{rooms[key].label}</button>)}
  </div>;
}

export function Wall({ source, width, height, position, room, count, finish, bare = false, hero = false }:
  Preview & { room: Room; count: number; finish: PhotoFinish; bare?: boolean; hero?: boolean }) {
  const { zoom, cropX, cropY } = position;
  const anchor = `${cropX}% ${cropY}%`;
  const scene = rooms[room];
  const layout = onWall(room, width, height, count);
  const copies = layout.fits ? layout.copies : 1;
  // Switch to a dimensioned drawing for a piece taller than the free section of the wall.
  const span = layout.fits ? scene.span : Math.max(width * 1.4, height * 2.25);
  const detail = finish === "do-ramu" && !bare ? "ilustrační rám" : "orientační měřítko";
  const note = layout.fits ? `${scene.note} · ${detail}` : "Na tuto stěnu je obraz příliš velký. Zkuste jiný pokoj nebo menší rozměr.";
  return <>
    <div className={s.scene} data-room={room} data-drawing={!layout.fits} data-bare={bare} data-finish={finish} role="img"
      aria-label={bare ? "Stěna bez obrazu" : `${layout.fits ? scene.label : "Nákres"} · ${photoFinishes[finish]} · ${copies}× ${width} × ${height} cm`}>
      {labels.map(key =>
        <img key={key} src={`/images/fotoobrazy/${key}.webp`} alt="" draggable="false" width={1536} height={1024}
          fetchPriority={hero && key === "obyvak" ? "high" : "low"}
          className={s.room} data-shown={layout.fits && room === key} />)}
      {Array.from({ length: copies }, (_, i) =>
        <div key={`${room}:${i}`} className={s.picture} style={{
          left: `${50 + (i - (copies - 1) / 2) * layout.step}%`, top: `${layout.fits ? scene.center : 50}%`,
          width: `${layout.fits ? layout.width : width / span * 100}%`, height: `${layout.fits ? layout.height : height / span * 150}%`,
          animationDelay: `${.22 + i * .14}s`,
        }}>
          <div className={s.mount}>
            <img src={source.src} alt="" draggable="false" style={{
              objectPosition: anchor, transformOrigin: anchor,
              transform: `scale(${zoom/100})`,
            }} />
          </div>
          {!layout.fits && <><span className={s.dimX}>{width} cm</span><span className={s.dimY}>{height} cm</span></>}
        </div>)}
    </div>
    <p className={s.caption}>{note}{count > copies && layout.fits && !bare ? ` · na stěně ${copies} z ${count}` : ""}</p>
  </>;
}

type Drag = { x: number; y: number; startX: number; startY: number; spaceX: number; spaceY: number };
export function Crop({ source, width, height, position, move }: Preview & { move: (patch: Partial<Position>) => void }) {
  const { zoom, cropX, cropY } = position;
  const { w, h } = photoCrop(source.px, source.py, width, height, zoom);
  const drag = useRef<Drag | null>(null);
  const left = (1 - w) * cropX;
  const top = (1 - h) * cropY;
  const full = w > .99999 && h > .99999;
  function down(e: PointerEvent<HTMLDivElement>) {
    if (!e.isPrimary || e.button !== 0 || full) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left, y = e.clientY - rect.top;
    const spaceX = rect.width * (1 - w), spaceY = rect.height * (1 - h);
    const inside = x >= rect.width * left / 100 && x <= rect.width * (left / 100 + w)
      && y >= rect.height * top / 100 && y <= rect.height * (top / 100 + h);
    const startX = inside || spaceX < .1 ? cropX : percent(100 * (x - rect.width * w / 2) / spaceX);
    const startY = inside || spaceY < .1 ? cropY : percent(100 * (y - rect.height * h / 2) / spaceY);
    drag.current = { x: e.clientX, y: e.clientY, startX, startY, spaceX, spaceY };
    e.currentTarget.setPointerCapture(e.pointerId);
    if (!inside) move({ cropX: startX, cropY: startY });
  }
  function slide(e: PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (!e.isPrimary || !d) return;
    move({
      cropX: d.spaceX > .1 ? percent(d.startX + 100 * (e.clientX - d.x) / d.spaceX) : cropX,
      cropY: d.spaceY > .1 ? percent(d.startY + 100 * (e.clientY - d.y) / d.spaceY) : cropY,
    });
  }
  return <>
    <div className={s.cropMat}>
      <div className={s.original} style={{ width: `${Math.min(100, 100 * source.px / source.py / 1.5)}%`, aspectRatio: `${source.px}/${source.py}` }}
        role="group" aria-label="Výřez fotografie" data-draggable={!full}
        onPointerDown={down} onPointerMove={slide} onLostPointerCapture={() => { drag.current = null; }}>
        <img src={source.src} alt="Celý snímek s vyznačenou tiskovou plochou" draggable="false" />
        <div className={s.box} style={{ width: `${w*100}%`, height: `${h*100}%`, left: `${left}%`, top: `${top}%` }} />
      </div>
    </div>
    <p className={s.caption}>{full ? "Do obrazu se vejde celá fotka." : "Přesuňte rámeček prstem nebo myší. Tmavé okraje se nevytisknou."}</p>
    {!full && <div className={s.axes}>
      {w < .99999 && <label>Vodorovně<input type="range" min="0" max="100" value={cropX} onChange={e => move({cropX: +e.target.value})} /></label>}
      {h < .99999 && <label>Svisle<input type="range" min="0" max="100" value={cropY} onChange={e => move({cropY: +e.target.value})} /></label>}
    </div>}
  </>;
}
