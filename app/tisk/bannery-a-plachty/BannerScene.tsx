import type { BannerConfig, bannerOrder } from "@/lib/banner-order";
import s from "./Planner.module.css";

type Order = NonNullable<ReturnType<typeof bannerOrder>>;

// Pro ukázku počítáme jedno oko na každý roh. Velmi hustou řadu nesléváme v čáru.
function Eyelets({ order, spacing }: { order: Order; spacing: BannerConfig["spacing"] }) {
  if (!order.eyelets || order.eyelets > 96) return null;
  const x = Math.ceil(order.w / Number(spacing));
  const y = Math.ceil(order.h / Number(spacing));
  return (
    <div className={s.eyes}>
      {Array.from({ length: x + 1 }, (_, i) =>
        <span key={i} data-axis="x" style={{ left: `${100 * i / x}%` }}><i /><i /></span>)}
      {Array.from({ length: y - 1 }, (_, i) =>
        <span key={i} data-axis="y" style={{ top: `${100 * (i + 1) / y}%` }}><i /><i /></span>)}
    </div>
  );
}

function Festival({ id }: { id: string }) {
  return (
    <div className={s.festival}>
      <div className={s.type}><span>Letní</span><br /><span>kino.</span></div>
      <svg viewBox="0 0 300 300" fill="#141317">
        <defs>
          <clipPath id={id}><circle cx="150" cy="150" r="143" /></clipPath>
        </defs>
        <g clipPath={`url(#${id})`}>
          <path d="M0 0H300V151H0Z" />
          <circle cx="150" cy="148" r="79" fill="#fff5df" />
          {Array.from({ length: 10 }, (_, i) =>
            <rect key={i} x="0" y={151 + i * 15} width="300" height={4 + i} />)}
        </g>
      </svg>
    </div>
  );
}

export function dimensions(order: Order | null, place: BannerConfig["place"]) {
  const view = order && Math.max(order.w / .77, order.h / .415, { plot: 258, fasada: 500, leseni: 530 }[place]);
  const width = view && order ? 100 * order.w / view : 0;
  const height = view && order ? 150 * order.h / view : 0;
  return { width, height, tiny: width < 7 || height < 9 };
}

export function BannerScene({ config, order, children }: {
  config: BannerConfig; order: Order | null; children?: React.ReactNode;
}) {
  const { place, finish, material } = config;
  const { width, height, tiny } = dimensions(order, place);
  return (
    <div className={s.scene} data-place={place} aria-hidden="true">
      <img key={place} src={`/images/bannery/${place}.webp`} loading="lazy" alt="" width="1400" height="933" />
      {order && !tiny && (
        <div className={s.sheet} data-finish={finish} style={{ width: width + "%", height: height + "%" }}>
          <div className={s.surface} data-material={material}>
            {children ?? <Festival id={`movie-sun-${place}`} />}
          </div>
          <Eyelets order={order} spacing={config.spacing} />
        </div>
      )}
    </div>
  );
}
