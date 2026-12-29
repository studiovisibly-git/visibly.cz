"use client";

import { useState } from "react";
import { usePreviewSequence } from "./usePreviewSequence";
import { LinkLabel } from "@/components/LinkLabel";
import s from "./DeviceStage.module.css";

const projects = {
  psgreen: { name: "PS GREEN", url: "https://www.psgreen.cz/", detail: "Kácení stromů a péče o zeleň" },
  staveris: { name: "Staveris", url: "https://staveris.cz/", detail: "Sádrokartony a kazetové podhledy" },
};
const screens = {
  desktop: { name: "Počítač", width: 1440, height: 940 },
  tablet: { name: "Tablet", width: 820, height: 1080 },
  mobil: { name: "Mobil", width: 390, height: 844 },
};
type Screen = keyof typeof screens;
type Project = keyof typeof projects;
const devices = Object.keys(screens) as Screen[];

const progression = [["tablet", 1150], ["mobil", 2270], ["desktop", 3990]] as const;

export function DeviceStage({ initial }: { initial: Project }) {
  const [project, setProject] = useState(initial);
  const [visited, setVisited] = useState(false);
  const { preview, current: screen, select, controls } = usePreviewSequence<Screen>("desktop", progression);
  const current = projects[project];
  return (
    <figure className={s.showcase} aria-label="Responzivní weby z Opavy" data-pilot-enter data-pilot-controls=""
      {...controls}>
      <div className={s.stage} ref={preview} data-site={project} data-device={screen}>
        <div className={s.circle} />
        <div className={s.device}>
          <div className={s.rim}>
            <div className={s.display}>
              {(Object.keys(projects) as Project[]).map(id => (visited || id === initial) &&
                devices.map(device => {
                  const active = device === screen && id === project;
                  const { width, height, name } = screens[device];
                  return (
                    <img key={id + device} src={`/images/webdesign/${id}-${device}.webp`}
                      width={width} height={height} aria-hidden={!active}
                      alt={`${projects[id].name} · ${projects[id].detail} · ${name}`}
                      fetchPriority={active ? "high" : "low"} />
                  );
                }))}
            </div>
            <span className={s.camera} />
          </div>
          <div className={s.base} />
        </div>
      </div>
      <figcaption>
        <div className={s.tools}>
          <div className={s.buttons} role="group" aria-label="Vybrat web">
            {(Object.keys(projects) as Project[]).map(id =>
              <button type="button" key={id} aria-pressed={id === project}
                onClick={() => { select(screen); setVisited(true); setProject(id); }}>{projects[id].name}</button>
            )}
          </div>
          <div className={s.buttons} role="group" aria-label="Velikost obrazovky">
            {devices.map(id => (
              <button type="button" aria-pressed={id === screen} key={id}
                onClick={() => select(id)}>
                <span className={s[id]} aria-hidden="true" />
                {screens[id].name}
              </button>
            ))}
          </div>
        </div>
        <a className={`arrow-link ${s.live}`} href={current.url} target="_blank" rel="noopener noreferrer">
          <LinkLabel>Otevřít web {current.name}</LinkLabel>
        </a>
      </figcaption>
    </figure>
  );
}
