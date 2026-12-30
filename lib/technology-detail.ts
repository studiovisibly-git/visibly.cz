import type { BoardMaterial } from "./board-order";
import { poptavkaTechnologie } from "./poptavka";
import { getTechnologie, type Parametr } from "./technologie";
import type { Faq, LinkItem } from "./types";

export type TechnologyPhoto = { src: string; alt: string; caption: string };
type Heading = [string, string];
type Copy = { title: string; text: string };
type SpecGroup = { title: string; subtitle: string; rows: Parametr[]; source?: LinkItem; note?: string };

export type TechnologyDetailContent = {
  heading: Heading;
  intro: string;
  cta: LinkItem;
  machineCaption: string;
  hero: TechnologyPhoto & { video?: string; webm?: string; demo?: LinkItem & { youtubeId: string } };
  highlight?: { title: string; intro: string; items: Copy[] };
  uses: {
    title: Heading;
    intro: string;
    items: { title: string; text: string; board?: BoardMaterial; detail?: Parametr; links: LinkItem[] }[];
    note?: string;
  };
  capacity: { value: string; unit: string; label: string; note: string; image: TechnologyPhoto };
  specs: SpecGroup[];
  preparation: { title: string; steps: Copy[]; image: TechnologyPhoto };
  reference?: { title: string; text: string; href: string; image: TechnologyPhoto };
  faq: (Faq & { link?: LinkItem })[];
  close: { title: Heading; text: string };
};

function specs(slug: string, subtitles: Record<string, string>, source: LinkItem): SpecGroup[] {
  const technology = getTechnologie(slug);
  if (!technology) throw new Error(`Chybějí technické údaje pro ${slug}`);
  return technology.parametry.map(({ title, radky }, index) => ({
    title,
    subtitle: subtitles[title],
    rows: radky,
    source: index === 0 ? source : undefined,
  }));
}

const compositeSample: TechnologyPhoto = {
  src: "/images/technologie/vzorek-sendvicove-desky.webp",
  alt: "Řez hliníkovou kompozitní deskou s tmavým jádrem mezi dvěma tenkými povrchy",
  caption: "Hrana kompozitní desky",
};
const printSample: TechnologyPhoto = {
  src: "/images/technologie/vzorek-primeho-potisku.webp",
  alt: "Bílý motiv a průsvitný lesklý lak na tmavě zeleném kovovém štítku",
  caption: "Bílá a lak na tmavém štítku",
};
const objectSample: TechnologyPhoto = {
  src: "/images/potisk-predmetu-vzorky.webp",
  alt: "Dřevěná krabička a čirý vzorek se zkušebním potiskem",
  caption: "Zkouška na dvou površích",
};

