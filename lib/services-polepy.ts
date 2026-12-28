import type { ServicePage } from "./types";

/** SEO podstránky sekce /polepy — finální copy. */
export const polepyServices: ServicePage[] = [
  {
    slug: "polepy-aut",
    hub: "polepy",
    vehicleProject: "ps-green",
    navLabel: "Polepy aut",
    metaTitle: "Reklamní polepy aut v Opavě – ceny a doba polepu | Visibly",
    metaDescription:
      "Porovnejte cenu a dobu polepu osobního auta od loga na dveřích po celopolep. Návrh ukážeme na fotce vašeho vozu. Lepíme v dílně v Opavě.",
    eyebrow: "Polepy · Auta",
    h1: "Polepy aut\nv Opavě.",
    intro: "Logo na dveře, nebo grafiku přes celý bok? Ještě před výrobou vám ukážeme návrh na fotce vašeho auta.",
    hint: "K fotkám připište model a rok výroby.",
    heroMedia: {
      label: "Částečný polep pick-upu PS GREEN v Opavě",
      variant: "square",
      src: "/images/realizace-ps-green-polep-optimized.jpg",
      alt: "Bílý pick-up PS GREEN s logem na dveřích a siluetou lesa přes zadní kolo až na korbu",
    },
    scroll: { label: "Ceny a čas", href: "#varianty" },
    faqTitle: "Než přivezete auto",
    faq: [
      {
        q: "Potřebuji vlastní grafický návrh?",
        a: "Stačí nám logo, obor a kontakt, který chcete na voze uvést. Na fotce vám ukážeme, jak bude nápis velký a kde ho rozdělí spára mezi dveřmi. Fólii začneme vyrábět po vašem schválení.",
      },
      {
        q: "Mám na dveřích staré logo. Co s ním?",
        a: "Vyfoťte celé dveře a zblízka okraj fólie. Podle stavu starého polepu odhadneme čas na odstranění i dočištění lepidla a zahrneme ho do nabídky.",
      },
      {
        q: "Dá se polepit i přelakovaný díl?",
        a: "Napište nám, který díl se lakoval a kdy. U čerstvého laku potřebujeme znát dobu vytvrzení od lakovny. Odlupující se lak nebo korozi je potřeba nejdřív opravit.",
      },
      {
        q: "Jak dlouho polep auta vydrží?",
        a: "U řezaných nápisů počítejte orientačně s 5–8 lety, u tištěné grafiky s laminací se 3–7 lety. Záleží na fólii, slunci i způsobu mytí. Kapota bývá namáhanější než dveře.",
      },
      {
        q: "Kdy můžu po polepu do myčky?",
        a: "První týden auto nemyjte. Potom ho myjte šetrně, ideálně ručně. Proud vody nesměřujte zblízka na okraje fólie. Pokyny pro konkrétní polep dostanete při převzetí.",
      },
    ],
    guides: [
      { label: "Jak připravit auto před polepem", href: "/pruvodce/jak-pripravit-auto-pred-polepem" },
      { label: "Péče a životnost fólie", href: "/pruvodce/jak-dlouho-vydrzi-polep-auta" },
      { label: "Jak vzniká řezaná grafika", href: "/polepy/rezana-grafika" },
    ],
    finalTitle: "Jaké auto polepíme?",
    finalText: "Vyfoťte kolmo oba boky a záď tak, aby byl v záběru celý vůz. Připište značku, model, rok výroby a termín. Odkaz na fotky vložte do poptávky nebo snímky pošlete v odpovědi na potvrzovací e-mail.",
    finalCta: "Nacenit polep mého auta",
  },
  {
    slug: "polepy-dodavek",
    hub: "polepy",
    vehicleProject: "witwit",
    navLabel: "Polepy dodávek",
    metaTitle: "Polepy dodávek a firemních flotil v Opavě | Visibly",
    metaDescription:
      "Od řezaného nápisu po celopolep dodávky. Porovnejte cenu a dobu v dílně. Pro flotilu připravíme šablony podle modelů a postupné předání v Opavě.",
    eyebrow: "Polepy · Dodávky",
    h1: "Polepy dodávek\na flotil.",
    intro: "Návrh přizpůsobíme každému modelu. Dodávky polepíme v Opavě postupně, aby rozvoz běžel dál.",
    hint: "K fotkám připište modely a počet vozů.",
    heroMedia: {
      label: "Rozvozová dodávka pražské prádelny WIT WIT",
      variant: "square",
      src: "/images/realizace-witwit-logo-optimized.jpg",
      alt: "Matně černá dodávka s bílým logem WIT WIT na boku a pravém zadním skle",
    },
    scroll: { label: "Ceny a čas", href: "#varianty" },
    faqTitle: "Než odstavíte dodávku",
    faq: [
      {
        q: "Stačí znát značku a model dodávky?",
        a: "U stejného modelu se liší délka, výška střechy i počet oken. Pokud znáte označení verze, třeba L2H2, připište ho. Jinak pomůžou fotky obou boků a zadních dveří.",
      },
      {
        q: "Bude telefon čitelný i s otevřenými dveřmi?",
        a: "Pokud často vykládáte s otevřenými dveřmi, pošlete i fotku v této poloze. Zkontrolujeme, kterou část boku posuvné dveře zakryjí, a podle toho vybereme místo pro kontakt.",
      },
      {
        q: "Co když má každá dodávka jinou barvu?",
        a: "Na světlém a tmavém laku můžeme použít dvě barevné varianty loga. Když mají mít vozy i stejnou barvu karoserie, spočítáme celopolep pro každý model zvlášť.",
      },
      {
        q: "Musíme předem sundat starou reklamu?",
        a: "Nechte ji na voze a vyfoťte i okraj staré fólie. Odstranění a dočištění laku započítáme do nabídky i do doby, po kterou bude dodávka v dílně.",
      },
      {
        q: "Jak mýt dodávku po polepu?",
        a: "První týden dodávku nemyjte. Při dalším mytí vynechte tvrdé kartáče a nemiřte vysokotlakou tryskou na hrany fólie. Pokyny k péči můžete předat každému řidiči při převzetí klíčů.",
      },
    ],
    guides: [
      { label: "Jak připravit vůz před polepem", href: "/pruvodce/jak-pripravit-auto-pred-polepem" },
      { label: "Řezaná loga a nápisy", href: "/polepy/rezana-grafika" },
      { label: "Jak dlouho polep vydrží", href: "/pruvodce/jak-dlouho-vydrzi-polep-auta" },
    ],
    finalTitle: "Kolik vozů polepíme?",
    finalText: "Pošlete seznam modelů, počet kusů od každého a termíny, kdy se bez nich obejdete. Každý typ vyfoťte z obou boků a zezadu. Vložte odkaz na fotky nebo je přiložte k odpovědi na potvrzovací e-mail.",
    finalCta: "Nacenit dodávku nebo flotilu",
  },
  {
    slug: "polepy-vyloh",
    hub: "polepy",
    storefrontProject: "reformlab",
    navLabel: "Polepy výloh",
    metaTitle: "Polepy výloh v Opavě a Ostravě – návrh a montáž | Visibly",
    metaDescription:
      "Polepy výloh a dveří v Opavě, Ostravě i celém Moravskoslezském kraji. Porovnejte čtyři fólie a zadejte rozměry skel. Návrh ukážeme na fotce vaší provozovny.",
    eyebrow: "Polepy · Výlohy",
    h1: "Polepy výloh\nv Opavě\na Ostravě.",
    intro: "Logo na dveře, nebo reklamu přes celou výlohu? Návrh ukážeme na vaší fotce. Na zaměření a montáž přijedeme kamkoliv v kraji.",
    hint: "Pro první odhad stačí fotka z ulice a město.",
    heroMedia: {
      label: "Polep výlohy studia ReformLab v Brně",
      variant: "square",
      src: "/images/realizace-reformlab-polep-optimized.jpg",
      alt: "Výloha studia ReformLab v brněnské pasáži s fotografií cvičení, odkazem na rezervace a šipkami ke vchodu",
    },
    scroll: { label: "Porovnat fólie", href: "#varianty" },
    faqTitle: "Než polepíme výlohu",
    faq: [
      {
        q: "Můžu objednat jen logo a otevírací dobu na dveře?",
        a: "Ano. Pošlete logo, přesné znění otevírací doby a fotku celých dveří včetně kliky. Písmena vyřežeme z fólie bez pozadí. Když se otevírací doba změní, vyměníme jen příslušný řádek.",
      },
      {
        q: "Jak zastínit výlohu a nepřijít o denní světlo?",
        a: "V salonu často stačí mléčná fólie s efektem pískovaného skla ve výšce křesel. Při zaměření zkontrolujeme pohled z chodníku na sedícího zákazníka. Horní část skla může zůstat čirá.",
      },
      {
        q: "Je přes perforovanou fólii vidět i večer?",
        a: "Když je venku světleji, lidé z ulice vidí hlavně tisk a vy přes drobné otvory vidíte ven. Po setmění může být do rozsvícené místnosti vidět. Pokud potřebujete soukromí i večer, na tu část okna doporučíme mléčnou nebo neprůhlednou fólii.",
      },
      {
        q: "Sundáte i starý polep výlohy?",
        a: "Ano. Kromě celé výlohy vyfoťte zblízka okraj staré fólie. Podle jejího stavu započítáme do nabídky čas na odstranění polepu a dočištění lepidla.",
      },
      {
        q: "Jak dlouho polep skla vydrží?",
        a: "Řezané nápisy mohou na skle vydržet i pět let a déle. Záleží na typu fólie, slunci a mytí. Pro sezónní akci vybereme snímatelnou fólii a oddělíme ji od stálého loga.",
      },
      {
        q: "Musíme kvůli montáži zavřít?",
        a: "Menší výlohu obvykle polepíme během několika hodin. U vstupních dveří můžeme domluvit práci před otevřením nebo po zavírací době. V obchodním centru nám předem pošlete časy, kdy správa umožňuje montáž.",
      },
      {
        q: "Polepíte ve stejném stylu více poboček v kraji?",
        a: "Ano. Máte třeba prodejny v Ostravě, Havířově a Frýdku-Místku? Ke každé adrese přidejte fotku vstupu a otevírací dobu. Společný motiv upravíme podle členění výloh. Termín montáže a dopravu budete znát předem z nabídky.",
      },
    ],
    guides: [
      { label: "Co dát na výlohu provozovny", href: "/pruvodce/co-dat-na-vylohu-provozovny" },
      { label: "Řezaná loga a nápisy", href: "/polepy/rezana-grafika" },
      { label: "Polepy skel v interiéru", href: "/polepy/interierove-polepy" },
    ],
    finalTitle: "Co má být vidět z ulice?",
    finalText: "Vyfoťte výlohu zpříma i s rámy a vchodem. Připište město, co chcete na skle a kdy otevíráte. Odkaz na fotky vložte do poptávky nebo snímky přiložte k odpovědi na potvrzovací e-mail.",
    finalCta: "Nacenit polep výlohy",
  },
  {
    slug: "interierove-polepy",
    hub: "polepy",
    navLabel: "Interiérové polepy",
    metaTitle: "Interiérové polepy Opava — stěny, sklo, orientace | Visibly",
    metaDescription:
      "Interiérové polepy v Opavě: grafika na stěny, mléčné fólie na sklo, značení kanceláří a provozoven. Prostor, který mluví vaší značkou.",
    eyebrow: "Polepy · Interiéry",
    h1: "Interiér, který mluví vaší značkou.",
    intro:
      "Stěny, skla, dveře a recepce. Polepy v interiéru dělají z obyčejného prostoru místo, kde je značka vidět — a kde se klienti i tým cítí, že jsou správně.",
    heroMedia: { label: "Bílý podpis hotelu Andante na černém čele recepčního pultu", src: "/images/realizace-andante-recepce-optimized.jpg", variant: "circle" },
    split: {
      title: "Prostor je médium, které máte zadarmo.",
      text: "Recepce bez značky je jen chodba. Grafika na stěně, hodnoty na skle zasedačky nebo mapa provozu u vstupu — interiér umí pracovat pro firmu každý den.",
      media: { label: "Pískovaná fólie na prosklených dveřích hotelu Andante", src: "/images/realizace-andante-dvere-optimized.jpg", variant: "circle" },
    },
    proof: [
      { title: "Materiál podle povrchu", text: "Jiná fólie na sklo, jiná na zeď, jiná na nábytek." },
      { title: "Od návrhu po aplikaci", text: "Návrh, tisk, řez i lepení — jedna parta." },
      { title: "Bez omezení provozu", text: "Aplikace o víkendu nebo po pracovní době." },
    ],
    variantsTitle: "Kterou část interiéru řešíte?",
    variants: [
      { title: "Stěny a recepce", text: "Loga, grafika a nápisy, které dělají první dojem.", href: "/kontakt#poptavka", cta: "Poptat polep stěn" },
      { title: "Skla a příčky", text: "Mléčné fólie pro soukromí i bezpečnostní značení skel.", href: "/kontakt#poptavka", cta: "Poptat fólie na sklo" },
      { title: "Orientace v budově", text: "Kompletní orientační systémy řešíme samostatně.", href: "/reklama/orientacni-systemy", cta: "Projít orientaci" },
      { title: "Výlohu zvenku", text: "Polep výlohy má vlastní pravidla i stránku.", href: "/polepy/polepy-vyloh", cta: "Projít výlohy" },
    ],
    band: {
      title: "Otevíráte novou pobočku?",
      text: "Vybavíme ji od výlohy přes recepci po orientační značení — v jednom stylu a termínu.",
      cta: "Probrat pobočku",
      href: "/kontakt#poptavka",
    },
    process: {
      title: "Od půdorysu po hotový prostor.",
      steps: [
        { title: "Zadání", text: "Fotky prostoru a co v něm má značka dělat." },
        { title: "Návrh", text: "Grafika na fotky vašich stěn a skel." },
        { title: "Výroba", text: "Tisk a řez na materiály pro daný povrch." },
        { title: "Aplikace", text: "Čistě, rychle, mimo váš provoz." },
      ],
    },
    faqTitle: "Co je dobré vědět před polepem interiéru",
    faq: [
      {
        q: "Drží fólie i na strukturované zdi?",
        a: "Na hladké a mírně strukturované zdi ano — používáme fólie určené přímo na stěny. U hrubých omítek doporučíme alternativu, třeba desku s grafikou. Posoudíme z fotky.",
      },
      {
        q: "Jde polep později odstranit bez poškození?",
        a: "Ano, interiérové fólie volíme tak, aby se daly odstranit čistě. V pronájmech je to častý požadavek — počítáme s ním od začátku.",
      },
      {
        q: "Umíte i bezpečnostní značení skel?",
        a: "Ano, pruhy či motivy na prosklené příčky, aby do nich nikdo nenarazil. Umíme je udělat tak, že vypadají jako záměrná grafika, ne jako nutné zlo.",
      },
      {
        q: "Kolik stojí polep interiéru?",
        a: "Od stovek korun za značení dveří po desítky tisíc za grafiku celé recepce. Pošlete fotky prostoru a představu — vrátíme konkrétní nabídku.",
      },
      {
        q: "Poradíte, co do prostoru dát?",
        a: "Rádi. Přijdeme, projdeme prostor a navrhneme, kde grafika dává smysl — a kde je silnější nechat zeď prázdnou.",
      },
    ],
    guides: [{ label: "Jak označit provozovnu", href: "/pruvodce/jak-oznacit-provozovnu" }],
    works: ["reformlab", "linealux"],
    finalTitle: "Ať váš prostor pracuje pro značku.",
    finalCta: "Poptat interiérový polep",
  },
  {
    slug: "rezana-grafika",
    hub: "polepy",
    navLabel: "Řezaná grafika",
    metaTitle: "Řezaná grafika z fólie Opava — loga a nápisy | Visibly",
    metaDescription:
      "Řezaná grafika z fólie v Opavě: loga, nápisy a piktogramy na auta, výlohy, stěny i cedule. Přesný řez na ploteru Roland, dlouhá životnost.",
    eyebrow: "Polepy · Řezaná grafika",
    h1: "Řezaná grafika: čisté logo bez pozadí.",
    intro:
      "Logo, nápis nebo piktogram vyříznutý přesně po obrysu. Žádný rámeček, žádné pozadí — jen vaše značka na skle, autě, stěně nebo ceduli.",
    heroMedia: { label: "Řezaný nápis a monogramy nad vchodem do RIBEN HOUSE", src: "/images/realizace-ribenhouse-vstup-optimized.jpg", variant: "circle" },
    split: {
      title: "Nejjednodušší řešení bývá nejelegantnější.",
      text: "Řezaná fólie je disciplína přesnosti: ostrý řez, správné předlepení a čistá aplikace. Odmění se vzhledem, který vypadá jako malovaný — a vydrží roky.",
      media: { label: "Logo hotelu Andante vyříznuté z fólie s pískovaným efektem", src: "/images/realizace-andante-dvere-optimized.jpg", variant: "circle" },
    },
    proof: [
      { title: "Přesný řez po křivce", text: "Roland CAMM-1 řeže přesně to, co je v datech." },
      { title: "Stovky barev fólií", text: "Matné, lesklé, metalické i speciální povrchy." },
      { title: "Životnost 5–8 let", text: "Kvalitní lité fólie i pro venkovní použití." },
    ],
    variantsTitle: "Kam řezanou grafiku umístíme?",
    variants: [
      { title: "Na auto", text: "Logo a kontakt — nejrychlejší polep vozu.", href: "/polepy/polepy-aut", cta: "Projít polepy aut" },
      { title: "Na výlohu", text: "Název, otevírací doba, piktogramy.", href: "/polepy/polepy-vyloh", cta: "Projít výlohy" },
      { title: "Do interiéru", text: "Loga na stěny, značení dveří a skel.", href: "/polepy/interierove-polepy", cta: "Projít interiéry" },
      { title: "Na ceduli či desku", text: "Řezaná grafika jako součást venkovního značení.", href: "/reklama/reklamni-cedule", cta: "Projít cedule" },
    ],
    band: {
      title: "Máte logo jen v JPG?",
      text: "Nevadí — logo překreslíme do křivek, aby šlo řezat. A příště už budete mít data navždy.",
      cta: "Jaký formát loga poslat",
      href: "/pruvodce/jaky-format-loga-poslat-do-tiskarny",
    },
    process: {
      title: "Od loga po nalepený řez.",
      steps: [
        { title: "Data", text: "Logo v křivkách, nebo ho převedeme." },
        { title: "Fólie", text: "Barva a povrch podle podkladu." },
        { title: "Řez a předlep", text: "Vyřežeme, vylepíme, připravíme k aplikaci." },
        { title: "Aplikace", text: "Nalepíme my, nebo předáme s návodem." },
      ],
    },
    faqTitle: "Co je dobré vědět o řezané grafice",
    faq: [
      {
        q: "Čím se liší řezaná grafika od tištěné samolepky?",
        a: "Řezaná grafika je vyříznutá z jednobarevné fólie — nemá pozadí ani okraje, jen čistý tvar. Tisk zvolíme, když grafika obsahuje přechody nebo fotografie. Často obojí kombinujeme.",
      },
      {
        q: "Zvládnete i drobné texty?",
        a: "Ano, s rozumem — příliš malé písmo se špatně aplikuje a zdálky ho nikdo nepřečte. Minimální velikosti doporučíme podle materiálu a umístění.",
      },
      {
        q: "Můžu si řezanou grafiku nalepit sám?",
        a: "Menší motivy ano — předáme je s aplikační fólií a návodem. Větší plochy a oblé povrchy raději svěřte nám, oprava pokažené aplikace bývá dražší než aplikace samotná.",
      },
      {
        q: "Jaké barvy fólií máte?",
        a: "Standardní paleta má desítky odstínů včetně metalických a matných povrchů. Barvu vybíráme podle loga — a když přesný odstín neexistuje, navrhneme nejbližší, nebo tisk.",
      },
      {
        q: "Kolik řezaná grafika stojí?",
        a: "Od stokorun za nápis na dveře po tisíce za velké logo na fasádu. Cena roste s plochou a složitostí řezu — z dat naceníme na korunu.",
      },
    ],
    guides: [
      { label: "Jaký formát loga poslat do tiskárny", href: "/pruvodce/jaky-format-loga-poslat-do-tiskarny" },
    ],
    works: ["reformlab", "rezani-betonu"],
    finalTitle: "Potřebujete čisté logo na plochu?",
    finalCta: "Poptat řezanou grafiku",
  },
];
