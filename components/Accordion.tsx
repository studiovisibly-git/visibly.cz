import { useId } from "react";
import { CircleFaq, type CircleFaqItems } from "./CircleFaq";

export function Accordion({ items }: { items: CircleFaqItems }) {
  const group = useId();
  return <CircleFaq name={group} items={items} />;
}
