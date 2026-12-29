import Link from "next/link";
import { LinkLabel } from "@/components/LinkLabel";
import type { LinkItem } from "@/lib/types";
import s from "./GuideServices.module.css";

export function GuideServices({ services }: { services: LinkItem[] }) {
  return (
    <div className={s.services} data-pilot-enter>
      {services.map(({ label, href }, index) => (
        <Link key={href} href={href} className={s.service}>
          {index === 0 && (
            <span className="eyebrow">{services.length === 1 ? "Související služba" : "Související služby"}</span>
          )}
          <LinkLabel>{label}</LinkLabel>
        </Link>
      ))}
    </div>
  );
}
