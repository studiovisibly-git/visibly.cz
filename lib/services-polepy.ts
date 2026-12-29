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
        guide: { label: "Jaké logo poslat na polep auta", href: "/pruvodce/jaky-format-loga-poslat-do-tiskarny" },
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
      { label: "Matná, nebo lesklá laminace polepu?", href: "/pruvodce/matna-nebo-leskla-laminace" },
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
        guide: { label: "Logo na světlém a tmavém podkladu", href: "/pruvodce/jaky-format-loga-poslat-do-tiskarny" },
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
      { label: "Jak dlouho polep vydrží", href: "/pruvodce/jak-dlouho-vydrzi-polep-auta" },
      { label: "Co chrání potištěnou fólii při mytí", href: "/pruvodce/matna-nebo-leskla-laminace" },
      { label: "Řezaná loga a nápisy", href: "/polepy/rezana-grafika" },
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
        guide: { label: "Jak připravit logo na řezání z fólie", href: "/pruvodce/jaky-format-loga-poslat-do-tiskarny" },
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
      { label: "Jak označit vchod do provozovny", href: "/pruvodce/jak-oznacit-provozovnu" },
      { label: "Ověřit čitelnost nápisu přes ulici", href: "/pruvodce/velikost-pisma-na-banner" },
      { label: "Kdy na tištěnou fólii přidat laminaci", href: "/pruvodce/matna-nebo-leskla-laminace" },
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
    interiorProjects: ["hotel-andante", "reformlab"],
    navLabel: "Interiérové polepy",
    metaTitle: "Interiérové polepy stěn, skel a dveří v Opavě a Ostravě | Visibly",
    metaDescription: "Vyzkoušejte mléčnou fólii na skle zasedačky a spočítejte plochu polepu. V Opavě, Ostravě a okolí polepíme stěny, skleněné příčky i dveře.",
    eyebrow: "Polepy · Interiéry",
    h1: "Interiérové\npolepy.",
    intro: "Na stěnu dáme nápis, na dveře číslo. Mléčná fólie na skle dopřeje lidem v zasedačce víc soukromí.",
    hint: "Zaměříme a nalepíme v Opavě, Ostravě i okolí.",
    heroMedia: {
      label: "Polep recepce hotelu Andante",
      src: "/images/realizace-andante-recepce-optimized.jpg",
      variant: "square",
      alt: "Bílý podpis hotelu Andante na tmavém čele recepčního pultu v Praze",
    },
    scroll: { label: "Vyzkoušet fólie", href: "#soukromi" },
    faqTitle: "Než začneme lepit",
    faq: [
      {
        q: "Kolik stojí polep stěny nebo skleněné příčky?",
        a: "Plocha je první údaj pro kalkulaci. U jednolitého pásu na skle rozhoduje také počet tabulí a přístup z obou stran. U nápisů připočítáme řezání a vybrání drobných částí. Pošlete rozměry, fotku, město a čas, kdy se k ploše dostaneme.",
      },
      {
        q: "Bude přes mléčnou fólii vidět?",
        a: "Mléčná fólie propouští světlo a rozostří obrysy. Člověk těsně u skla může být pořád rozeznatelný. Před výběrem si vyzkoušejte pohled z chodby vsedě i vestoje. U citlivých míst doporučíme ověření na vzorku přímo na skle.",
      },
      {
        q: "Drží polep na hrubé omítce nebo čerstvé malbě?",
        a: "Záleží na struktuře, pevnosti a vyzrání nátěru. Pošlete detail povrchu a datum malování. Pokud se barva drolí nebo se fólie na vzorku odchlipuje, probereme jiný podklad, například desku s grafikou.",
      },
      {
        q: "Dá se fólie po skončení nájmu odstranit?",
        a: "Řekněte nám předem, jak dlouho má polep vydržet. Při výběru fólie s tím počítáme. Na skle mohou zůstat stopy lepidla, ze stěny se při sundávání může uvolnit i část malby. U nejistého povrchu vyzkoušíme malý vzorek na nenápadném místě.",
      },
      {
        q: "Potřebujeme kvůli montáži zavřít provozovnu?",
        a: "U více místností můžeme postupovat po částech. Napište, kudy procházejí zákazníci, kdy můžete uvolnit místo a jestli je možný přístup i po zavírací době. Harmonogram vám potvrdíme před montáží.",
      },
    ],
    guides: [
      { label: "Jak označit provozovnu", href: "/pruvodce/jak-oznacit-provozovnu" },
      { label: "Jak rozvrhnout nápisy na skle", href: "/pruvodce/co-dat-na-vylohu-provozovny" },
      { label: "Matná, nebo lesklá ochrana tisku?", href: "/pruvodce/matna-nebo-leskla-laminace" },
      { label: "Jak připravit logo na skleněnou příčku", href: "/pruvodce/jaky-format-loga-poslat-do-tiskarny" },
      { label: "Polep výlohy z ulice", href: "/polepy/polepy-vyloh" },
      { label: "Označení celého interiéru", href: "/reklama/interierova-reklama" },
    ],
    finalTitle: "Máte fotku prostoru?",
    finalText: "Stačí fotka místa, přibližné rozměry a město montáže. Navrhneme provedení a spočítáme cenu.",
    finalCta: "Poptat polep interiéru",
  },
  {
    slug: "rezana-grafika",
    hub: "polepy",
    cutProject: "witwit",
    navLabel: "Řezaná grafika",
    metaTitle: "Řezaná grafika z fólie v Opavě – loga a nápisy | Visibly",
    metaDescription:
      "V Opavě vyřežeme z fólie nápisy a loga bez pozadí na sklo, auta i cedule. Vyberte barvu, zadejte rozměr a zvolte montáž nebo dodání na přenosové fólii.",
    eyebrow: "Polepy · Řezaná grafika",
    h1: "Řezaná grafika\nz fólie.",
    intro: "Celý nápis nalepíte najednou. Jakmile stáhnete přenosovou fólii, mezi písmeny uvidíte sklo výlohy, lak auta nebo povrch cedule.",
    hint: "Vyrábíme v Opavě. Lepíme i v Ostravě a po kraji.",
    heroMedia: {
      label: "Bílé logo WIT WIT z řezané fólie",
      src: "/images/realizace-witwit-logo-optimized.jpg",
      variant: "square",
      alt: "Bílé písmo a tenký rámeček z řezané fólie na boku a zadním skle černé dodávky WIT WIT",
    },
    scroll: { label: "Vybrat fólii", href: "#cena" },
    faqTitle: "Než vyřežeme první písmeno",
    faq: [
      {
        q: "Co je řezaná grafika?",
        a: "Nůž plotru vyřízne do samolepicí fólie obrys každého písmene nebo znaku. Okolní fólii a vnitřky písmen ručně vybereme. Po nalepení tak mezi tahy loga zůstane vidět původní sklo, lak nebo povrch cedule.",
        guide: { label: "Které fólie potřebují laminaci", href: "/pruvodce/matna-nebo-leskla-laminace" },
      },
      {
        q: "Mám jen logo v JPG nebo PNG. Stačí to?",
        a: "Na posouzení ano. Pošlete největší soubor, který máte, a připište výslednou šířku loga. Ověříme, co potřebuje překreslit do křivek, a přípravu zahrneme do nabídky.",
      },
      {
        q: "Jak malé písmo se dá vyřezat?",
        a: "U velkých písmen začínáme orientačně na výšce 15 mm. Záleží na síle tahů i typu fólie. U drobného textu můžeme vyzkoušet řez, zesílit tenké linky nebo doporučit tisk.",
      },
      {
        q: "Umíte vyřezat logo ve více barvách?",
        a: "Každý odstín vyřízneme ze samostatné fólie a díly při lepení sesadíme. Firemní barvu porovnáme se vzorníkem. U barevných přechodů nebo odstínu, který ve fóliích chybí, doporučíme tisk s ořezem.",
        guide: { label: "Jak připravit obrys tištěné samolepky", href: "/pruvodce/jak-pripravit-samolepku-na-vyrez" },
      },
      {
        q: "Dá se nápis nalepit zevnitř výlohy?",
        a: "Ano. Má-li být čitelný z ulice, připravíme ho pro lepení zevnitř zrcadlově. Předem ověříme typ fólie a zabarvení skla. Podklady nám pošlete čitelně a připište, odkud se má nápis číst.",
      },
      {
        q: "Musím lepit každé písmeno zvlášť?",
        a: "Celý nápis drží pohromadě průhledná přenosová fólie. Po sejmutí podkladového papíru přitlačíte grafiku na čistou plochu a přenosku pomalu stáhnete podél povrchu. S menším motivem dostanete i návod.",
      },
      {
        q: "Proč se cena nepočítá jen za metr čtvereční?",
        a: "U otevírací doby ručně vybereme i střed každé nuly. Připravit několik řádků drobného písma tak zabere víc času než vyříznout jednu stejně velkou šipku. Pro přesnou cenu nám stačí ukázat motiv a připsat rozměr a počet kusů.",
      },
      {
        q: "Co potřebujete k nacenění montáže?",
        a: "Vyfoťte celou plochu včetně okolí. Uveďte rozměr grafiky, počet míst, obec a termín. Připište, jak vysoko polep bude a jestli máme odstranit staré nápisy. Podle toho spočítáme práci i dopravu z Opavy.",
      },
    ],
    guides: [
      { label: "Co dát na výlohu provozovny", href: "/pruvodce/co-dat-na-vylohu-provozovny" },
      { label: "Jak označit vstup do provozovny", href: "/pruvodce/jak-oznacit-provozovnu" },
      { label: "Kdy zvolit polep cedule", href: "/pruvodce/uv-tisk-na-desku-nebo-polep" },
      { label: "Spočítat cenu polepu auta", href: "/pruvodce/kolik-stoji-polep-auta" },
      { label: "Jak dlouho vydrží nápis na autě", href: "/pruvodce/jak-dlouho-vydrzi-polep-auta" },
      { label: "Polepy aut", href: "/polepy/polepy-aut" },
      { label: "Polepy v interiéru", href: "/polepy/interierove-polepy" },
      { label: "Reklamní cedule", href: "/reklama/reklamni-cedule" },
    ],
    finalTitle: "Co vám vyřízneme z fólie?",
    finalText: "Pošlete text nápisu nebo odkaz na logo. Stačí připsat šířku a přidat fotku místa. Soubory můžete poslat i v odpovědi na potvrzovací e-mail.",
    finalCta: "Nacenit řezaný nápis",
  },
];
