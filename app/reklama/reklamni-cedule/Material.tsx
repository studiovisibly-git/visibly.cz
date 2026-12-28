import Image from "next/image";
import { ScrollScale } from "@/components/ScrollScale";
import s from "./Sign.module.css";

const descriptions = {
  dibond: "Detail kartáčovaného Dibondu s černým jádrem mezi dvěma tenkými hliníkovými vrstvami",
  pvc: "Hladký bílý povrch a jemně pórovitá hrana pěněného PVC",
  plexi: "Leštěná hrana čirého plexiskla na kovovém distančním úchytu před světlou stěnou",
};

export function Material({ kind }: { kind: keyof typeof descriptions }) {
  return (
    <div className={s.sample}>
      <ScrollScale from={1} to={1.06}>
        <Image src={`/images/cedule/${kind}.webp`} alt={descriptions[kind]} width={1320} height={880}
          sizes="(max-width: 700px) 94vw, (max-width: 800px) 640px, (max-width: 1440px) 30vw, 405px" />
      </ScrollScale>
    </div>
  );
}
