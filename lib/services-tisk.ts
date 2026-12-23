import type { ServicePage } from "./types";

/**
 * SEO podstránky sekce /tisk — finální copy.
 * Tón podle wireframu: konverzační, vedený situací zákazníka, ne katalogem.
 */
export const tiskServices: ServicePage[] = [
  {
    slug: "velkoformatovy-tisk",
    hub: "tisk",
    printLayout: "large-format",
    navLabel: "Velkoformátový tisk",
    metaTitle: "Velkoformátový tisk Opava – bannery, fólie a desky | Visibly",
    metaDescription:
      "Velkoplošný tisk v Opavě. Ověřte si rozměr plachty, fólie nebo plakátu a pošlete ho rovnou k nacenění. Tiskneme i na desky. Dodáváme do Ostravy i po kraji.",
    eyebrow: "Tisk · Velkoformát",
    h1: "Velkoformátový\ntisk v Opavě.",
    hint: "Odběr v Opavě, dodání do Ostravy i po celém kraji.",
    intro: "Plachta na plot, fólie na výlohu nebo cedule nad vchod? Podle rozměru a místa vám doporučíme materiál a spočítáme cenu.",
    heroMedia: {
      label: "Tisk z role v opavské dílně",
      variant: "wide",
      src: "/video/epson-tisk-mini.mp4",
      webm: "/video/technologie/prehled-stroj.webm",
      poster: "/images/technologie/prehled-stroj.webp",
      alt: "Pohyb tiskové hlavy nad barevným motivem na roli v tiskárně Epson",
    },
    scroll: { label: "Ověřit rozměr", href: "#rozmer" },
    faqTitle: "Než půjdeme do tisku",
    faq: [
      {
        q: "Bude fotka po zvětšení ostrá?",
        a: "U plakátu, který si lidé prohlédnou zblízka, doporučujeme 150–200 DPI ve výsledné velikosti. U plachty čtené z několika metrů často stačí méně. Pošlete původní fotku a rozměr. Před tiskem zkontrolujeme, jak bude vypadat.",
      },
      {
        q: "Mám jen logo a fotku místa. Stačí to?",
        a: "Ano. Připište přibližný rozměr a text, který má být vidět. Do poptávky vložte odkaz na soubory nebo je přiložte k odpovědi na potvrzovací e-mail. Návrh vám před tiskem pošleme ke schválení.",
      },
      {
        q: "Kam umístíte spoj u velké plachty?",
        a: "Nejdřív zkusíme motiv na roli otočit. Pokud se nevejde ani kratší stranou, navrhneme rozdělení tak, aby spoj pokud možno neprocházel logem, obličejem ani drobným textem.",
      },
      {
        q: "Kdy bude tisk hotový?",
        a: "Napište, kdy má reklama viset a kde. Podle materiálu, dokončení a případné montáže vám potvrdíme termín a řekneme, kdy budeme potřebovat schválenou grafiku.",
      },
    ],
    guides: [
      { label: "Jak připravit data pro tisk", href: "/pruvodce/jak-pripravit-data-pro-tisk" },
    ],
    finalTitle: "Kam přijde váš tisk?",
    finalText: "Stačí přibližný rozměr, počet kusů a místo použití. Pokud potřebujete i montáž, přidejte adresu a odkaz na fotku místa.",
    finalCta: "Nacenit velkoformátový tisk",
  },
  {
    slug: "bannery-a-plachty",
    hub: "tisk",
    printLayout: "banners",
    navLabel: "Bannery a plachty",
    metaTitle: "Tisk bannerů a reklamních plachet v Opavě | Visibly",
    metaDescription:
      "Tisk bannerů na plot, fasádu i lešení. V Opavě vytiskneme plachtu nebo síťovinu, doplníme oka či tunel a domluvíme odběr nebo dodání do Ostravy a okolí.",
    eyebrow: "Tisk · Bannery",
    h1: "Bannery a reklamní\nplachty na míru.",
    intro: "Na plot, fasádu nebo lešení? V Opavě vám banner vytiskneme a připravíme k zavěšení. Stačí rozměr a fotka místa.",
    hint: "Odběr v Opavě, dodání do Ostravy i po kraji.",
    heroMedia: {
      label: "Hotel Andante, Praha",
      variant: "square",
      src: "/images/realizace-andante-hero-optimized.jpg",
      alt: "Jedenáctimetrový reklamní banner na nároží Hotelu Andante v Praze",
    },
    heightMark: { value: "11 m", href: "#realizace" },
    scroll: { label: "Co ovlivňuje cenu", href: "#cena" },
    faqTitle: "Než půjdeme do tisku",
    faq: [
      {
        q: "Vytisknete plachtu v jednom kuse?",
        a: "Na rolové Agfě tiskneme do šířky 3,2 m. Rozhoduje kratší strana plachty i s rezervou na zakončení. U většího formátu vám v návrhu ukážeme, kde jednotlivé díly spojíme.",
      },
      {
        q: "Jak dlouho banner venku vydrží?",
        a: "Záleží na slunci, větru i tom, jak je plachta vypnutá. Napište, jestli má viset přes víkend, celou sezonu nebo několik let. Podle místa a doby použití doporučíme materiál i uchycení.",
      },
      {
        q: "Co když mám jen logo a text?",
        a: "Pošlete nám je spolu s fotkou místa. Velikost písma navrhneme podle toho, odkud budou lidé banner číst. Grafiku naceníme zvlášť a před tiskem vám pošleme náhled ke schválení.",
      },
      {
        q: "Jak vám pošlu fotku nebo tiskové PDF?",
        a: "Do poptávky vložte odkaz na soubory nebo je přiložte k odpovědi na potvrzovací e-mail. Pokud už máte rám, vyfoťte ho celý a přidejte detail uchycení.",
      },
    ],
    guides: [
      { label: "Jak připravit data pro tisk", href: "/pruvodce/jak-pripravit-data-pro-tisk" },
      { label: "Další možnosti velkoformátového tisku", href: "/tisk/velkoformatovy-tisk" },
    ],
    finalTitle: "Kam pověsíte svůj banner?",
    finalText: "„Potřebuji jeden banner 2 × 1 m na plot v Opavě. Chci oka po obvodu, mám hotové PDF a plachtu si vyzvednu u vás.“",
    finalCta: "Nacenit banner podle rozměru",
  },
  {
    slug: "samolepky-a-folie",
    hub: "tisk",
    printLayout: "stickers",
    navLabel: "Samolepky a fólie",
    metaTitle: "Tisk samolepek, etiket a fólií v Opavě | Visibly",
    metaDescription:
      "V Opavě tiskneme samolepky a etikety už od jednoho archu. Vyřežeme vlastní tvar i nápis z barevné fólie. Dodáme do Ostravy i po Moravskoslezském kraji.",
    eyebrow: "Tisk · Samolepky a fólie",
    h1: "Samolepky\na fólie na míru.",
    intro: "Etikety na sklenice, loga na obaly i nápisy na sklo. V Opavě tiskneme už od jednoho archu a řežeme přesně podle tvaru.",
    hint: "Odběr v Opavě, dodání do Ostravy i po kraji.",
    heroMedia: {
      label: "BBQ Art, Opava",
      variant: "square",
      src: "/images/realizace-bbqart-samolepky-optimized.jpg",
      alt: "Arch kulatých samolepek se žlutými a růžovými logy opavského bistra BBQ Art",
    },
    scroll: { label: "Vybrat tvar", href: "#serie" },
    faqTitle: "Než půjdeme do tisku",
    faq: [
      {
        q: "Kolik stojí tisk samolepek?",
        a: "Cenu určuje spotřeba fólie, počet motivů, složitost výřezu a případná laminace. U jednoho archu se příprava rozpočítá mezi méně kusů. Pokud váháte mezi dvěma náklady, napište oba a cenu za kus porovnáme.",
      },
      {
        q: "Můžu mít na jednom archu víc motivů?",
        a: "Ano. U každé varianty uveďte rozměr a počet kusů. Pokud mají mít všechny stejnou fólii a povrch, můžeme je vytisknout společně. Od každého motivu můžete mít jiný počet kusů.",
      },
      {
        q: "Potřebujete přesnou linku pro výřez?",
        a: "Pokud ji máte, pošlete tiskové PDF s obrysem v samostatné vektorové vrstvě. Jinak pošlete logo a napište, jestli chcete řez těsně kolem motivu, nebo i bílý okraj. Přípravu obrysu zahrneme do nabídky.",
      },
      {
        q: "Bude etiketa držet na studené lahvi?",
        a: "Záleží i na tom, kdy ji nalepíte. Suchá lahev před naplněním a orosené sklo z lednice vyžadují jiný postup. Popište nám povrch, teplotu při lepení a způsob skladování. Podle toho vybereme fólii a lepidlo.",
      },
      {
        q: "Kde si můžu samolepky vyzvednout?",
        a: "Přímo v naší tiskárně na Komárovské 2662/2 v Opavě. Hotové archy dodáme i do Ostravy a dalších měst v Moravskoslezském kraji. Pro nacenění dopravy připište do poptávky místo dodání.",
      },
      {
        q: "Jak vám pošlu logo nebo fotku obalu?",
        a: "Do poptávky vložte odkaz na soubory nebo je přiložte k odpovědi na potvrzovací e-mail. Pokud rozměr teprve vybíráte, vyfoťte obal s pravítkem vedle místa pro etiketu.",
      },
    ],
    guides: [
      { label: "Jak připravit data pro tisk", href: "/pruvodce/jak-pripravit-data-pro-tisk" },
      { label: "Velkoformátový tisk", href: "/tisk/velkoformatovy-tisk" },
      { label: "Tisk pro agentury", href: "/pro-agentury" },
      { label: "Jak dodáváme tisk do Ostravy", href: "/tiskarna-ostrava" },
    ],
    finalTitle: "Kam je budete lepit?",
    finalText: "„Potřebuji 300 kulatých etiket na sklenice s medem. Průměr 40 mm, tři druhy po 100 kusech. Mám hotové PDF, prosím o dodání do Ostravy.“",
    finalCta: "Nacenit samolepky",
  },
  {
    slug: "potisk-predmetu",
    hub: "tisk",
    printLayout: "objects",
    navLabel: "Potisk předmětů",
    metaTitle: "Potisk předmětů v Opavě – UV tisk od 1 kusu | Visibly",
    metaDescription:
      "Potisk reklamních předmětů i vlastních výrobků v Opavě od 1 kusu. Propisky, metry, cedulky a štítky s logem. Přímý UV tisk, krycí bílá a parciální lak.",
    eyebrow: "Tisk · Potisk předmětů",
    h1: "Potisk\npředmětů.",
    intro: "Na klip propisky vytiskneme logo, na metr telefonní číslo a na matnou krabičku vzor, který se ukáže až při naklonění.",
    hint: "Přímý UV tisk v Opavě už od 1 kusu. Potiskneme i vaše výrobky.",
    heroMedia: {
      label: "Sada reklamních předmětů s logem",
      variant: "wide",
      src: "/images/potisk-predmetu-kolekce.webp",
      alt: "Logo RYS na svinovacím metru, dvou propiskách, cedulce s číslem 12, přívěsku na klíče a zápisníku",
    },
    scroll: { label: "Vybrat předměty", href: "#varianty" },
    faqTitle: "Než nám předměty pošlete",
    faq: [
      {
        q: "Můžu přinést vlastní předměty k potisku?",
        a: "Ano. Nejdřív nám je vyfoťte shora a z boku, vyznačte místo pro potisk a připište rozměry. U plastu, kovu, dřeva, skla i plexiskla záleží na povrchové úpravě. Na neznámém materiálu vyzkoušíme, jak barva drží.",
      },
      {
        q: "Kam se vejde logo na propisce nebo metru?",
        a: "U propisky hledáme široký plochý klip nebo rovnou plošku na těle. Na svinovacím metru měříme místo mezi vystouplými okraji krytu. Na skládacím metru můžeme využít bok složených dílů. Pošlete nám fotku konkrétního modelu s pravítkem.",
      },
      {
        q: "Jak velký předmět můžete potisknout?",
        a: "Tisková plocha je 483 × 329 mm. Na standardním stole může být předmět vysoký až 70 mm, po vyjmutí stolu až 150 mm. U vyšších kusů ověříme tvar, upevnění a přístup k ploše pro tisk.",
      },
      {
        q: "Můžu si nejdřív objednat jeden kus na zkoušku?",
        a: "Ano. Na jednom z vašich kusů ověříme přilnavost barvy, umístění i velikost motivu. Po schválení nám vzorek poslouží ke kontrole celé série.",
      },
      {
        q: "Jak připravit logo, lak a seznam jmen?",
        a: "Logo pošlete nejlépe v křivkách jako PDF nebo SVG. Stačí označit, co se má lesknout. Vrstvu pro lak připravíme. Jména nebo čísla zapište do tabulky, každý kus na samostatný řádek.",
      },
      {
        q: "Vydrží potisk mytí?",
        a: "Záleží na povrchu i způsobu čištění. Napište, jak často a čím budete předmět mýt. Před větší objednávkou doporučujeme vyzkoušet běžné čištění na potištěném vzorku.",
      },
      {
        q: "Kde vám můžu předměty předat?",
        a: "Po domluvě je přivezte do naší dílny v Opavě na Komárovské 2662/2. Pokud je chcete poslat, nejdřív nám ukažte fotku. Domluvíme se, jestli pro začátek stačí jeden kus.",
      },
    ],
    guides: [
      { label: "Jaký formát loga poslat", href: "/pruvodce/jaky-format-loga-poslat-do-tiskarny" },
    ],
    finalTitle: "Máte vlastní předmět?",
    finalText: "Ukažte nám ho shora a z boku. Připište počet kusů, rozměry a termín. Odkaz na fotku vložte do formuláře nebo ji pošlete e‑mailem.",
    finalCta: "Nacenit potisk předmětů",
  },
  {
    slug: "tapety",
    hub: "tisk",
    navLabel: "Tisk tapet",
    metaTitle: "Tisk tapet a fototapet na míru Opava | Visibly",
    metaDescription:
      "Tisk tapet a fototapet na míru v Opavě. Vliesové i samolepicí, omyvatelné, na přesný rozměr stěny. Zaměření, tisk i lepení — kanceláře, provozovny i byty.",
    eyebrow: "Tisk · Tapety",
    h1: "Tapety na míru vaší stěně.",
    intro:
      "Fototapeta do kanceláře, grafika na stěnu provozovny nebo motiv domů. Tiskneme na přesný rozměr — včetně vyřezání kolem dveří, oken a zásuvek.",
    heroMedia: { label: "Kruhová fotografie · tapeta na stěně kanceláře", variant: "circle" },
    split: {
      title: "Stěnu už máte. Zbývá ji využít.",
      text: "Největší plocha v místnosti obvykle nedělá nic. Tapeta na míru z ní udělá kus značky, klidné pozadí k práci nebo místo, které si lidé vyfotí — podle toho, co od prostoru čekáte.",
      media: { label: "Detail · tisk tapety na velkoformátu", variant: "circle" },
    },
    proof: [
      { title: "Na přesný rozměr", text: "Tiskneme podle zaměřené stěny, ne na standardní role." },
      { title: "Do interiéru bez zápachu", text: "Inkousty po vytvrzení nezapáchají — prostor můžete hned používat." },
      { title: "Nalepíme, nebo poradíme", text: "Lepení zvládneme u vás. Kutilům předáme popsané pruhy a postup." },
    ],
    variantsTitle: "Kam tapetu chystáte?",
    variants: [
      { title: "Do kanceláře a na recepci", text: "Značka na stěně za recepcí nebo klidný motiv do zasedačky.", href: "/kontakt#poptavka", cta: "Poptat tapetu" },
      { title: "Do provozovny a prodejny", text: "Stěna, která ladí s označením i výlohou.", href: "/reklama/interierova-reklama", cta: "Projít interiérovou reklamu" },
      { title: "Domů a do dětského pokoje", text: "Vlastní fotka nebo motiv na míru v interiérové kvalitě.", href: "/tisk/tisk-fotoobrazu", cta: "Projít fotoobrazy" },
      { title: "Na sklo a příčky", text: "Kde má prosvítat světlo, řešíme mléčné a děrované fólie.", href: "/polepy/interierove-polepy", cta: "Projít interiérové polepy" },
    ],
    band: {
      title: "Máte jen fotku a rozměr?",
      text: "Stačí. Ověříme, jestli fotka na tu velikost stačí — a řekneme to dřív, než se tiskne.",
      cta: "Poslat podklady",
      href: "/kontakt#poptavka",
    },
    process: {
      title: "Od zaměření po hotovou stěnu.",
      steps: [
        { title: "Zaměření", text: "Změříme šířku, výšku i překážky — zásuvky, vypínače, dveře." },
        { title: "Podklad a kontrola", text: "Prověříme rozlišení na skutečný rozměr, ne na náhled." },
        { title: "Tisk a nařezání", text: "Vytiskneme s přesahem a nařežeme na pruhy podle stěny." },
        { title: "Lepení", text: "Nalepíme u vás, nebo předáme popsané pruhy s postupem." },
      ],
    },
    faqTitle: "Než si objednáte tapetu",
    faq: [
      {
        q: "Jaká fotka stačí na tapetu přes celou stěnu?",
        a: "Na tapetu se díváte z metru, ne z dálky jako na billboard — potřebuje tedy víc detailu. Orientačně na stěnu 3 × 2,5 m chcete fotku aspoň kolem 20 Mpx. Pošlete originál, přepočítáme rozlišení na skutečný rozměr a řekneme to dřív, než se tiskne.",
      },
      {
        q: "Musí být stěna dokonale rovná?",
        a: "Nemusí. Vliesová tapeta drobné nerovnosti a vlasové praskliny schová. Co neschová: sypající se omítku, čerstvou vlhkost nebo mastnotu — tam je potřeba stěnu nejdřív opravit, jinak se tapeta časem pustí.",
      },
      {
        q: "Dá se tapeta umýt?",
        a: "Podle materiálu. Do chodeb, kuchyněk a provozoven volíme omyvatelný povrch nebo laminaci — otřete hadrem a nic se nestane. Do klidné kanceláře je to příplatek navíc, tak ho sami nedoporučíme.",
      },
      {
        q: "Jak se tapeta jednou sundá?",
        a: "Vliesová jde po pruzích odtáhnout nasucho a zeď většinou zůstane v pořádku. Samolepicí varianta se sundává hůř, proto ji používáme hlavně na hladké povrchy a tam, kde se s výměnou počítá.",
      },
      {
        q: "Kolik tisk tapety stojí?",
        a: "Účtuje se za metr čtvereční — cenu určuje materiál, povrchová úprava a jestli lepíme my. Pošlete rozměr stěny a fotku prostoru, vrátíme konkrétní číslo včetně lepení.",
      },
    ],
    guides: [
      { label: "Jak připravit data pro tisk", href: "/pruvodce/jak-pripravit-data-pro-tisk" },
      { label: "Jak kvalitní fotku potřebuji na fotoobraz", href: "/pruvodce/jak-kvalitni-fotku-na-fotoobraz" },
    ],
    works: ["reformlab", "linealux"],
    finalTitle: "Chcete tapetu na míru?",
    finalCta: "Poptat tapetu",
  },
  {
    slug: "roll-upy",
    hub: "tisk",
    navLabel: "Roll-upy",
    metaTitle: "Roll-upy s tiskem Opava — výroba a výměna bannerů | Visibly",
    metaDescription:
      "Roll-upy s tiskem na míru v Opavě. Kvalitní konstrukce, ostrý tisk a grafika, která prodává i z tří metrů. Výměna banneru ve stávající konstrukci.",
    eyebrow: "Tisk · Roll-upy",
    h1: "Roll-upy, které se rozbalí za deset vteřin.",
    intro:
      "Na veletrh, prezentaci, do prodejny i na recepci. Dodáme kompletní roll-up s tiskem, nebo vyměníme banner ve vaší stávající konstrukci.",
    heroMedia: { label: "Kruhová fotografie · roll-up na stánku", variant: "circle" },
    split: {
      title: "Roll-up čtou lidé v pohybu.",
      text: "Máte dvě vteřiny pozornosti a tři metry vzdálenosti. Proto grafiku roll-upu stavíme odshora: silný titulek, jedna myšlenka, jasný kontakt.",
      media: { label: "Detail · mechanika roll-upu", variant: "circle" },
    },
    proof: [
      { title: "Konstrukce, co vydrží", text: "Mechanika, kterou rozbalíte i po sté bez nadávání." },
      { title: "Grafika stavěná na dálku", text: "Čitelné z místa, kde lidé skutečně stojí." },
      { title: "Výměna banneru", text: "Konstrukci máte? Vyměníme jen tisk." },
    ],
    variantsTitle: "Jakou situaci řešíte?",
    variants: [
      { title: "Potřebuji nový roll-up", text: "Kompletní sestava s tiskem a přepravní taškou.", href: "/kontakt#poptavka", cta: "Poptat roll-up" },
      { title: "Chci vyměnit grafiku", text: "Nový banner do vaší stávající konstrukce.", href: "/kontakt#poptavka", cta: "Poptat výměnu" },
      { title: "Vybavuji celý stánek", text: "Roll-upy, stěny, pulty a tiskoviny v jednom vizuálu.", href: "/tisk/pos-materialy", cta: "Projít POS materiály" },
      { title: "Potřebuji i grafiku", text: "Navrhneme roll-up, který prodává, ne jen informuje.", href: "/kontakt#poptavka", cta: "Probrat návrh" },
    ],
    band: {
      title: "Veletrh za dva týdny?",
      text: "Roll-upy patří k nejrychlejším zakázkám. Napište termín a domluvíme se na rovinu.",
      cta: "Stihnout termín",
      href: "/kontakt#poptavka",
    },
    process: {
      title: "Od podkladů po rozbalení.",
      steps: [
        { title: "Zadání", text: "Kolik roll-upů, kde budou stát a co mají říct." },
        { title: "Grafika", text: "Návrh nebo kontrola vašich dat." },
        { title: "Tisk a kompletace", text: "Tisk, ořez a osazení do konstrukce." },
        { title: "Předání", text: "Hotové, sbalené v tašce, připravené na cestu." },
      ],
    },
    faqTitle: "Než si objednáte roll-up",
    faq: [
      {
        q: "Jaký rozměr roll-upu je nejběžnější?",
        a: "Klasika je 85 × 200 cm — ideální poměr ceny, skladnosti a viditelnosti. Pro větší prostory dodáme i širší formáty (100, 120 cm) nebo oboustranné konstrukce.",
      },
      {
        q: "Jak dlouho roll-up vydrží?",
        a: "Kvalitní konstrukce roky. Nejčastěji se mění grafika, ne mechanika — proto nabízíme výměnu banneru ve stávající konstrukci za zlomek ceny nového setu.",
      },
      {
        q: "Můžu dodat vlastní grafiku?",
        a: "Určitě. Pošleme vám přesnou šablonu s ořezovými značkami a bezpečnou zónou u paty roll-upu, kde grafika mizí v konstrukci. Data před tiskem zkontrolujeme.",
      },
      {
        q: "Co má být na roll-upu, aby fungoval?",
        a: "Jedna hlavní zpráva nahoře, podpůrný text uprostřed, kontakt dole. Logo velké, textu málo. Rádi grafiku navrhneme — je to malá investice s velkým dopadem.",
      },
      {
        q: "Kolik roll-up stojí?",
        a: "Podle konstrukce a formátu. Napište počet kusů a účel, vrátíme konkrétní nabídku — bez skrytých položek.",
      },
    ],
    guides: [{ label: "Jak připravit data pro tisk", href: "/pruvodce/jak-pripravit-data-pro-tisk" }],
    works: ["reformlab"],
    finalTitle: "Potřebujete roll-up na akci?",
    finalCta: "Poptat roll-up",
  },
  {
    slug: "billboardy-a-citylighty",
    hub: "tisk",
    navLabel: "Billboardy a citylighty",
    metaTitle: "Tisk billboardů a citylightů Opava | Visibly",
    metaDescription:
      "Tisk billboardů a citylight plakátů v přesných formátech pro pronajaté plochy. Papír blueback i backlit materiály. Rychlé termíny, Opava a MS kraj.",
    eyebrow: "Tisk · Billboardy a citylighty",
    h1: "Billboardy a citylighty v přesném formátu.",
    intro:
      "Pronajali jste plochu — my dodáme tisk, který na ni přesně sedne. Billboard 510 × 240, citylight 118,5 × 175, nebo cokoli, co provozovatel předepíše.",
    heroMedia: { label: "Kruhová fotografie · billboard u silnice", variant: "circle" },
    split: {
      title: "Billboard čtou řidiči. Máte šest slov.",
      text: "Kolem billboardu se jezdí osmdesátkou. Grafika proto potřebuje obří písmo, jednu myšlenku a kontrast — všechno ostatní je dekorace, kterou nikdo nestihne přečíst.",
      media: { label: "Fotografie · citylight večer", variant: "circle" },
    },
    proof: [
      { title: "Přesné formáty ploch", text: "Tiskneme podle specifikace provozovatele plochy." },
      { title: "Správný materiál", text: "Blueback papír na výlep, backlit pro prosvětlení." },
      { title: "Grafika pro rychlé čtení", text: "Poradíme, co na plochu patří — a co už ne." },
    ],
    variantsTitle: "Jakou plochu jste si pronajali?",
    variants: [
      { title: "Billboard", text: "Klasika 510 × 240 cm, papír blueback pro výlep.", href: "/kontakt#poptavka", cta: "Poptat billboard" },
      { title: "Citylight", text: "Prosvětlená vitrína 118,5 × 175 cm, backlit materiál.", href: "/kontakt#poptavka", cta: "Poptat citylight" },
      { title: "Jiný formát plochy", text: "Bigboard, mostní pás, štít domu — podle specifikace.", href: "/kontakt#poptavka", cta: "Probrat formát" },
      { title: "Hledám vlastní plochu", text: "Nabízíme reklamní plochy přímo v Opavě.", href: "/reklamni-plochy-opava", cta: "Reklamní plochy Opava" },
    ],
    band: {
      title: "Kampaň startuje prvního?",
      text: "Výlepové termíny neposouváme my, ale kalendář. Ozvěte se s předstihem a tisk stihneme.",
      cta: "Stihnout výlep",
      href: "/kontakt#poptavka",
    },
    process: {
      title: "Od specifikace po výlep.",
      steps: [
        { title: "Specifikace plochy", text: "Formát a materiál podle provozovatele." },
        { title: "Grafika", text: "Návrh nebo kontrola dat pro čtení z dálky." },
        { title: "Tisk", text: "Blueback či backlit v přesném rozměru." },
        { title: "Předání", text: "Vám, nebo přímo výlepové firmě." },
      ],
    },
    faqTitle: "Než pošlete billboard do tisku",
    faq: [
      {
        q: "Jaká data potřebujete pro billboard?",
        a: "Ideálně PDF ve skutečné velikosti (nebo 1:10) s rozlišením kolem 70–100 DPI. Zní to málo, ale na billboard z odstupu bohatě stačí. Data vždy zkontrolujeme.",
      },
      {
        q: "Co je backlit a kdy ho potřebuji?",
        a: "Backlit je materiál pro prosvětlené plochy — citylighty a světelné vitríny. Propouští světlo rovnoměrně, takže grafika večer nezšedne. Pro klasický billboard stačí papír blueback.",
      },
      {
        q: "Dodáte tisk přímo výlepové firmě?",
        a: "Ano, běžná praxe. Tisk zabalíme a pošleme podle pokynů provozovatele plochy — vy řešíte jen kampaň.",
      },
      {
        q: "Navrhnete i grafiku kampaně?",
        a: "Ano — a upřímně vám řekneme, když bude na ploše moc textu. Billboard prodává jedna silná myšlenka, ne odstavec.",
      },
      {
        q: "Tisknete i jednotlivé kusy?",
        a: "Ano, od jednoho kusu. Pro série na více ploch platí množstevní ceny.",
      },
    ],
    guides: [{ label: "Jak připravit data pro tisk", href: "/pruvodce/jak-pripravit-data-pro-tisk" }],
    works: [],
    finalTitle: "Máte plochu? Dodáme tisk.",
    finalCta: "Poptat tisk plochy",
  },
  {
    slug: "plakaty",
    hub: "tisk",
    printLayout: "posters",
    navLabel: "Plakáty",
    metaTitle: "Tisk plakátů od 1 kusu – Opava a Ostrava | Visibly",
    metaDescription:
      "Tisk plakátů v Opavě od 1 kusu po tisícové série. A4 až B0 i na míru, na papír pro výlep i fotopapír. Doručení do Ostravy a po celém Moravskoslezském kraji.",
    eyebrow: "Tisk · Plakáty",
    h1: "Tisk plakátů\nv Opavě.",
    intro: "Jeden plakát do rámu, tisíc do ulic. Tiskneme od A4 po velké formáty na míru, na levnější papír pro výlep i na fotopapír.",
    hint: "Dodáme do Ostravy i po celém Moravskoslezském kraji.",
    heroMedia: {
      label: "Plakáty na výlep",
      variant: "wide",
      src: "/images/plakaty/vylep.webp",
      alt: "Čtyři jazzové plakáty pro Opavu a Ostravu vedle sebe na výlepové ploše",
    },
    scroll: { label: "Porovnat formáty", href: "#formaty" },
    faqTitle: "Než pošlete plakát do tisku",
    faq: [
      {
        q: "Vytisknete mi jeden plakát z vlastní fotky?",
        a: "Ano, i jediný kus. Pošlete původní snímek z foťáku nebo telefonu a rozměr rámu. Zkontrolujeme, jestli bude fotka po zvětšení ostrá. Když má jiný poměr stran než rám, ukážeme vám, co by se při ořezu ztratilo.",
      },
      {
        q: "Jaký formát vybrat na koncert nebo festival?",
        a: "Na dveře klubu se hodí A3, do výlohy kavárny A2. Pokud má být název akce vidět přes ulici, zvažte A1, A0 nebo B1. U městského výlepu se nejdřív zeptejte na povolené formáty. Jeden návrh vám upravíme pro všechna místa.",
      },
      {
        q: "Je B2 totéž co 50 × 70 cm?",
        a: "B2 měří 500 × 707 mm. Do rámu na 50 × 70 cm by se tedy o 7 mm nevešel. Změřte papír uvnitř rámu a zadejte jeho přesnou šířku a výšku. Podle nich plakát vytiskneme a ořízneme.",
      },
      {
        q: "Zvládnete i plakát větší než B0?",
        a: "Ano. B0 má 1 000 × 1 414 mm. U většího plakátu nám pošlete oba rozměry. Ověříme, jestli se na roli vybraného papíru vejde kratší strana i s rezervou na ořez.",
      },
      {
        q: "Může mít každé město jinou verzi plakátu?",
        a: "Ano. K souborům připište město, formát a počet kusů. Třeba 200 plakátů A2 pro Opavu a 500 pro Ostravu. Pokud se mění jen datum nebo místo konání, můžeme druhou verzi připravit z vašich grafických podkladů.",
      },
      {
        q: "Navrhnete plakát, když ještě nemám grafiku?",
        a: "Pošlete nám název akce, datum, místo, fotku a loga partnerů. Na velkém plakátu zvýrazníme to, co má člověk přečíst přes ulici. Na menší verzi do kavárny můžeme přidat i program. Návrh naceníme zvlášť a před tiskem vám ho pošleme ke schválení.",
      },
      {
        q: "Jak připravit tiskové PDF?",
        a: "Nastavte stránku na výsledný rozměr, vložte písma a obrázky na krajích nechte přesahovat za čáru řezu. Pro plakáty A2 až A0 čtené zblízka doporučujeme rozlišení 150–200 DPI ve výsledné velikosti. Přesah pro ořez s vámi upřesníme podle formátu.",
      },
    ],
    guides: [
      { label: "Jak připravit data pro tisk", href: "/pruvodce/jak-pripravit-data-pro-tisk" },
      { label: "Velkoformátový tisk", href: "/tisk/velkoformatovy-tisk" },
    ],
    finalTitle: "Kolik plakátů vytiskneme?",
    finalText: "„Na koncert potřebujeme 200 plakátů A2 na výlep a jeden B1 ke vchodu. Máme hotové PDF. Ve čtvrtek je potřebujeme v Ostravě.“",
    finalCta: "Nacenit plakáty",
  },
  {
    slug: "letaky",
    hub: "tisk",
    printLayout: "flyers",
    navLabel: "Letáky",
    metaTitle: "Tisk letáků Opava a Ostrava – A6, A5, A4 i DL | Visibly",
    metaDescription:
      "Tisk letáků v Opavě od pár kusů po tisícové série. Vyberte si papír, vyzkoušejte skládání a porovnejte dva náklady. Dodáme do Ostravy i po celém kraji.",
    eyebrow: "Tisk · Letáky",
    h1: "Tisk letáků\nv Opavě.",
    intro: "Padesát pozvánek na otevření kavárny. Padesát tisíc letáků do schránek. Vytiskneme vám jednoduchý lístek i skládaný leták, který se vejde do kapsy.",
    hint: "Osobní odběr v Opavě. Dodání do Ostravy i po celém Moravskoslezském kraji.",
    heroMedia: {
      label: "Letáky na trhy",
      variant: "wide",
      src: "/images/letaky/hero.webp",
      alt: "Růžové a žluté letáky s ilustracemi rajčat a ředkviček pro trhy v Opavě a Ostravě",
    },
    scroll: { label: "Vyzkoušet skládání", href: "#skladani" },
    faqTitle: "Než dáte leták do tisku",
    faq: [
      {
        q: "Jaký formát letáku vybrat do schránky a jaký na pult?",
        a: "Na jednu akční nabídku do schránky se hodí A5 (148 × 210 mm). Na pozvánku s datem a adresou stačí A6 (105 × 148 mm). Do úzkého stojánku na pultě se vejde leták DL (99 × 210 mm). U vlastního stojánku změřte i výšku přední hrany, aby nezakryla název.",
      },
      {
        q: "Jaký je rozdíl mezi letákem DL a A4 složenou na DL?",
        a: "Samostatný DL je jeden úzký list. Když vytiskneme A4 na šířku z obou stran a dvakrát ji přeložíme, získáte ve stejném stojánku šest ploch pro text a fotky. Na přední stranu se vejde nabídka, dovnitř ceník a dozadu mapa s kontaktem.",
      },
      {
        q: "Kolik stojí tisk 1 000 letáků A5?",
        a: "U stejného počtu rozhoduje papír, tisk na jednu nebo obě strany a dokončení. Vyberte A5, nastavte počet na 1 000 a připište, kam mají letáky dorazit. Pokud zvažujete i 2 000 kusů, doplňte druhé množství. U obou variant dostanete cenu za kus i celkem.",
      },
      {
        q: "Mám jen logo a pár fotek. Navrhnete i grafiku?",
        a: "Ano. Napište, komu leták předáte a co má člověk po přečtení udělat. Třeba přinést kupon do prodejny. Pomůžeme zkrátit text, navrhneme obě strany a pošleme náhled ke schválení. Grafiku v nabídce vyčíslíme zvlášť.",
      },
      {
        q: "Jak připravit PDF pro oboustranný nebo skládaný leták?",
        a: "Do jednoho PDF uložte dvě stránky v rozloženém formátu. Na první dejte líc, na druhou rub. Vložte písma, fotky připravte ideálně ve 300 DPI a pozadí protáhněte o 3 mm za ořez. Text a QR kód nechte alespoň 5 mm od řezu i přehybů. Pro sklad do C si před návrhem vyžádejte přesnou šablonu.",
      },
      {
        q: "Můžu mít pro každou prodejnu jinou akci?",
        a: "Ano. K souborům přiložte seznam poboček, adresy a počty pro každou z nich. Můžeme změnit jen cenu, datum nebo kontakt na zadní straně. Před tiskem vám pošleme jednotlivé verze ke kontrole.",
      },
      {
        q: "Stihnete letáky před začátkem akce?",
        a: "Pošlete nám termín, kdy letáky potřebuje obsluha, pořadatel nebo distributor. Započítáme i čas na skládání, balení a cestu. Potvrdíme vám datum předání a řekneme, do kdy potřebujeme schválenou grafiku.",
      },
    ],
    guides: [
      { label: "Jak připravit data pro tisk", href: "/pruvodce/jak-pripravit-data-pro-tisk" },
      { label: "Vizitky, brožury a další tiskoviny", href: "/tisk/tiskoviny" },
      { label: "Plakáty ke stejné akci", href: "/tisk/plakaty" },
    ],
    finalTitle: "Co bude na vašem letáku?",
    finalText: "„Otevíráme bistro v Ostravě. Potřebujeme 500 letáků A5, z jedné strany menu a z druhé kupon na první kávu. Logo a fotky máme. Zvládnete i návrh?“",
    finalCta: "Nacenit letáky",
  },
  {
    slug: "tiskoviny",
    hub: "tisk",
    navLabel: "Tiskoviny",
    metaTitle: "Firemní tiskoviny Opava — vizitky, letáky, brožury | Visibly",
    metaDescription:
      "Vizitky, letáky, brožury a firemní tiskoviny z Opavy. Grafika, tisk a dokončení na jednom místě — tiskoviny, které ladí se zbytkem vaší značky.",
    eyebrow: "Tisk · Tiskoviny",
    h1: "Tiskoviny, které se neztratí v šuplíku.",
    intro:
      "Vizitky, letáky, brožury, desky i poukázky. Navrhneme a vytiskneme tiskoviny, které ladí s vaší značkou — a které lidé neodloží po první vteřině.",
    heroMedia: { label: "Kruhová fotografie · firemní tiskoviny", variant: "circle" },
    split: {
      title: "Vizitka je nejmenší nosič důvěry.",
      text: "Papír, který dáváte z ruky do ruky, o vás řekne víc než web. Proto u tiskovin hlídáme gramáž, povrch i barevnost proti zbytku vaší identity.",
      media: { label: "Detail · vizitky a brožura", variant: "circle" },
    },
    proof: [
      { title: "Grafika + tisk v jednom", text: "Od návrhu po dokončení bez předávání mezi dodavateli." },
      { title: "Konzistentní barva", text: "Tiskoviny ladí s polepem auta i cedulí na fasádě." },
      { title: "Malé i větší série", text: "Od sta vizitek po tisíce letáků." },
    ],
    variantsTitle: "Co dáváte lidem do ruky?",
    variants: [
      { title: "Vizitky", text: "Klasické i s povrchovou úpravou, která je poznat hmatem.", href: "/kontakt#poptavka", cta: "Poptat vizitky" },
      { title: "Letáky a akční nabídky", text: "Do schránek, na pulty i k objednávkám. Vyberte formát a vyzkoušejte skládání.", href: "/tisk/letaky", cta: "Tisk letáků" },
      { title: "Brožury a katalogy", text: "Vázané prezentace produktů a služeb.", href: "/kontakt#poptavka", cta: "Poptat brožury" },
      { title: "Poukázky a pozvánky", text: "Tiskoviny, které se darují — s papírem, který to unese.", href: "/kontakt#poptavka", cta: "Poptat poukázky" },
    ],
    band: {
      title: "Nemáte logo v tiskové kvalitě?",
      text: "Stává se. Logo překreslíme do křivek, nebo rovnou navrhneme identitu, ze které tiskoviny vyplynou samy.",
      cta: "Návrh loga a identity",
      href: "/navrh-loga-a-vizualni-identity",
    },
    process: {
      title: "Od textu po hotovou tiskovinu.",
      steps: [
        { title: "Zadání", text: "Co tiskovina má říct a komu poputuje." },
        { title: "Návrh", text: "Grafika, papír a dokončení." },
        { title: "Korektura", text: "Odsouhlasíte náhled — žádná překvapení." },
        { title: "Tisk a předání", text: "Vytištěno, ořezáno, připraveno k rozdávání." },
      ],
    },
    faqTitle: "Než si objednáte tiskoviny",
    faq: [
      {
        q: "Kolik vizitek má smysl tisknout?",
        a: "Obvykle 100–500 kusů na osobu. Menší náklad znamená, že při změně telefonu nevyhazujete krabici papíru. Dotisk u nás zvládneme rychle.",
      },
      {
        q: "Pomůžete s textem letáku?",
        a: "Ano. Dobrý leták má jednu nabídku, jeden důvod jednat hned a jeden kontakt. Pomůžeme text zestručnit tak, aby ho někdo skutečně přečetl.",
      },
      {
        q: "Jaký papír na vizitky doporučujete?",
        a: "Minimálně 300 g/m², příjemně matný povrch. Pro výraznější dojem přidáme laminaci soft-touch nebo parciální lak. Vzorky si můžete osahat u nás ve studiu.",
      },
      {
        q: "Tisknete i z dodaných dat?",
        a: "Samozřejmě — data zkontrolujeme (spadávky, barevnost, rozlišení) a upozorníme na rizika ještě před tiskem.",
      },
      {
        q: "Co potřebujete pro nacenění?",
        a: "Typ tiskoviny, formát, počet kusů a představu o papíru. Když si nejste jistí, popište účel — zbytek doporučíme.",
      },
    ],
    guides: [
      { label: "Jak připravit data pro tisk", href: "/pruvodce/jak-pripravit-data-pro-tisk" },
      { label: "Jaký formát loga poslat do tiskárny", href: "/pruvodce/jaky-format-loga-poslat-do-tiskarny" },
    ],
    works: ["ps-green", "reformlab"],
    finalTitle: "Potřebujete vizitky nebo letáky?",
    finalCta: "Poptat tiskoviny",
  },
  {
    slug: "pos-materialy",
    hub: "tisk",
    navLabel: "POS materiály",
    metaTitle: "POS materiály a podpora prodeje Opava | Visibly",
    metaDescription:
      "POS a POP materiály z Opavy — stojky, wobblery, regálové lišty, pultové displeje a označení prodejní plochy. Návrh, tisk a kompletace u nás.",
    eyebrow: "Tisk · POS materiály",
    h1: "POS materiály, které prodávají u regálu.",
    intro:
      "Stojky, wobblery, pultové displeje, regálové lišty i plakáty do prodejny. Vyrobíme podporu prodeje, která zákazníka zastaví v místě, kde se rozhoduje.",
    heroMedia: { label: "Kruhová fotografie · POS stojka v prodejně", variant: "circle" },
    split: {
      title: "O nákupu se rozhoduje metr od regálu.",
      text: "POS materiál je poslední slovo, které ke značce zákazník dostane před rozhodnutím. Musí být vidět, vydržet provoz prodejny a dát se rychle instalovat.",
      media: { label: "Detail · pultový displej", variant: "circle" },
    },
    proof: [
      { title: "Návrh i výroba", text: "Grafika, tisk, řez a kompletace na jednom místě." },
      { title: "Materiály do provozu", text: "Kartony, desky a fólie, které přežijí prodejnu." },
      { title: "Série pro více poboček", text: "Stejný vizuál, spolehlivá opakovatelnost." },
    ],
    variantsTitle: "Co má u regálu pracovat?",
    variants: [
      { title: "Stojky a displeje", text: "Podlahové a pultové poutače z desek a kartonu.", href: "/kontakt#poptavka", cta: "Poptat stojky" },
      { title: "Drobné POS prvky", text: "Wobblery, regálové lišty, cenovkové systémy.", href: "/kontakt#poptavka", cta: "Poptat POS prvky" },
      { title: "Označení prodejní plochy", text: "Navigace a značení uvnitř prodejny.", href: "/reklama/interierova-reklama", cta: "Projít interiér" },
      { title: "Výlohu k tomu", text: "Kampaň dotáhneme i na sklo výlohy.", href: "/polepy/polepy-vyloh", cta: "Projít výlohy" },
    ],
    band: {
      title: "Chystáte kampaň do více prodejen?",
      text: "Připravíme sadu POS materiálů včetně balení po pobočkách — rozvezete a jen instalujete.",
      cta: "Probrat kampaň",
      href: "/kontakt#poptavka",
    },
    process: {
      title: "Od kampaně po regál.",
      steps: [
        { title: "Zadání", text: "Produkt, prodejní místo a cíl kampaně." },
        { title: "Návrh", text: "Grafika a konstrukce prvků." },
        { title: "Výroba", text: "Tisk, řez, kompletace, balení." },
        { title: "Distribuce", text: "Předání po pobočkách nebo na centrálu." },
      ],
    },
    faqTitle: "Než objednáte POS materiály",
    faq: [
      {
        q: "Co všechno patří mezi POS materiály?",
        a: "Vše, co podporuje prodej v místě prodeje: stojky, displeje, wobblery, regálové lišty, plakáty, cenovky, samolepky na podlahu i označení akčních zón.",
      },
      {
        q: "Vyrobíte POS na míru produktu?",
        a: "Ano — konstrukci navrhneme podle rozměrů a váhy produktu, aby displej unesl, co má, a dal se složit bez nářadí.",
      },
      {
        q: "Jak dlouho POS materiály vydrží?",
        a: "Kartonové prvky jsou stavěné na týdny až měsíce kampaně, deskové a fóliové prvky na roky. Materiál volíme podle délky nasazení — zbytečně nepřeplácíte.",
      },
      {
        q: "Zvládnete i malé série?",
        a: "Ano, vyrobíme POS i pro jednu prodejnu. Díky vlastní výrobě nejsme vázaní na velké náklady.",
      },
      {
        q: "Co potřebujete pro nabídku?",
        a: "Co chcete komunikovat, kde bude prvek stát a kolik prodejen vybavujete. Fotka prodejního místa pomůže s návrhem konstrukce.",
      },
    ],
    guides: [{ label: "Jak připravit data pro tisk", href: "/pruvodce/jak-pripravit-data-pro-tisk" }],
    works: ["reformlab"],
    finalTitle: "Potřebujete podporu prodeje?",
    finalCta: "Poptat POS materiály",
  },
  {
    slug: "tisk-fotoobrazu",
    hub: "tisk",
    navLabel: "Tisk fotoobrazů",
    metaTitle: "Tisk fotoobrazů Opava — fotky na stěnu | Visibly",
    metaDescription:
      "Tisk fotoobrazů v Opavě: vaše fotografie jako obraz do interiéru. Fotografická kvalita tisku, poradíme s výběrem fotky i formátu.",
    eyebrow: "Tisk · Fotoobrazy",
    h1: "Fotoobrazy: vaše fotky si zaslouží stěnu.",
    intro:
      "Fotka z dovolené, rodinný portrét nebo záběr z dronu nad vaší firmou. Vytiskneme ji ve fotografické kvalitě jako obraz, který dělá interiéru radost.",
    heroMedia: {
      label: "Fotoobraz v\u00a0interiéru",
      variant: "circle",
      src: "/images/visibly-service-fotoobrazy-optimized.jpg",
      alt: "Zarámovaná kresba a\u00a0fotoobraz na stěně v\u00a0obývacím pokoji",
    },
    split: {
      title: "Z galerie v mobilu na stěnu v obýváku.",
      text: "Nejlepší fotky si nezaslouží zůstat v telefonu. Poradíme s výběrem snímku, ověříme kvalitu dat a doporučíme formát podle stěny, na kterou obraz míří.",
      media: { label: "Detail · tisk fotografie", variant: "circle" },
    },
    proof: [
      { title: "Fotografická kvalita", text: "Tisk s věrnými barvami a jemným detailem." },
      { title: "Kontrola snímku", text: "Ověříme, že fotka na daný formát stačí." },
      { title: "Formát na míru stěně", text: "Od malých formátů po metrové kusy." },
    ],
    variantsTitle: "Jaký obraz chystáte?",
    variants: [
      { title: "Do domácnosti", text: "Rodinné fotky, svatba, cestování.", href: "/kontakt#poptavka", cta: "Poptat fotoobraz" },
      { title: "Do firmy či ordinace", text: "Atmosféra prostoru, které si klienti všimnou.", href: "/kontakt#poptavka", cta: "Poptat do firmy" },
      { title: "Jako dárek", text: "Obraz z fotky je dárek, který se nevrací.", href: "/kontakt#poptavka", cta: "Stihnout dárek" },
      { title: "Sérii do interiéru", text: "Více obrazů v jednotném stylu a rozměrech.", href: "/polepy/interierove-polepy", cta: "Projít interiéry" },
    ],
    band: {
      title: "Nevíte, jestli fotka stačí?",
      text: "Pošlete ji nám — posoudíme rozlišení a řekneme, do jakého formátu se dá tisknout.",
      cta: "Jak kvalitní fotku potřebuji",
      href: "/pruvodce/jak-kvalitni-fotku-na-fotoobraz",
    },
    process: {
      title: "Od fotky po obraz na stěně.",
      steps: [
        { title: "Fotka", text: "Pošlete snímek v plné kvalitě." },
        { title: "Kontrola a formát", text: "Ověříme data a doporučíme rozměr." },
        { title: "Tisk", text: "Fotografická kvalita na správném materiálu." },
        { title: "Předání", text: "Připravený k pověšení, bezpečně zabalený." },
      ],
    },
    faqTitle: "Než necháte fotku vytisknout",
    faq: [
      {
        q: "Jak kvalitní fotku potřebuji?",
        a: "Záleží na formátu — na menší obraz stačí běžná fotka z novějšího telefonu, na metrové formáty je potřeba víc. Fotku posoudíme zdarma a na rovinu řekneme, kam až se dá zvětšit.",
      },
      {
        q: "Jaké formáty fotoobrazů děláte?",
        a: "Standardní řady i rozměry přesně na míru vaší stěně. S výběrem poradíme podle místa — pošlete fotku stěny a rozměr sedne napoprvé.",
      },
      {
        q: "Pošlu fotku mobilem. Stačí to?",
        a: "Většinou ano — jen ji posílejte v originální velikosti (ne přes chat, který ji zmenší). Nejlépe úschovnou, e-mailem v příloze nebo přes cloud.",
      },
      {
        q: "Jak dlouho výroba trvá?",
        a: "Běžně do týdne. Před svátky doporučujeme objednat s předstihem — fotoobrazy jsou oblíbený dárek.",
      },
      {
        q: "Vydrží barvy roky?",
        a: "Ano, tiskneme pigmentovými inkousty s vysokou stálostí. Obraz nevystavujte přímému slunci celý den a vydrží věrný mnoho let.",
      },
    ],
    guides: [{ label: "Jak kvalitní fotku na fotoobraz", href: "/pruvodce/jak-kvalitni-fotku-na-fotoobraz" }],
    works: [],
    finalTitle: "Dostaňte fotky z telefonu na stěnu.",
    finalCta: "Poptat fotoobraz",
  },
];
