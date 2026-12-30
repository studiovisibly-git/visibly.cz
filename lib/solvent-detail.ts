import { poptavkaTechnologie } from "./poptavka";
import type { TechnologyDetailContent } from "./technology-detail";

export const solventDetail: TechnologyDetailContent = {
  heading: ["Solventní", "tisk."],
  intro: "Z dálky poznáte barvu značky, zblízka přečtete i malý text. V Opavě tiskneme samolepicí fólie, plakáty a tapety na Epsonu s devíti inkousty.",
  cta: poptavkaTechnologie("solventni-tisk"),
  machineCaption: "Ekosolventní tisk z role",
  hero: {
    src: "/images/technologie/solvent-pohled-ze-stroje.webp",
    video: "/video/epson-tisk-mini.mp4",
    webm: "/video/technologie/solvent-tisk-v-pohybu.webm",
    alt: "Pohled zevnitř našeho Epsonu na tisk barevného motivu z role, bez zvuku",
    caption: "",
  },
  uses: {
    title: ["Kam půjde", "váš tisk?"],
    intro: "Na výloze rozhoduje průhled, na autě tvar karoserie. Vyberte, kam má motiv přijít.",
    items: [
      {
        title: "Na výlohu, auto nebo podlahu",
        text: "Potřebujete přes reklamu vidět ven? Na sklo můžeme dát děrovanou fólii. Pokud má výloha zakrýt sklad, sáhneme po neprůhledné. U dveří přizpůsobíme řez klice i rámu.",
        detail: { label: "Podle povrchu", value: "Na krátkou akci stačí monomerní fólie. Na delší polepy rovných ploch volíme polymerní, do prolisů auta litou. Na podlahu patří fólie s ochranou proti oděru." },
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
    note: "Na nejširší roli odečítáme v náhledu 3 mm z každé strany. Na motiv zbývá 1 620 mm. Skutečnou šířku ověříme podle materiálu, spadávky a ořezu.",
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
      title: "Co se děje po tisku", subtitle: "Odvětrání, laminace a řez",
      rows: [
        { label: "Před laminací", value: "Tisk necháme odvětrat podle fólie a množství inkoustu." },
        { label: "Ochrana", value: "Matná nebo lesklá laminace podle odlesků a způsobu čištění." },
        { label: "Dokončení", value: "Ořez na rozměr, výřez po obrysu nebo příprava pásů pro montáž." },
      ],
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
    { q: "Kolik stojí solventní tisk na fólii?", a: "Cenu určí rozměr, počet kusů a druh fólie. U samolepek záleží i na složitosti výřezu. Napište, jestli chcete dodat samotný tisk, nebo také laminaci a nalepení. V nabídce tak uvidíte, co stojí výroba a co montáž." },
    { q: "Jaký je rozdíl mezi solventním a rolovým UV tiskem?", a: "Na Epsonu tiskneme třeba etikety s drobným textem nebo fotografie na výlohu. Solventní inkoust necháme před laminací odvětrat. U UV tisku inkoust vytvrzují lampy už ve stroji. Pro širší plachty máme", link: { label: "rolový UV tisk do 3,2 m", href: "/technologie/rolovy-uv-tisk" } },
    { q: "Vejde se výloha 240 × 120 cm na roli bez spoje?", a: "Motiv můžeme při tisku otočit. Napříč rolí zabere 120 cm, zbývajících 240 cm odvineme po délce. Před výrobou ověříme šířku zvolené fólie a místo na ořez." },
    { q: "Potřebuje venkovní tisk laminaci?", a: "Na autě nebo často myté výloze pomáhá chránit tisk před oděrem. U krátkodobé akce může stačit samotná fólie. Životnost závisí i na slunci, umístění a způsobu čištění." },
    { q: "Jak dlouho trvá výroba polepu?", a: "Po tisku necháme fólii odvětrat. Doba závisí na materiálu i množství inkoustu v motivu. Teprve pak přijde na řadu laminace a řez. Pokud máte pevný termín otevření, pošlete ho s rozměry už při poptávce." },
    { q: "Můžu si v Ostravě objednat jen potištěnou fólii?", a: "Ano. Fólii nařežeme podle rozměrů skel a označíme jednotlivé díly pro vašeho montážníka. Pokud chcete i zaměření a nalepení, pošlete fotku celé výlohy a adresu. Prohlédněte si", link: { label: "polepy výloh v Ostravě", href: "/polepy-ostrava" } },
    { q: "Hodí se solventní tisk do interiéru?", a: "Ano, tiskneme tak například tapety a plakáty. Před instalací je necháme odvětrat. U ordinace nebo školky s vámi předem projdeme požadavky na materiál a prostor." },
  ],
  close: { title: ["Co chcete", "vytisknout?"], text: "Stačí rozměry, počet kusů a místo použití. Máte zatím jen fotku výlohy? Pošlete ji, navrhneme materiál i postup." },
};
