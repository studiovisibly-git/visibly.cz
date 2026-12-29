import { poptavkaTechnologie } from "./poptavka";
import type { TechnologyDetailContent } from "./technology-detail";

export const solventDetail: TechnologyDetailContent = {
  heading: ["Solventní", "tisk."],
  intro: "Polepy, plakáty a tapety tiskneme z role široké až 1 626 mm. Devět inkoustů pomáhá vystihnout barvu loga i jemné přechody na fotografii.",
  cta: poptavkaTechnologie("solventni-tisk"),
  machineCaption: "Ekosolventní tisk z role",
  hero: {
    src: "/images/technologie/solvent-pohled-ze-stroje.webp",
    video: "/video/technologie/solvent-tisk-v-pohybu.webm",
    alt: "Průjezdy nad potištěným médiem na Epson SureColor, bez zvuku",
    caption: "",
  },
  uses: {
    title: ["Kam půjde", "váš tisk?"],
    intro: "Na výloze rozhoduje průhled, na autě tvar karoserie a na podlaze oděr.",
    items: [
      {
        title: "Na auto, výlohu nebo podlahu",
        text: "Na krátkodobé samolepky volíme monomerní fólii, na delší polepy polymerní. Litá fólie se přizpůsobí prolisům karoserie.",
        detail: { label: "Podle místa", value: "Na sklo děrovaná fólie (one-way vision), na podlahu podlahová fólie s ochrannou laminací. Pro snímatelné označení ocelové plochy magnetická fólie." },
        links: [
          { label: "Samolepky a fólie", href: "/tisk/samolepky-a-folie" },
          { label: "Polepy aut", href: "/polepy/polepy-aut" },
          { label: "Polepy dodávek", href: "/polepy/polepy-dodavek" },
          { label: "Polepy výloh", href: "/polepy/polepy-vyloh" },
          { label: "Interiérové polepy", href: "/polepy/interierove-polepy" },
          { label: "Matná, nebo lesklá laminace?", href: "/pruvodce/matna-nebo-leskla-laminace" },
        ],
      },
      {
        title: "Na plot, fasádu nebo stojan",
        text: "Plná bannerovina ukáže souvislý obraz. Na větrná místa se hodí prodyšná síťovina mesh. Neprůsvitný blockout zakryje konstrukci nebo motiv za tiskem.",
        links: [
          { label: "Bannery a plachty", href: "/tisk/bannery-a-plachty" },
          { label: "Roll-upy", href: "/tisk/roll-upy" },
          { label: "Grafika do kazety roll-upu", href: "/pruvodce/jak-pripravit-grafiku-na-roll-up" },
          { label: "Velkoformátový tisk", href: "/tisk/velkoformatovy-tisk" },
          { label: "Jak vybrat reklamní banner", href: "/pruvodce/jak-vybrat-reklamni-banner" },
        ],
      },
      {
        title: "Na stěnu nebo do rámu",
        text: "Do rámu vyberte plakátový papír, na celou stěnu tapetový papír v pruzích. Fotoobraz na plátno vytiskneme i v jediném kusu.",
        links: [
          { label: "Plakáty", href: "/tisk/plakaty" },
          { label: "Tisk tapet", href: "/tisk/tapety" },
          { label: "Tisk fotoobrazů", href: "/tisk/tisk-fotoobrazu" },
          { label: "Rozměry plakátů v pixelech", href: "/pruvodce/rozmery-plakatu-a-rozliseni-pro-tisk" },
          { label: "Jak ověřit ostrost fotky na obraz", href: "/pruvodce/jak-kvalitni-fotku-na-fotoobraz" },
        ],
      },
      {
        title: "Do světelného rámu",
        text: "Backlit fólie rozptyluje světlo zezadu. Barevnost motivu připravíme pro pohled na rozsvícenou plochu.",
        links: [{ label: "Světelná reklama", href: "/reklama/svetelna-reklama" }],
      },
    ],
    note: "Vyrábíme také etikety, výstavní grafiku a polepy strojů i vitrín. Vlastní materiál s vámi prověříme.",
  },
  capacity: {
    label: "Maximální šířka média", value: "1 626", unit: "mm",
    note: "Role má až 64 palců. Po odečtení tiskových okrajů ověříme, zda se motiv vejde bez spoje.",
    image: {
      src: "/images/technologie/solvent-role-media.webp",
      alt: "Detail návinu potištěné fólie na kartonové dutince a volného okraje na pracovním stole",
      caption: "Detail potištěné fólie",
    },
  },
  specs: [
    {
      title: "Tisk a rozlišení", subtitle: "Až 1 440 × 1 440 dpi",
      rows: [
        { label: "Postup", value: "Ekosolventní inkoustový tisk z role" },
        { label: "Tisková hlava", value: "MicroPiezo TFP, 360 trysek na barvu" },
        { label: "Nejmenší kapka", value: "4,2 pikolitru" },
      ],
      source: { label: "Parametry stroje u Epsonu", href: "https://www.epson.cz/cs_CZ/produkty/tisk%C3%A1rny/large-format/surecolor-s80610/p/20156" },
    },
    {
      title: "Inkousty a náplně", subtitle: "Devět barev a desátý kanál",
      rows: [
        { label: "Inkoust", value: "Epson UltraChrome GS3 with Red" },
        { label: "Desátý kanál", value: "Bílá nebo metalická stříbrná podle osazení stroje" },
        { label: "Objem náplní", value: "700 ml barevné, 600 ml bílá, 350 ml metalická" },
      ],
    },
    {
      title: "Odolnost venku", subtitle: "Bez laminace",
      rows: [
        { label: "Barevné inkousty", value: "Až 3 roky" },
        { label: "Bílá", value: "Přibližně 1 rok" },
        { label: "Metalická stříbrná", value: "Přibližně 3 týdny" },
      ],
      note: "Odhad výrobce pro svisle umístěný tisk. Výdrž ovlivní podklad, slunce a počasí.",
      source: { label: "Odolnost inkoustů podle Epsonu", href: "https://www.epson.com.au/back-catalogue/product.asp?id=SureColor-S80600&tab=specs-tab" },
    },
  ],
  preparation: {
    title: "Než se rozjede role.",
    steps: [
      { title: "Rozměr a motiv", text: "Pošlete šířku a výšku. Pro banner viděný z pěti metrů obvykle stačí 70–100 ppi v konečné velikosti, pro pohled zblízka kolem 150 ppi." },
      { title: "Odstín značky", text: "Pošlete kód Pantone nebo hodnoty CMYK. Přesný odstín si ověříte na nátisku na vybraném materiálu." },
      { title: "Povrch a tvar", text: "Po odvětrání můžeme tisk zalaminovat, oříznout na rozměr nebo vyřezat po obrysu." },
    ],
    image: {
      src: "/images/technologie/arch-po-vyrezu.webp",
      alt: "Řady černých kulatých samolepek se žlutými a růžovými motivy na bílém archu",
      caption: "Arch samolepek pro BBQ Art po obrysovém řezu.",
    },
  },
  reference: {
    title: "Tisk na stříbrnou fólii.", text: "BBQ Art Bistro · Opava", href: "/realizace/bbq-art",
    image: {
      src: "/images/technologie/polep-na-stribrne-folii.webp",
      alt: "Černé logo s bílou konturou na zrcadlovém food trucku",
      caption: "",
    },
  },
  faq: [
    { q: "Potřebuje venkovní tisk laminaci?", a: "Na auto, podlahu nebo často mytou výlohu ji doporučujeme kvůli oděru. Bílou a metalickou venku chráníme vždy." },
    { q: "Vejde se motiv na roli bez spoje?", a: "Pošlete oba rozměry. Prověříme tiskové okraje, otočení motivu a délku návinu. Širší plachtu můžeme vyrobit", link: { label: "rolovým UV tiskem do 3,2 m", href: "/technologie/rolovy-uv-tisk" } },
    { q: "Hodí se tisk do interiéru?", a: "Tisk před instalací necháváme vyzrát a odvětrat. Pro ordinaci nebo školku s vámi posoudíme materiál i možnost UV LED tisku." },
  ],
  close: { title: ["Co chcete", "vytisknout?"], text: "Pro cenu stačí rozměry, počet kusů a místo použití. Odkaz na motiv můžete poslat i později." },
};
