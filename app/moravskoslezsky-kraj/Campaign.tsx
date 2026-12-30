import Link from "next/link";
import { LinkLabel } from "@/components/LinkLabel";
import { SectionHead } from "@/components/Sections";
import { bannerBatch } from "@/lib/banner-batch";
import { regionalBannerHref, regionalBanners } from "@/lib/banner-draft";
import { bannerOrder } from "@/lib/banner-order";
import { BannerScene } from "../tisk/bannery-a-plachty/BannerScene";
import hub from "@/components/ServiceHub.module.css";
import s from "./kraj.module.css";

const lines = regionalBanners();
const batch = bannerBatch(lines)!;

export function Campaign() {
  return (
    <section className={`container ${hub.handover} ${s.campaign}`} id="pobocky" data-pilot-sequence="reading">
      <SectionHead title="Jeden motiv, dvě pobočky" />
      <div className={s.example} data-inquiry-clearance="">
        <fieldset className={s.views} data-pilot-enter>
          <legend className="sr-only">Náhled plachty podle pobočky</legend>
          {lines.map(({ branch, config }, i) => {
            // V náhledu naznačíme běžnou rozteč, skutečnou navrhne výroba podle místa.
            const preview = { ...config, spacing: "50" as const };
            return (
              <div key={branch} className={s.view}>
                <input type="radio" name="pobocka" id={"pobocka-" + i} className="sr-only" defaultChecked={i === 0} />
                <label htmlFor={"pobocka-" + i}>{branch}</label>
                <div className={s.shot} role="img" aria-label={`Letní kino na ${i ? "fasádě" : "plotě"} · ${batch.rows[i].size}`}>
                  <BannerScene config={preview} order={bannerOrder(preview)} />
                </div>
              </div>
            );
          })}
        </fieldset>
        <div className={s.breakdown} data-pilot-enter>
          <h3>Plachty pro letní kino</h3>
          <p>Na dlouhý plot v Krnově přijdou dvě úzké plachty. V Havířově máme na fasádě víc místa na výšku. Přepněte si náhled a podívejte se, jak se stejný motiv vejde na oba formáty.</p>
          <dl>
            {batch.rows.map((row, i) => (
              <div key={lines[i].branch}>
                <dt>{lines[i].branch}</dt>
                <dd>{row.count} ks · {row.size}</dd>
                <dd>{i ? "Na fasádu, s montáží" : "Na plot, s dopravou"}</dd>
              </div>
            ))}
          </dl>
          <p className={s.total}>{batch.count} plachty · {batch.area} m² tisku</p>
          <Link className="btn btn--solid btn--lg" href={regionalBannerHref} prefetch={false} data-print-example="">
            <LinkLabel>Upravit vzorovou poptávku</LinkLabel>
          </Link>
          <p className={s.note}>V rozpisu můžete změnit města, rozměry i počty kusů.</p>
          <Link className={`arrow-link ${s.seriesLink}`} href="/pro-agentury?vzor=kraj#zadani" prefetch={false}>
            <LinkLabel>Přidat k plachtám další výrobky</LinkLabel>
          </Link>
        </div>
      </div>
    </section>
  );
}
