import type { ReactNode } from "react";
import "./circle-disclosure.css";

type DisclosureProps = {
  id?: string;
  name: string;
  className?: string;
  summaryClassName?: string;
  initial?: boolean;
  label: ReactNode;
  children: ReactNode;
};

export function CircleDisclosure({ id, name, className, summaryClassName, initial, label, children }: DisclosureProps) {
  return (
    <details className={className} id={id} name={name} open={initial} data-pilot-controls data-circle-disclosure>
      <summary className={summaryClassName}>
        <span className="circle-summary" data-pilot-enter>
          {label}
          <span className="circle-toggle" aria-hidden="true" />
        </span>
      </summary>
      <div className="circle-panel">{children}</div>
    </details>
  );
}
