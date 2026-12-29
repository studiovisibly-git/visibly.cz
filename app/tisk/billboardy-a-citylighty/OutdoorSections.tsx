import Image from "next/image";
import Link from "next/link";
import { LinkLabel } from "@/components/LinkLabel";
import { ProductIndex } from "@/components/ServiceDetail";
import { SectionHead } from "@/components/Sections";
import hub from "@/components/ServiceHub.module.css";
import { Citylight } from "./Citylight";
import { Order } from "./Order";
import s from "./Outdoor.module.css";

export function OutdoorSections() {
  return (
    <>
      <ProductIndex items={[
        { label: "Citylight v noci", href: "#citylight" },
        { label: "Zadání pro tisk", href: "#zadani" },
        { label: "Výlep a předání", href: "#predani" },
        { label: "Pronájem plochy", href: "#pronajem" },
        { label: "Časté dotazy", href: "#otazky" },
      ]} />

      <section id="citylight" className={hub.caseStudy} aria-labelledby="svetlo" data-pilot-sequence="reading" data-inquiry-clearance="">
        <div className={`container ${hub.caseGrid}`}>
          <h2 className="h2" id="svetlo" data-pilot-enter="heading">Jak vypadá citylight po setmění?</h2>
          <Citylight />
          <div className={hub.caseText}>
            <p data-pilot-enter>Přepněte na noc a zkuste vypnout podsvícení. Do vitríny tiskneme na materiál backlit, který propouští a rozptyluje světlo zezadu.</p>
            <p data-pilot-enter>Pro svislý plakát 118,5 × 175 cm jsme slogan přesunuli nad papouška. Kdybychom billboard jen ořízli, přišli bychom o začátek textu i část hlavy.</p>
            <p data-pilot-enter>Podle šablony provozovatele ověříme, kde končí viditelná plocha. Logo i text posuneme dovnitř, aby je nezakryl rám.</p>
            <Link href="#zadani" className="arrow-link" data-pilot-enter><LinkLabel arrow="↓">Zadat rozměry pro tisk</LinkLabel></Link>
          </div>
        </div>
      </section>

      <section id="zadani" className={`container ${hub.handover}`} data-pilot-sequence="reading" data-inquiry-clearance="">
        <SectionHead title="Na jakou plochu tiskneme?" circleMotion />
        <Order />
      </section>

      <section id="predani" className={hub.caseStudy} data-pilot-sequence="reading">
        <div className={`container ${hub.caseGrid} ${s.handoff}`}>
          <h2 className="h2" data-pilot-enter="heading">Od tisku k výlepové firmě</h2>
          <figure data-pilot-enter>
            <div className={s.paper}>
              <Image src="/images/billboardy/detail.webp" width={1240} height={827} unoptimized
                alt="Odchlípený roh plakátu s peřím odhaluje modrou rubovou stranu papíru." />
            </div>
            <figcaption className={s.note}>Vizualizace papíru blueback pro výlep</figcaption>
          </figure>
          <div className={hub.caseText}>
            <p data-pilot-enter>Modrá zadní strana papíru blueback pomáhá zakrýt starý motiv pod novým plakátem. Před tiskem billboardu zkontrolujeme, jak má být grafika rozdělená na jednotlivé díly pro výlep.</p>
            <p data-pilot-enter>Plakáty si můžete vyzvednout u nás v Opavě. Pro kampaň v Ostravě nebo jinde v kraji je po domluvě předáme rovnou výlepové firmě.</p>
            <p data-pilot-enter>Zjistěte si, kdy firma potřebuje mít výtisky u sebe. Může to být několik dní před samotným výlepem.</p>
            <Link href="/technologie/solventni-tisk" className="arrow-link" data-pilot-enter><LinkLabel>Jak funguje solventní tisk</LinkLabel></Link>
          </div>
        </div>
      </section>

      <section className={`container ${hub.handover} ${s.rent}`} id="pronajem" data-pilot-sequence="reading">
        <h2 className="h2" data-pilot-enter="heading">Hledáte plochu v Opavě?</h2>
        <div>
          <p data-pilot-enter>Na Těšínské naproti zimnímu stadionu pronajímáme několik reklamních ploch. Pošlete nám termín kampaně a ověříme dostupnost i cenu.</p>
          <Link className="arrow-link" href="/reklamni-plochy-opava" data-pilot-enter><LinkLabel>Prověřit pronájem plochy v Opavě</LinkLabel></Link>
        </div>
      </section>
    </>
  );
}
