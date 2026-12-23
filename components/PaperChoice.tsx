import { useState, type ReactNode } from "react";
import { PhotoViews } from "./PhotoViews";
import { LinkLabel } from "./LinkLabel";
import hub from "./ServiceHub.module.css";

export type PaperView<Id extends string> = {
  id: Id; label: string; src: string; alt: string; title: string; text: string;
};

export function PaperChoice<Id extends string>({ papers, initial, target, onSelect, intro, arrow = "↓", children }: {
  papers: PaperView<Id>[];
  initial: Id;
  target: string;
  onSelect: (paper: Id) => void;
  intro: string;
  arrow?: "↓" | "↑";
  children?: ReactNode;
}) {
  const [sample, setSample] = useState<Id>(initial);
  return (
    <section id="papir" className={hub.caseStudy} aria-labelledby="papir-title">
      <div className={`container ${hub.caseGrid}`} data-pilot-sequence="reading">
        <h2 className="h2" id="papir-title" data-pilot-enter="heading">Na jaký papír tisknout?</h2>
        <PhotoViews name="papir" legend="Porovnat stejný motiv na třech papírech" initial={initial} views={papers} onViewChange={setSample}>
          <a className="arrow-link" href={target} data-inquiry-clearance="" onClick={() => onSelect(sample)}>
            <LinkLabel arrow={arrow}>Použít tento papír</LinkLabel>
          </a>
        </PhotoViews>
        <div className={hub.caseText}>
          <p data-pilot-enter>{intro}</p>
          <dl>
            {papers.map(({ id, title, text }) => (
              <div key={id} data-pilot-enter>
                <dt>{title}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
          {children && <div className={hub.actions} data-pilot-enter data-inquiry-clearance="">
            {children}
          </div>}
        </div>
      </div>
    </section>
  );
}