export const technologyDetails: Record<string, TechnologyDetailContent> = {
  "uv-tisk-na-desky": {
    heading: ["UV tisk", "na desky."],
    intro: "V Opavě tiskneme přímo na Dibond, plexisklo, PVC, sklo i dřevo. Od jedné cedule po stovky směrovek. V Ostravě i po celém kraji zajistíme dopravu a montáž.",
    cta: poptavkaTechnologie("uv-tisk-na-desky"),
    machineCaption: "Velkoformátový UV tisk na pevné materiály",
    hero: {
      src: "/images/desky-uv/stroj.webp", video: "/video/technologie/desky-uv.mp4", webm: "/video/technologie/desky-uv.webm",
      alt: "Vizualizace UV tisku na pevnou desku. Tisková hlava přejíždí nad barevným motivem ledňáčka.",
      caption: "Vizualizace · UV lampy vytvrzují inkoust při tisku",
      demo: { label: "Video výrobce · Agfa", href: "https://www.youtube.com/watch?v=cIPUovcBuUg", youtubeId: "cIPUovcBuUg" },
    },
    uses: {
      title: ["Jeden ledňáček.", "Pět povrchů."],
      intro: "Zkuste si, jak se stejná kresba vyjímá na čirém plexiskle, broušeném kovu nebo dřevě.",
      items: [
        { board: "plexi", title: "Plexisklo", text: "Na recepci vynikne barevné logo a kolem něj zůstane vidět kresba stěny.", links: [{ label: "Interiérová reklama", href: "/reklama/interierova-reklama" }] },
        { board: "dibond", title: "Dibond", text: "Na fasádu nebo k vjezdu. U stříbrné desky necháme v nepotištěných místech vyniknout kresbu hliníku.", links: [{ label: "Reklamní cedule", href: "/reklama/reklamni-cedule" }] },
        { board: "pvc", title: "Pěněné PVC", text: "Lehký panel do prodejny nebo na veletrh. Bílý povrch desky poslouží i jako bílá místa v grafice.", links: [{ label: "POS materiály", href: "/tisk/pos-materialy" }] },
        { board: "sklo", title: "Sklo", text: "U vitríny můžeme tisknout zezadu. Zvenčí zůstane hladká plocha, kterou při mytí otíráte.", links: [{ label: "Když už sklo stojí na místě", href: "/polepy/polepy-vyloh" }] },
        { board: "drevo", title: "Dřevo", text: "Na hladké překližce necháme mezi písmeny prosvítat léta. Na odřezku vyzkoušíme, jak dřevo ovlivní barvu.", links: [{ label: "Směrovky a značení", href: "/reklama/orientacni-systemy" }] },
      ],
    },
    capacity: {
      value: "45", unit: "mm", label: "Maximální tloušťka desky",
      note: "Na Agfě Anapurna M2050i tiskneme do šířky 205 cm. U vlastní desky kontrolujeme také rovinnost, přilnavost inkoustu a hmotnost do 10 kg/m².",
      image: { src: "/images/realizace-rezani-betonu-hero-optimized.jpg", alt: "Tmavá firemní cedule s červenobílou značkou upevněná na zdi", caption: "Pevná cedule na stěně · Řezání betonu" },
    },
    specs: specs("uv-tisk-na-desky", { Tisk: "Inkousty, hlavy a vytvrzení", Materiál: "Šířka, tloušťka a hmotnost", Výkon: "Rychlost podle kvality" }, { label: "Technický list Agfa M2050i (PDF)", href: "https://www.sseworldwide.co.uk/wp-content/uploads/2017/02/Anapurna-M2050i.pdf#page=4" }),
    preparation: {
      title: "Co nám pošlete k tisku?",
      steps: [
        { title: "Jeden rozměr, různá čísla", text: "Ke směrovkám přiložte seznam názvů, čísel a směrů šipek. U každé varianty uveďte počet kusů." },
        { title: "Grafiku a bílou vrstvu", text: "Do tiskového PDF přidejte krycí bílou jako samostatnou přímou barvu. Stačí i náhled s vyznačením průhledných míst. Vrstvu připravíme za vás." },
        { title: "Fotku místa", text: "U skla vyznačte, ze které strany se bude nápis číst. U cedule na zeď přidejte rozteč stávajících otvorů, pokud je chcete využít." },
      ],
      image: compositeSample,
    },
    reference: {
      title: "Čísla bytů na stříbrném Dibondu.", text: "RIBEN HOUSE · Praha", href: "/realizace/ribenhouse",
      image: { src: "/images/realizace-ribenhouse-cedulky-optimized.jpg", alt: "Stříbrná orientační cedulka RIBEN HOUSE pro apartmány 102 a 103", caption: "Frézovaný Dibond s přímým UV tiskem" },
    },
    faq: [
      { q: "Jak funguje UV tisk na desky?", a: "Tisková hlava nanáší inkoust přímo na povrch desky. UV lampy ho při průjezdu vytvrdí. Na jedné desce tak můžeme vedle sytého loga nechat viditelný kov, dřevo nebo průhledné sklo." },
      { q: "Kolik stojí potisk desky?", a: "U deseti cedulí 60 × 40 cm počítáme celkem 2,4 m² tisku. Do ceny vstupuje také druh a tloušťka desky, použití bílé, počet výřezů a vrtání. Dopravu a montáž vyčíslíme zvlášť.", link: { label: "Spočítat plochu série", href: "#kalkulace" } },
      { q: "Vejde se cedule 3 × 1,5 m na stroj v jednom kuse?", a: "Rozměrově ano. Desku otočíme kratší stranou napříč strojem. Při tisku až do okraje máme na šířku 199 cm, s přídavnými stoly na délku až 320 cm. Předem ověříme dostupný formát a hmotnost materiálu.", link: { label: "Další možnosti velkoformátového tisku", href: "/tisk/velkoformatovy-tisk" } },
      { q: "Můžu přivézt vlastní desku do Opavy?", a: "Ano. Než vyrazíte, pošlete nám fotku povrchu, rozměry, tloušťku a hmotnost. U lakovaného dřeva nebo skla se domluvíme na zkoušce přilnavosti na vzorku." },
      { q: "Umíte vytisknout bílé logo na čiré plexisklo?", a: "Ano. Bílou můžeme tisknout samostatně třeba na písmena. Okolí nápisu zůstane průhledné. Pokud se přes plexisklo díváte na tisk ze zadní strany, motiv před tiskem zrcadlově otočíme.", link: { label: "Vyzkoušet krycí bílou", href: "#bila" } },
      { q: "Kterou desku zvolit pro venkovní ceduli?", a: "Na fasádu často volíme hliníkový kompozit Dibond. O tloušťce a uchycení rozhodne rozměr, místo montáže a vzdálenost mezi úchyty.", link: { label: "Jak vybrat materiál cedule", href: "/pruvodce/jaky-material-na-reklamni-ceduli" } },
      { q: "Přivezete a namontujete desky i v Ostravě?", a: "Ano. Desky tiskneme v Opavě. V Ostravě a po celém Moravskoslezském kraji domluvíme dopravu i montáž. Pošlete nám fotku místa a výšku, ve které má cedule viset.", link: { label: "Tisk pro Ostravu", href: "/tiskarna-ostrava" } },
    ],
    close: { title: ["Co bude", "na vaší desce?"], text: "Pošlete nám rozměr, počet kusů a fotku místa. Navrhneme materiál a spočítáme cenu celé zakázky." },
  },
  "rolovy-uv-tisk": {
    heading: ["Rolový", "UV tisk."],
    intro: "V Opavě tiskneme plachty až do šířky 3,2 m. Na větší fasády skládáme obraz z pásů. Do Ostravy i po celém kraji zajistíme dopravu a montáž.",
    cta: poptavkaTechnologie("rolovy-uv-tisk"),
    machineCaption: "Velkoplošný UV LED tisk z role",
    hero: {
      src: "/images/rolovy-uv/stroj.webp", video: "/video/technologie/rolovy-uv.webm",
      alt: "Vizualizace rolového UV tisku. Hlava přejíždí nad motivem Beskyd a po každém průjezdu se plachta posune.",
      caption: "Vizualizace · UV světlo vytvrzuje inkoust",
      demo: { label: "Video výrobce · Agfa", href: "https://www.youtube.com/watch?v=j05jp5WJSw4", youtubeId: "j05jp5WJSw4" },
    },
    uses: {
      title: ["Jeden motiv,", "tři materiály."],
      intro: "Podívejte se na les v popředí. Na plné plachtě rozeznáte i drobné větve, na síťovině vyniknou hlavně siluety stromů.",
      items: [
        {
          title: "Plná plachta",
          text: "Na plot u prodejny nebo mezi sloupy. Souvislý povrch udrží sytou barvu i jemné detaily fotografie.",
          links: [{ label: "Ověřit tisk bez spoje", href: "#deleni" }],
        },
        {
          title: "Síťovina mesh",
          text: "Na lešení a fasády. Otvory propustí část větru i světla. Z ulice proto lépe přečtete velké, kontrastní písmo.",
          links: [{ label: "Spočítat díly plachty", href: "#deleni" }],
        },
        {
          title: "Backlit",
          text: "Do světelného rámu nebo citylightu. Fólie rozptýlí světlo za obrazem. Barvy posoudíme i po rozsvícení.",
          links: [{ label: "Billboardy a citylighty", href: "/tisk/billboardy-a-citylighty" }],
        },
      ],
    },
    capacity: {
      value: "3,2", unit: "m", label: "Maximální šířka tisku",
      note: "Do této šířky se musí vejít i materiál na lemy nebo tunely. U delší plachty proto nejdřív zkusíme motiv na roli otočit.",
      image: { src: "/images/technologie/vzorek-tunel.webp", alt: "Tyč protažená svařeným tunelem na stočené hraně banneroviny", caption: "Tunel zabírá část šířky plachty" },
    },
    specs: specs("rolovy-uv-tisk", { Tisk: "UV LED, kapka a čitelnost", Materiál: "Šířka a hmotnost role", "Rychlost tisku": "Režimy pro blízký pohled i velkou plochu" }, { label: "Technický list Agfa RTR3200i LED (PDF)", href: "https://www.agfa.com/printing/wp-content/uploads/sites/19/2019/09/anapurna-rtr3200i-led-brochure-en-web.pdf#page=8" }),
    preparation: {
      title: "Jak zadat velkou plochu?",
      steps: [
        { title: "Viditelný rozměr", text: "Změřte rám nebo plochu mezi úchyty. Připojte fotku a uveďte, odkud se bude grafika číst." },
        { title: "Lemy a spoje", text: "V náhledu vyznačíme švy a oka. Upravíme jejich polohu tak, aby zůstalo logo i text dobře čitelné." },
        { title: "Soubory a termín", text: "Pošlete tiskové PDF, měřítko a počet variant. U venkovní kampaně připojte termín instalace." },
      ],
      image: { src: "/images/technologie/vzorek-oko.webp", alt: "Kovové oko v zesíleném rohu potištěné plachty", caption: "Zesílený lem s kovovým okem" },
    },
    reference: {
      title: "Jedenáct metrů na nároží.", text: "Hotel Andante · Praha", href: "/realizace/hotel-andante",
      image: { src: "/images/realizace-andante-hero-optimized.jpg", alt: "Dlouhý svislý banner označující Hotel Andante na nároží pražského domu", caption: "Výroba banneru, držáku a montáž" },
    },
    faq: [
      { q: "Co znamená rolový UV tisk?", a: "Materiál se postupně odvíjí z role pod tiskovou hlavou. UV LED lampy vytvrzují inkoust už při tisku. Hotový pás tak můžeme rovnou připravit k ořezu a svaření." },
      { q: "Vytisknete plachtu dlouhou deset metrů bez spoje?", a: "Ano, pokud se druhá strana i s rezervou na zakončení vejde do tiskové šířky. Plachtu 10 × 2 m vedeme delší stranou po směru role. U rozměru 10 × 4 m už budeme potřebovat nejméně dva díly.", link: { label: "Vyzkoušejte jiný rozměr", href: "#deleni" } },
      { q: "Bude na plachtě vidět spoj?", a: "Zblízka můžete v místě svaru vidět proužek s jiným odleskem. V náhledu vám ukážeme, kudy šev povede. Podle motivu ho posuneme mimo obličej, logo nebo drobný text." },
      { q: "Jak poznám, jestli na lešení potřebuji síťovinu?", a: "Pošlete výšku, rozměr a fotografii místa. U velké plochy prověříme síťovinu i způsob kotvení. Vhodnost zakrytí musí potvrdit dodavatel lešení.", link: { label: "Jak vybrat reklamní plachtu", href: "/pruvodce/jak-vybrat-reklamni-banner" } },
      { q: "Jak velké písmo potřebuji na banner u silnice?", a: "Uveďte, z jaké vzdálenosti má být nápis čitelný a jestli kolem lidé projíždějí, nebo jdou pěšky. U síťoviny počítejte i s tím, že skrz ni prosvítá pozadí.", link: { label: "Vyzkoušet čitelnost banneru", href: "/pruvodce/velikost-pisma-na-banner" } },
      { q: "Podle čeho určíte cenu velkoplošného tisku?", a: "Rozhodují potištěné metry čtvereční, materiál a počet kusů. U plachet připočítáme svaření, lemy a oka nebo tunely. Uveďte i místo předání a případné montáže.", link: { label: "Vybrat zakončení plachty", href: "/tisk/bannery-a-plachty#cena" } },
      { q: "V jakém měřítku dodat grafiku?", a: "U velké plochy můžete poslat tiskové PDF v měřítku 1 ∶ 10. Pro plachtu 9 × 7,2 m tak připravíte soubor 90 × 72 cm. Připište měřítko a skutečný rozměr. Rozdělení na pásy nechte na nás.", link: { label: "Příprava tiskových dat", href: "/pruvodce/jak-pripravit-data-pro-tisk" } },
    ],
    close: { title: ["Kam plachtu", "pověsíte?"], text: "Pošlete rozměr a fotku místa. Navrhneme materiál, zakreslíme spoje a spočítáme cenu včetně uchycení." },
  },
  "uv-tisk-na-predmety": {
    heading: ["UV potisk", "předmětů."],
    intro: "Jméno na krabičce, bílé logo na tmavém štítku nebo lesklý detail na matném povrchu. Tiskneme už od jednoho kusu.",
    cta: poptavkaTechnologie("uv-tisk-na-predmety"),
    machineCaption: "Stolní UV LED tisk na předměty",
    hero: { ...printSample, demo: { label: "Video výrobce · řada Mutoh 461UF a 661UF", href: "https://www.youtube.com/watch?v=C3lpHFg3PnU", youtubeId: "C3lpHFg3PnU" } },
    highlight: {
      title: "Tři vrstvy, tři různé účinky.",
      intro: "Na tmavém nebo čirém předmětu lze určit nejen odstín, ale i to, kde povrch zůstane matný a kde zachytí světlo.",
      items: [
        { title: "Krycí bílá", text: "Pod barevnou grafikou vytvoří světlý základ. Na tmavém předmětu tak zůstane logo dobře čitelné." },
        { title: "Barevný motiv", text: "Tisková data určí každý detail. Jméno nebo číslo můžeme mezi jednotlivými kusy měnit." },
        { title: "Lokální lak", text: "Průhledný lak zvýrazní vybranou část leskem nebo jemnou strukturou. Efekt nejlépe posoudíte na vzorku v ruce." },
      ],
    },
    uses: {
      title: ["Co chcete", "potisknout?"],
      intro: "Záleží na vrchní ploše, její úpravě i na tom, zda předmět bezpečně uložíme do tiskové polohy.",
      items: [
        { title: "Dárek nebo předmět se jménem", text: "Krabičku, pouzdro nebo dřevěný předmět potiskneme na dostupné rovné části. Pro různé příjemce stačí společný motiv a seznam jmen.", detail: { label: "Co změřit", value: "Plochou část určenou pro logo" }, links: [{ label: "Reklamní předměty", href: "/reklama/reklamni-predmety" }, { label: "V jakém formátu poslat logo", href: "/pruvodce/jaky-format-loga-poslat-do-tiskarny" }] },
        { title: "Štítek, plaketu nebo jmenovku", text: "Na čirém nebo tmavém podkladu pomůže bílá vrstva. U kovu, skla a upraveného plastu nejprve ověříme přilnavost.", detail: { label: "Povrchy", value: "Kov, plexisklo, sklo nebo dřevo" }, links: [{ label: "Orientační systémy", href: "/reklama/orientacni-systemy" }, { label: "Jak vyzkoušet QR kód na štítku", href: "/pruvodce/velikost-qr-kodu-pro-tisk" }] },
        { title: "Vzorek pro schválení série", text: "Vyzkoušíme umístění loga, podání barev i lak na jednom skutečném kusu. Schválený vzorek pak použijeme při kontrole série.", links: [{ label: "Potisk vlastních předmětů", href: "/tisk/potisk-predmetu" }] },
      ],
    },
    capacity: {
      value: "483 × 329", unit: "mm", label: "Maximální tisková plocha",
      note: "Na standardním stole počítejte s výškou do 70 mm. Vyšší předmět posoudíme podle tvaru a způsobu upnutí.",
      image: objectSample,
    },
    specs: specs("uv-tisk-na-predmety", { Tisk: "Barva, krycí bílá a lak", Předmět: "Plocha, výška a hmotnost", Provoz: "Zpracování tiskových dat" }, { label: "Technický list Mutoh XpertJet 461UF (PDF)", href: "https://mutoh.eu/en/attachment/product/aad3059d-fc05-4180-abc9-592ad6781124" }),
    preparation: {
      title: "Jak připravit první kus?",
      steps: [
        { title: "Fotografie a rozměry", text: "Vyfoťte předmět shora i z boku. Označte místo pro tisk a změřte nejvyšší bod i celkovou šířku." },
        { title: "Motiv a efekty", text: "Pošlete logo v křivkách. V náhledu vyznačte, kde má zůstat povrch přiznaný a kde chcete bílou nebo lak." },
        { title: "Zkušební potisk", text: "U vlastního předmětu ověříme na vzorku přilnavost a polohu. Celou sérii spustíme po schválení." },
      ],
      image: { src: "/images/realizace-rezani-betonu-brand-optimized.jpg", alt: "Grafické podklady s logem v různých barevných a velikostních variantách", caption: "Příklad přípravy motivu · Řezání betonu" },
    },
    faq: [
      { q: "Mohu si dodat vlastní předměty?", a: "Ano. Pošlete fotografii, materiál, rozměry a počet kusů. U nového povrchu si domluvíme jeden kus na zkoušku." },
      { q: "Vejde se předmět vysoký deset centimetrů?", a: "Na standardním stole je limit 70 mm. Po jeho vyjmutí výrobce uvádí až 150 mm. Předem ověříme tvar, hmotnost a bezpečné uložení konkrétního kusu." },
      { q: "Může mít každý kus jiné jméno?", a: "Ano. Napište jména do tabulky, po jednom na řádek, a přiložte správné pořadí nebo přiřazení k jednotlivým kusům." },
      { q: "Vydrží potisk mytí?", a: "Záleží na povrchu, způsobu čištění a namáhání. Řekněte nám, jak se bude předmět používat. Vhodnost ověříme na vzorku." },
    ],
    close: { title: ["Na co přijde", "vaše logo?"], text: "Stačí fotografie předmětu, rozměr motivu a počet kusů. Ozveme se s návrhem potisku a zkoušky." },
  },
  "rezaci-ploter": {
    heading: ["Řezací", "plotr."],
    intro: "V Opavě řežeme nápisy na výlohy i loga na dodávky. Po velkoformátovém tisku umí stejný plotr oříznout celou sérii samolepek do tvaru vašeho loga.",
    cta: poptavkaTechnologie("rezaci-ploter"),
    machineCaption: "Řez barevné fólie a kontur tisku",
    hero: { src: "/images/realizace-andante-dvere-optimized.jpg", alt: "Hotelové logo vyřezané z fólie s pískovaným efektem na prosklených dveřích", caption: "Pískovaná řezaná fólie na skle · Hotel Andante", demo: { label: "Video výrobce · řada Roland GR2", href: "https://www.youtube.com/watch?v=orS4pyHk9ZQ", youtubeId: "orS4pyHk9ZQ" } },
    uses: {
      title: ["Kam přijde", "váš motiv?"],
      intro: "Na skle necháme mezi písmeny průhled. Na obalu může mít samolepka barevné pozadí až do kraje. Podle povrchu vybereme fólii i způsob přenosu.",
      items: [
        { title: "Provozní doba na výlohu", text: "Jednobarevný text nechá sklo mezi písmeny volné. Pískovaná fólie přidá matný efekt a pomůže označit prosklené dveře.", detail: { label: "Materiál", value: "Barevná nebo pískovaná samolepicí fólie" }, links: [{ label: "Polepy výloh", href: "/polepy/polepy-vyloh" }, { label: "Co dát na výlohu a co na dveře", href: "/pruvodce/co-dat-na-vylohu-provozovny" }] },
        { title: "Logo na auto nebo dodávku", text: "Na lak vybereme fólii podle členitosti karoserie. Telefon a adresu lze dodat na společné přenosové fólii.", detail: { label: "Co poslat", value: "Logo a fotografii místa na voze" }, links: [{ label: "Polepy dodávek", href: "/polepy/polepy-dodavek" }, { label: "Jak připravit logo na řezání", href: "/pruvodce/jaky-format-loga-poslat-do-tiskarny" }] },
        { title: "Samolepky do tvaru", text: "Fotografii či vícebarevnou grafiku nejdřív vytiskneme. Plotr pak vyřízne konturu kolem každého motivu a samolepky zůstanou na archu.", links: [{ label: "Jak připravit konturu", href: "/pruvodce/jak-pripravit-samolepku-na-vyrez" }, { label: "Samolepky a fólie", href: "/tisk/samolepky-a-folie" }, { label: "Jak změřit etiketu na lahev", href: "/pruvodce/jak-zmerit-etiketu-na-lahev-nebo-sklenici" }] },
        { title: "Jméno nebo číslo na textil", text: "Hladký flex a sametový flock nabídnou odlišný povrch. Materiál vybereme podle textilie a výsledné velikosti znaku.", links: [{ label: "Reklamní textil", href: "/reklama/reklamni-textil" }, { label: "Jak vybrat potisk textilu", href: "/pruvodce/jak-vybrat-potisk-textilu-pro-firmu" }] },
      ],
    },
    capacity: {
      value: "1 627", unit: "mm", label: "Maximální řezná šířka",
      note: "Jde o šířku samotného řezu. U potištěného archu potřebuje snímač navíc místo pro registrační značky.",
      image: { src: "/images/realizace-andante-recepce-optimized.jpg", alt: "Bílý podpis Hotel Andante přenesený na tmavý recepční pult", caption: "Bílá grafika s volným podkladem mezi tahy" },
    },
    specs: specs("rezaci-ploter", { Řez: "Řezná plocha, přítlak a rychlost", Přesnost: "Mechanický krok a optické značky", Připojení: "Rozhraní pro přenos dat" }, { label: "Technické parametry Roland DG (PDF)", href: "https://downloadcenter.rolanddg.com/contents/manuals/GR2-640_INS-TW_EN.pdf#page=38" }),
    preparation: {
      title: "Od křivky k nalepení.",
      steps: [
        { title: "Pošlete vektor", text: "Ideální je PDF, SVG, AI nebo EPS. Písmo převeďte na křivky, u tištěného motivu přidejte samostatnou uzavřenou konturu." },
        { title: "Určete velikost", text: "Připište výsledný rozměr, počet kusů a povrch pro nalepení. Drží-li se tenké části jen slabě, doladíme je před výrobou." },
        { title: "Převzetí nebo montáž", text: "Text předáme na přenosové fólii, samolepky na podkladovém archu. Výlohu nebo vůz můžeme polepit i u vás." },
      ],
      image: { src: "/images/technologie/arch-po-vyrezu.webp", alt: "Kruhové etikety na archu po vyříznutí kontur", caption: "Obrysový řez tištěných samolepek · BBQ Art" },
    },
    reference: {
      title: "Bílé logo na matné dodávce.", text: "WIT WIT · Praha", href: "/realizace/witwit",
      image: { src: "/images/realizace-witwit-logo-optimized.jpg", alt: "Bílé logo WIT WIT z řezané fólie na zadní části černé dodávky", caption: "Jednobarevný motiv na vozidle" },
    },
    faq: [
      { q: "Co rozhoduje o ceně řezané grafiky?", a: "Dva stejně velké nápisy mohou stát různě. Z jednoduchého loga odstraníme přebytečnou fólii v pár tazích. U jídelního lístku na sklo vybíráme vnitřky stovek písmen. Do ceny vstupuje také druh fólie, počet kusů, přenos a případná montáž. Rozměry a povrch zadejte do", link: { label: "poptávky řezané grafiky", href: "/polepy/rezana-grafika#cena" } },
      { q: "Zvládnete velké polepy na celou výlohu?", a: "Ano. Čistá šířka řezu je až 1 627 mm. U tisku ponecháme místo na značky a širší grafiku rozdělíme na díly. Pošlete rozměry jednotlivých skel i snímek výlohy, ať spoj nevede přes logo. Rozdělení si můžete vyzkoušet v", link: { label: "kalkulačce velkoformátového tisku", href: "/tisk/velkoformatovy-tisk#rozmer" } },
      { q: "Můžete nápisy v Ostravě i nalepit?", a: "Ano. Grafiku vyrábíme v Opavě a montáž domluvíme v Ostravě i jinde v Moravskoslezském kraji. Pro nacenění přidejte adresu a fotku místa včetně přístupu ke sklu. Podívejte se na", link: { label: "polepy výloh v Ostravě", href: "/polepy-ostrava" } },
      { q: "Jak zadat sady samolepek pro více poboček?", a: "U každé verze napište rozměr a počet kusů pro konkrétní pobočku. Přidejte, kolik samolepek má být na jednom archu. Potřebujete i rozdělení zásilky? Domluvíme ho v rámci", link: { label: "tisku pro agentury", href: "/pro-agentury" } },
      { q: "Mám jen logo v JPG. Co s ním?", a: "Pošlete největší dostupnou verzi a cílový rozměr. Posoudíme, zda jej lze převést do křivek, a případnou přípravu zahrneme do ceny." },
      { q: "Jak malé písmo lze vyřezat?", a: "Záleží na tloušťce tahů, tvaru znaků i fólii. Výšku verzálek kolem 15 mm bereme jako výchozí bod. U jemných detailů ověříme zkušební řez nebo doporučíme tisk." },
      { q: "Budu muset lepit každé písmeno zvlášť?", a: "Nápis dostanete na přenosové fólii. Písmena při nalepení drží vůči sobě stejnou polohu jako v návrhu." },
      { q: "Dají se samolepky dodat po arších?", a: "Ano. Při řezu samolepicí vrstvy zůstane nosný papír vcelku. Stačí domluvit počet motivů, velikost archu a způsob rozdávání." },
    ],
    close: { title: ["Jaký tvar", "vyřízneme?"], text: "Napište rozměr, počet kusů a povrch pro nalepení. Máte logo? Přidejte odkaz." },
  },
};
