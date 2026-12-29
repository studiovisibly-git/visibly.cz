import type { ServicePage } from "./types";

/** SEO podstránky sekce /reklama — finální copy. */
export const reklamaServices: ServicePage[] = [
  {
    slug: "reklamni-cedule",
    hub: "reklama",
    navLabel: "Reklamní cedule",
    metaTitle: "Reklamní cedule Opava a Ostrava – výroba a montáž | Visibly",
    metaDescription:
      "V Opavě vyrábíme reklamní cedule na fasády, ploty i ke dveřím. Porovnejte čitelnost ze 3 až 40 metrů. Montujeme v Ostravě i po celém kraji.",
    eyebrow: "Výroba a montáž",
    h1: "Reklamní\ncedule",
    intro:
      "Z dálky kotouč a dvě slova. U dveří i telefon. Tak vypadá naše cedule pro Řezání betonu. Firemní cedule vyrábíme v Opavě a montujeme v Ostravě i po celém kraji.",
    heroMedia: {
      src: "/images/realizace-rezani-betonu-hero-optimized.jpg",
      label: "Řezání betonu · Opava",
      alt: "Černá firemní cedule Řezání betonu s červenobílým kotoučem na čtyřech distančních úchytech v Opavě",
      variant: "square",
    },
    signProject: "rezani-betonu",
    scroll: { label: "Vyzkoušet čitelnost", href: "#citelnost" },
    hint: "Pro první odhad stačí fotka místa, město a přibližný rozměr.",
    faqTitle: "Na co se ptáte před výrobou",
    faq: [
      {
        q: "Kolik stojí výroba reklamní cedule?",
        a: "U menší cedule počítejte orientačně s několika tisíci korun bez DPH včetně tisku. Cenu ovlivní rozměr desky, materiál, tvar a počet kusů. Dopravu a montáž naceníme zvlášť podle adresy, výšky a přístupu k místu.",
      },
      {
        q: "Jak velká má být cedule nad vchodem?",
        a: "Změřte šířku volné plochy a vyfoťte vchod z místa, kde ho lidé začínají hledat. Do fotky zasadíme návrh v poměru k výloze a dveřím. Když vedle názvu zbývá málo místa, přesuneme seznam služeb na výlohu.",
        guide: { label: "Vyzkoušet velikost písma na dálku", href: "/pruvodce/velikost-pisma-na-banner" },
      },
      {
        q: "Co když máme zateplenou fasádu?",
        a: "Napište nám, pokud znáte tloušťku zateplení a materiál zdi. Při zaměření ověříme, kde se dá cedule uchytit. U výměny starého označení zkontrolujeme i rozteč a stav původních úchytů.",
      },
      {
        q: "Dáte ceduli i na plot nebo k vjezdu?",
        a: "Ano. Pošlete fotku plotu z obou stran. Potřebujeme vidět sloupky a příčky, abychom mohli navrhnout velikost desky a způsob uchycení. U vjezdu přidejte pohled ze směru příjezdu, ať víme, kam umístit šipku.",
      },
      {
        q: "Stačí vám logo, nebo potřebujete hotovou grafiku?",
        a: "Stačí logo, text a fotka místa. Logo ideálně pošlete v křivkách jako PDF nebo SVG. Připravíme rozvržení a před tiskem vám pošleme náhled ke schválení.",
        guide: { label: "Jaký formát loga poslat", href: "/pruvodce/jaky-format-loga-poslat-do-tiskarny" },
      },
      {
        q: "Můžu si ceduli namontovat sám?",
        a: "Ano. Při objednání zvolte samotnou výrobu. Pokud máte vlastní konstrukci, pošlete i rozteče otvorů měřené od středu ke středu. Desku vám podle nich připravíme.",
      },
    ],
    guides: [
      { label: "UV tisk na desku, nebo polep fólií?", href: "/pruvodce/uv-tisk-na-desku-nebo-polep" },
      { label: "Jak označit provozovnu", href: "/pruvodce/jak-oznacit-provozovnu" },
      { label: "Světelná reklama nebo cedule", href: "/pruvodce/svetelna-reklama-nebo-cedule" },
      { label: "Co si ověřit u výrobce reklamy", href: "/pruvodce/jak-poznat-dobrou-tiskarnu-reklamni-vyrobu" },
    ],
    finalTitle: "Kam přijde vaše cedule?",
    finalText: "Pošlete nám fotku z ulice a jednu zblízka. Navrhneme rozměr, materiál i uchycení a spočítáme cenu.",
    finalCta: "Nacenit ceduli",
  },
  {
    slug: "svetelna-reklama",
    hub: "reklama",
    navLabel: "Světelná reklama",
    metaTitle: "Světelná reklama Opava a Ostrava – LED nápisy a boxy | Visibly",
    metaDescription:
      "V Opavě vyrábíme světelné boxy a LED písmena. V Ostravě i celém Moravskoslezském kraji zajistíme zaměření a montáž. Porovnejte tři nápisy ve dne a v noci.",
    eyebrow: "Výroba a montáž",
    h1: "Světelná\nreklama",
    intro:
      "V létě vás lidé poznají podle výlohy. V prosinci už v pět hledají svítící nápis. V Opavě vyrábíme LED písmena a světelné boxy. Namontujeme je v Ostravě i po celém kraji.",
    heroMedia: {
      label: "Model písmene s LED",
      src: "/images/svetlo/pismeno.webp",
      alt: "Model prostorového písmene V s kovovým bokem a rovnoměrně prosvětleným čelem",
      variant: "square",
    },
    lightProject: "hotel-andante",
    scroll: { label: "Porovnat den a noc", href: "#ukazka" },
    hint: "Pro první návrh stačí fotka vchodu, město a přibližná šířka nápisu.",
    faqTitle: "Cena, montáž a servis",
    faq: [
      {
        q: "Kolik stojí světelná reklama?",
        a: "Stejně široké nápisy mohou mít různou cenu. U boxu záleží na počtu svítících stran. U písmen rozhoduje i počet znaků, jejich tvar a kotvení. Z fotky a rozměru připravíme nabídku, ve které rozlišíme výrobu, dopravu a montáž. Uvedeme i to, co zahrnuje zapojení.",
      },
      {
        q: "Jdou rozsvítit i naše stávající písmena?",
        a: "Pošlete nám fotku zepředu i z boku. Zajímat nás bude materiál, hloubka písmen a mezera mezi nápisem a zdí. Podle toho posoudíme, jestli lze doplnit podsvit, nebo bude lepší nasvítit celý nápis zvenku.",
      },
      {
        q: "Co když u vchodu nemáme přívod elektřiny?",
        a: "Napište to do poptávky. Při zaměření s vámi projdeme, kudy by se dal přívod vést a kde zůstane přístup ke zdroji. Zapojení řešíme s kvalifikovaným elektrikářem. Předem si potvrdíme, co zajistíme my a co připraví váš elektrikář.",
      },
      {
        q: "Musí nápis svítit celou noc?",
        a: "Nemusí. Soumrakový senzor reaguje na množství světla venku. Pokud chcete po zavření zhasnout v určitou hodinu, můžeme do návrhu zahrnout časové spínání.",
      },
      {
        q: "Co se stane, když část nápisu přestane svítit?",
        a: "Pošlete fotku rozsvíceného nápisu, na které je vidět i tmavé místo. Podle provedení domluvíme kontrolu a přístup k modulům nebo napájecímu zdroji. Už při návrhu počítáme s tím, aby se k nim dalo dostat i po montáži.",
      },
      {
        q: "Zaměříte nám provozovnu i mimo Opavu a Ostravu?",
        a: "Ano, po domluvě jezdíme po celém Moravskoslezském kraji. Pošlete adresu a fotku celé budovy včetně chodníku nebo parkoviště. Podle přístupu k fasádě navrhneme způsob montáže a započítáme cestu.",
      },
    ],
    guides: [
      { label: "Světelná reklama, nebo cedule?", href: "/pruvodce/svetelna-reklama-nebo-cedule" },
      { label: "Jak označit provozovnu", href: "/pruvodce/jak-oznacit-provozovnu" },
      { label: "Jak velký nápis přečtete přes ulici", href: "/pruvodce/velikost-pisma-na-banner" },
      { label: "Jaký formát loga poslat do výroby", href: "/pruvodce/jaky-format-loga-poslat-do-tiskarny" },
    ],
    finalTitle: "Kde vás mají najít?",
    finalText: "Vyfoťte vchod ze směru, odkud chodí zákazníci. Přidejte město, přibližnou šířku, výšku nad zemí a informaci, jestli je poblíž přívod elektřiny. Navrhneme provedení a spočítáme cenu.",
    finalCta: "Poptat světelnou reklamu",
  },
  {
    slug: "3d-loga",
    hub: "reklama",
    navLabel: "3D loga",
    metaTitle: "3D loga a plastická písmena – Opava a Ostrava | Visibly",
    metaDescription:
      "Vyrábíme 3D loga a prostorové nápisy na fasády i recepce. Otočte si vlastní nápis a vyzkoušejte podsvícení. Výroba v Opavě, montáž v Ostravě a po celém kraji.",
    eyebrow: "Výroba a montáž",
    h1: "3D loga\na plastická\npísmena",
    intro:
      "Zepředu čtete název. Cestou k recepci uvidíte i boky písmen a stín na zdi. V Opavě vyrábíme prostorová loga do interiérů i na fasády. Montujeme je v Ostravě a po celém kraji.",
    heroMedia: {
      src: "/images/realizace-ribenhouse-3d-logo-optimized.jpg",
      label: "RIBEN HOUSE · Praha",
      alt: "Zelený monogram RH a dva řádky plastických písmen RIBEN HOUSE při pohledu zespodu v pražské vstupní hale",
      variant: "square",
    },
    letterProject: "ribenhouse",
    scroll: { label: "Otočit 3D nápis", href: "#model" },
    hint: "K prvnímu odhadu stačí logo, přibližná šířka a fotka místa.",
    faqTitle: "Než dáme logo do výroby",
    faq: [
      {
        q: "Jaký soubor s logem potřebujete?",
        a: "Nejlépe PDF nebo SVG s písmem převedeným do křivek. Pokud máte jen obrázek, pošlete ho s přibližnou šířkou nápisu. Podíváme se, jestli podle něj půjde logo překreslit, a přípravu dat naceníme zvlášť.",
      },
      {
        q: "Půjde vyrobit i tenký rukopisný nápis?",
        a: "U podpisu rozhoduje nejužší tah v konečné velikosti. Zkontrolujeme i tečky a háčky, protože každý potřebuje vlastní oporu. Někdy pomůže zvětšit celé logo, jindy spojit drobné prvky na společném podkladu. Úpravu vám předem ukážeme.",
      },
      {
        q: "Jak se plastická písmena připevňují?",
        a: "Lehké prvky můžeme na vhodný hladký povrch lepit. U větších znaků navrhneme podle stěny skryté kotvení nebo nosnou konstrukci. Polohu jednotlivých písmen přeneseme na stěnu pomocí šablony.",
      },
      {
        q: "Umíte osadit 3D logo na zateplenou fasádu?",
        a: "Ano. Při zaměření ověříme skladbu fasády a kde je nosná zeď. Pokud znáte typ a tloušťku izolace, připište je k poptávce. Pro cenu montáže je důležitá i výška nápisu nad zemí a přístup pro techniku.",
      },
      {
        q: "Může svítit jen obrys loga?",
        a: "Ano. LED moduly skryjeme za neprůsvitná písmena. Světlo dopadne na stěnu a kolem znaků vytvoří záři. Na světlé hladké omítce bude souvislejší než na tmavých lamelách. Pokud má svítit přímo čelo písmene, navrhneme jiné provedení.",
      },
      {
        q: "Jak určíte velikost loga na recepci?",
        a: "Vyfoťte stěnu od vchodu i z místa, kde se návštěvník zastaví u pultu. Přidejte šířku stěny nebo recepčního pultu. Do snímku zasadíme návrh, abyste mohli posoudit velikost loga i volný prostor kolem něj.",
        guide: { label: "Zkouška čitelnosti nápisu na dálku", href: "/pruvodce/velikost-pisma-na-banner" },
      },
    ],
    guides: [
      { label: "V jakém formátu poslat logo", href: "/pruvodce/jaky-format-loga-poslat-do-tiskarny" },
      { label: "Jak označit provozovnu", href: "/pruvodce/jak-oznacit-provozovnu" },
      { label: "Kdy se vyplatí nápis rozsvítit", href: "/pruvodce/svetelna-reklama-nebo-cedule" },
    ],
    finalTitle: "Kam přijde vaše logo?",
    finalText: "Pošlete nám logo a fotku stěny. Připište město a přibližnou šířku nápisu. Navrhneme provedení a spočítáme cenu výroby i montáže.",
    finalCta: "Nacenit 3D logo",
  },
  {
    slug: "venkovni-reklama",
    hub: "reklama",
    navLabel: "Venkovní reklama",
    metaTitle: "Venkovní reklama Opava a Ostrava – označení provozoven | Visibly",
    metaDescription:
      "Vybíráte nápis na fasádu, směrovku k vjezdu nebo banner na plot? Vyzkoušejte si pohled ze 2 až 50 metrů. Vyrábíme v Opavě, montujeme v Ostravě i po kraji.",
    eyebrow: "Označení provozoven",
    h1: "Venkovní\nreklama",
    intro:
      "Přes ulici čtete název obchodu, u dveří otevírací dobu. Vyzkoušejte si, kam dát nápis, aby vás zákazníci našli.",
    heroMedia: {
      src: "/images/realizace-rezani-betonu-hero-optimized.jpg",
      label: "Řezání betonu · Opava",
      alt: "Černá cedule Řezání betonu s bílým nápisem a červenobílým řezným kotoučem v Opavě",
      variant: "square",
    },
    outdoorProject: "rezani-betonu",
    scroll: { label: "Vybrat místo", href: "#vyber" },
    hint: "Výroba v Opavě, montáž v Ostravě i po kraji.",
    faqTitle: "Na co se ptáte před montáží",
    faq: [
      {
        q: "Kolik stojí venkovní reklama na provozovnu?",
        a: "U cedule počítáme rozměr, desku, potisk a uchycení. U prostorového nápisu rozhoduje i počet písmen a případné osvětlení. Montáž naceníme podle adresy, výšky a přístupu k fasádě. Pro první odhad pošlete fotku místa a šířku volné plochy.",
      },
      {
        q: "Jak poznám, jak velký nápis potřebuji?",
        a: "Postavte se tam, odkud zákazníci poprvé hledají vaši provozovnu. Vyfoťte ji bez přiblížení a připište odhad vzdálenosti. Když změříte třeba šířku dveří, můžeme na fotce ukázat velikost nápisu v poměru k domu.",
        guide: { label: "Ověřit čitelnost nápisu na dálku", href: "/pruvodce/velikost-pisma-na-banner" },
      },
      {
        q: "Kdy dát na fasádu výstrč?",
        a: "Když lidé přicházejí podél domu a nápis nad výlohou vidí ze strany. Výstrč míří kolmo do ulice. Z obou směrů na ní může být stejný znak, který zákazník najde i na dveřích.",
      },
      {
        q: "Jak označit vjezd do areálu s více firmami?",
        a: "Vyfoťte příjezd ještě před odbočkou a pak samotnou bránu. K odbočce navrhneme název se šipkou. Za bránou na něj může navázat číslo haly a směrovky k recepci nebo výdeji zboží.",
      },
      {
        q: "Je na plot lepší reklamní plachta, nebo pevná cedule?",
        a: "Na sezónní nabídku se hodí banner, který po akci snadno vyměníte. Pro stálé označení firmy u brány zvažte desku. Pošlete také fotku zadní strany plotu, abychom viděli sloupky a příčky.",
        guide: { label: "Porovnat materiály na ceduli", href: "/pruvodce/jaky-material-na-reklamni-ceduli" },
      },
      {
        q: "Co když potřebujeme souhlas s umístěním reklamy?",
        a: "Pošlete nám podmínky majitele domu nebo příslušného úřadu. Připravíme vizualizaci do fotografie a doplníme rozměry pro projednání. S výrobou počkáme na odsouhlasenou podobu.",
      },
      {
        q: "Jak dlouho vydrží reklama venku?",
        a: "Záleží na materiálu, slunci, větru a uchycení. U trvalého označení počítáme s roky provozu. Když se často mění třeba nabídka jídel, navrhneme stálý držák s vyměnitelnou grafikou.",
      },
      {
        q: "Kam jezdíte na zaměření a montáž?",
        a: "Z Opavy jezdíme do Ostravy a po celém Moravskoslezském kraji. Pro vzdálenější místa domluvíme montáž individuálně. Hotovou ceduli nebo plachtu můžeme poslat po celé ČR.",
      },
    ],
    guides: [
      { label: "Jak označit provozovnu", href: "/pruvodce/jak-oznacit-provozovnu" },
      { label: "Jak vybrat reklamní banner", href: "/pruvodce/jak-vybrat-reklamni-banner" },
      { label: "Kdy má smysl světelná reklama", href: "/pruvodce/svetelna-reklama-nebo-cedule" },
      { label: "Jak využít výlohu a vstupní dveře", href: "/pruvodce/co-dat-na-vylohu-provozovny" },
      { label: "Jak vybrat dodavatele reklamy", href: "/pruvodce/jak-poznat-dobrou-tiskarnu-reklamni-vyrobu" },
    ],
    finalTitle: "Odkud vás mají vidět?",
    finalText: "Pošlete město, fotku provozovny a napište, co má zákazník u vás najít. Navrhneme umístění a spočítáme cenu výroby i montáže.",
    finalCta: "Poptat venkovní reklamu",
  },
  {
    slug: "interierova-reklama",
    hub: "reklama",
    navLabel: "Interiérová reklama",
    metaTitle: "Interiérová reklama pro firmy – Opava a Ostrava | Visibly",
    metaDescription:
      "Vyzkoušejte si proměnu recepce s 3D logem, polepem skla a směrovkami. Navrhneme a vyrobíme označení kanceláří i prodejen v Opavě, Ostravě a po celém kraji.",
    eyebrow: "Označení firemních prostor",
    h1: "Interiérová\nreklama",
    intro:
      "Navrhneme a vyrobíme označení recepcí, kanceláří i prodejen. Vyzkoušejte si, jak k sobě ladí 3D logo, polep skla a směrovky.",
    heroMedia: {
      src: "/images/interierova-reklama/recepce.webp",
      label: "Modelová recepce LUNO",
      alt: "Recepce LUNO s prostorovým logem, horským motivem na skle a stěně, označeným pultem a šipkou ke schodišti",
      variant: "wide",
    },
    brandingProject: "hotel-andante",
    scroll: { label: "Proměnit recepci", href: "#promena" },
    hint: "Výroba v Opavě, montáž v Ostravě i po kraji.",
    faqTitle: "Než otevřete nový prostor",
    faq: [
      {
        q: "Kolik stojí interiérová reklama?",
        a: "U loga za recepcí záleží na šířce nápisu, tvaru písmen a uchycení. U skleněných příček počítáme plochu fólie i počet tabulí. Pošlete nám fotky a orientační rozměry. V nabídce oddělíme jednotlivé prvky a montáž, abyste mohli vybavit prostor i po částech.",
      },
      {
        q: "Stačí nám jen logo na stěnu za recepcí. Můžeme poptat i to?",
        a: "Ano. Změřte šířku volné stěny a vyfoťte ji i s pultem z místa, odkud přichází návštěva. Do fotky zakreslíme velikost a polohu loga. U podsvícených písmen s vámi projdeme i přívod elektřiny.",
        guide: { label: "Jaký formát loga poslat do výroby", href: "/pruvodce/jaky-format-loga-poslat-do-tiskarny" },
      },
      {
        q: "Jak označit skleněnou zasedačku a zachovat světlo?",
        a: "Na sklo můžeme dát jen pruh mléčné fólie v úrovni očí sedících lidí. Nad ním zůstane sklo čiré. Do pruhu lze vyřezat název místnosti nebo vytisknout motiv, který pokračuje na sousedních tabulích.",
      },
      {
        q: "Co se dá instalovat v pronajaté kanceláři bez vrtání?",
        a: "Na hladkém skle často stačí řezaná fólie. U stěny nejdřív ověříme, jak drží malba, a vyzkoušíme vzorek. Pokud nesmíme lepit ani vrtat, můžeme využít stávající závěsy nebo samostatně stojící značení.",
      },
      {
        q: "Kdy začít, když se stěhujeme do nových prostor?",
        a: "Už s půdorysem můžeme naplánovat místa pro loga a směrovky. Připište datum otevření a termín, kdy budou hotové příčky a nábytek. Výrobní rozměry potvrdíme po zaměření na místě.",
      },
      {
        q: "Můžete přijet po zavírací době?",
        a: "Ano, podle rozsahu domluvíme montáž po zavření nebo po jednotlivých místnostech. Z Opavy jezdíme do Ostravy a po celém Moravskoslezském kraji. V zadání uveďte město a čas, kdy se k vám dostaneme.",
      },
    ],
    guides: [
      { label: "Jak označit provozovnu", href: "/pruvodce/jak-oznacit-provozovnu" },
      { label: "Jaký materiál na ceduli k recepci", href: "/pruvodce/jaky-material-na-reklamni-ceduli" },
      { label: "Přímý tisk na desku, nebo fólie?", href: "/pruvodce/uv-tisk-na-desku-nebo-polep" },
      { label: "Reklamní výroba pro Ostravu", href: "/reklama-ostrava" },
    ],
    finalTitle: "Co uvidí lidé ode dveří?",
    finalText: "Vyfoťte prostor od vchodu a přidejte detail stěny nebo skla. Podle fotek, rozměrů a termínu otevření připravíme návrh a nabídku.",
    finalCta: "Nacenit značení",
  },
  {
    slug: "orientacni-systemy",
    hub: "reklama",
    navLabel: "Orientační systémy",
    metaTitle: "Orientační systémy do budov – Opava a Ostrava | Visibly",
    metaDescription:
      "Navrhneme, vyrobíme a namontujeme orientační systém pro vaši budovu. Informační tabule, směrovky, jmenovky a piktogramy. Opava, Ostrava a celý kraj.",
    eyebrow: "Navigace v budovách a areálech",
    h1: "Orientační\nsystémy",
    intro:
      "Od vstupní tabule až ke správným dveřím. Navrhujeme, vyrábíme a montujeme orientační systémy pro firmy, hotely, školy i ordinace.",
    hint: "Výroba v Opavě, montáž v Ostravě i po kraji.",
    heroMedia: {
      src: "/images/realizace-ribenhouse-cedulky-optimized.jpg",
      alt: "Směrovka ze stříbrného dibondu v Riben House vede k apartmánu 102 doprava a ke 103 rovně",
      label: "Riben House · Praha",
      variant: "square",
    },
    wayfindingProject: "ribenhouse",
    scroll: { label: "Projít budovu", href: "#trasa" },
    faqTitle: "Než začnete značit budovu",
    faq: [
      {
        q: "Kolik stojí orientační systém do budovy?",
        a: "U menší provozovny počítejte orientačně s jednotkami tisíc korun. Cenu ovlivní počet tabulí a dveří, materiál, výměnné části a montáž. Pro větší budovu nebo areál připravíme položkový rozpočet podle půdorysu a zaměření.",
      },
      {
        q: "Jak navrhnout navigaci v budově s více patry?",
        a: "Projděte cestu od vstupu jako člověk, který je u vás poprvé. U dveří potřebuje zjistit patro, po výstupu z výtahu směr a na konci chodby číslo místnosti. Stejné názvy a čísla použijte na všech třech místech.",
      },
      {
        q: "Co se hodí na orientační tabule a směrovky?",
        a: "Pro stálé údaje se hodí přímý UV tisk na desku, třeba na hliníkový sendvič Dibond. Na sklo můžeme nalepit piktogram z řezané fólie. U údajů, které se mění, doporučujeme profil s výměnnou vložkou.",
      },
      {
        q: "Jak označit kanceláře, ordinace a hotelové pokoje?",
        a: "U kanceláří a ordinací nechte pevné číslo dveří a vedle něj jméno nebo ordinační dobu, které můžete měnit. V hotelu pomůže už u výtahu rozdělit pokoje podle čísel do jednotlivých chodeb.",
      },
      {
        q: "Jak se mění jméno na dveřní tabulce?",
        a: "U výměnného provedení zůstane držák na dveřích. Vysunete původní vložku a nahradíte ji novou se stejným rozměrem. Zkontrolujte také jméno na hlavní tabuli u vstupu.",
      },
      {
        q: "Umíte navázat na naše logo, barvy a písmo?",
        a: "Ano. Pošlete grafický manuál nebo ukázku současného značení. Na jedné tabulce si ověříme kontrast, velikost písma a délku nejdelšího názvu. Pak stejná pravidla použijeme pro celou sérii.",
        guide: { label: "Jak připravit logo pro výrobu tabulek", href: "/pruvodce/jaky-format-loga-poslat-do-tiskarny" },
      },
      {
        q: "Můžeme doplnit jen jedno patro nebo část areálu?",
        a: "Ano. Vyfoťte stávající cedulku zepředu i z boku a přiložte rozměr. U nového patra prověříme také údaje u hlavního vstupu. U nové haly projdeme cestu od vjezdu k výdeji zboží.",
      },
      {
        q: "Co potřebujete pro nacenění značení?",
        a: "Stačí počet podlaží, přibližný počet dveří, obec a fotky vstupu a rozcestí. Pokud máte půdorys nebo seznam místností, přidejte ho. Počet směrovek můžeme určit společně.",
      },
      {
        q: "Jak dlouho trvá výroba a montáž?",
        a: "Nejdřív společně schválíme seznam názvů, čísla místností a směry šipek. Podle počtu prvků a způsobu uchycení domluvíme termín výroby i montáže. Pokud budovu otevíráte, napište nám rovnou datum.",
      },
      {
        q: "Montujete orientační systémy také v Ostravě?",
        a: "Ano. Vyrábíme v Opavě a na zaměření i montáž jezdíme do Ostravy a po celém Moravskoslezském kraji. U větších zakázek se domluvíme i na instalaci v dalších městech.",
      },
    ],
    guides: [
      { label: "Jak označit provozovnu", href: "/pruvodce/jak-oznacit-provozovnu" },
      { label: "Jak vybrat materiál na ceduli", href: "/pruvodce/jaky-material-na-reklamni-ceduli" },
      { label: "Přímý tisk, nebo výměnné nápisy?", href: "/pruvodce/uv-tisk-na-desku-nebo-polep" },
    ],
    finalTitle: "Kde se lidé ptají na cestu?",
    finalText: "Pošlete nám fotku toho místa nebo půdorys. Navrhneme, kam dát směrovky a které údaje nechat výměnné.",
    finalCta: "Nacenit značení budovy",
  },
  {
    slug: "reklamni-textil",
    hub: "reklama",
    navLabel: "Reklamní textil",
    metaTitle: "Potisk textilu a triček | Ostrava, Opava a celý kraj | Visibly",
    metaDescription:
      "Firemní trička, mikiny, čepice a tašky s logem dodáme do Ostravy, Opavy i celého Moravskoslezského kraje. Vyberte si textil a pošlete logo k nacenění.",
    eyebrow: "Reklama · Textil",
    h1: "Firemní textil, který tým rád nosí.",
    intro:
      "Trička, mikiny a pracovní oblečení s vaším logem. Potiskneme textil, ve kterém tým vypadá k světu na provozovně, u zákazníka i na firemní akci.",
    heroMedia: {
      label: "Tričko s\u00a0potiskem",
      variant: "circle",
      src: "/images/visibly-service-textil-optimized.jpg",
      alt: "Potištěná trika a\u00a0mikina s\u00a0firemními logy na stole v\u00a0dílně",
    },
    split: {
      title: "Oblečený tým je chodící reklama.",
      text: "Sjednocené oblečení působí profesionálně a buduje sounáležitost. Tiskneme termolisem — technologií, která zvládne malé série, přesnou pozici i sytou barvu.",
      media: { label: "Detail · termolis při potisku", variant: "circle" },
    },
    proof: [
      { title: "Od pár kusů", text: "Termolis nemá minimální náklad — potiskneme i 5 triček." },
      { title: "Kvalitní textil", text: "Střihy a gramáže, které vydrží praní i práci." },
      { title: "Přesná pozice", text: "Logo tam, kde má být — na hrudi, zádech i rukávu." },
    ],
    feature: {
      id: "katalog",
      eyebrow: "Online katalog · MALFINI®",
      title: "Vyberte střih a barvu online.",
      text:
        "Trička, mikiny, polokošile i pracovní oblečení — všechno, co umíme potisknout, na jednom místě. Vy si vyberete střih a barvu, my doporučíme technologii potisku a naceníme.",
      points: [
        "390+ modelů",
        "Filtr podle typu, značky, barvy i ceny",
        "Velikosti a dostupnost u každého kusu",
      ],
      cta: { label: "Otevřít katalog", href: "/reklama/reklamni-textil/katalog-malfini" },
      secondary: { label: "Vím, co chci — rovnou poptat", href: "/kontakt#poptavka" },
      badge: "Otevřít katalog · 390+ modelů · ",
      scrollLabel: "Prohlédnout katalog",
      note:
        "Sortiment, fotografie i ceny jsou z katalogu značky MALFINI®, se kterou dlouhodobě pracujeme. Potisk, kalkulaci a předání zajišťuje Visibly.",
      media: {
        label: "Tričko z katalogu",
        variant: "circle",
        src: "https://onlinecatalog.malfini.com/image/product/819/819_96_C~w900.jpg",
        alt: "Tričko ze sortimentu MALFINI k potisku",
        blend: true,
      },
    },
    variantsTitle: "Pro koho textil chystáte?",
    variantsText:
      "Podle nasazení se liší střih, gramáž i způsob potisku. Napište, kde se bude textil nosit — doporučíme, co vydrží praní i provoz.",
    variants: [
      { title: "Pro tým na provozovně", text: "Trička a polokošile pro každodenní nošení.", href: "/kontakt#poptavka", cta: "Poptat trička" },
      { title: "Pro řemeslníky v terénu", text: "Pracovní oblečení, které vydrží zátěž.", href: "/kontakt#poptavka", cta: "Poptat pracovní textil" },
      { title: "Na akci či event", text: "Rychlá série pro jednorázovou příležitost.", href: "/kontakt#poptavka", cta: "Stihnout akci" },
      { title: "Jako dárek klientům", text: "Merch a reklamní předměty k tomu.", href: "/reklama/reklamni-predmety", cta: "Projít předměty" },
    ],
    band: {
      title: "Jak vybrat potisk textilu?",
      text: "Technologie, materiály, životnost — sepsali jsme průvodce, ať vybíráte s přehledem.",
      cta: "Číst průvodce",
      href: "/pruvodce/jak-vybrat-potisk-textilu-pro-firmu",
    },
    process: {
      title: "Od loga po oblečený tým.",
      steps: [
        { title: "Zadání", text: "Počty, velikosti a kde bude logo." },
        { title: "Výběr textilu", text: "Vzorky střihů a materiálů k osahání." },
        { title: "Potisk", text: "Termolis u nás v Opavě." },
        { title: "Předání", text: "Roztříděné podle velikostí, připravené k rozdání." },
      ],
    },
    faqTitle: "Než objednáte firemní textil",
    faq: [
      {
        q: "Jaký je minimální počet kusů?",
        a: "Žádný pevný — termolisem potiskneme i jednotky kusů. Právě proto je ideální pro menší firmy a doplňování velikostí u stávajících týmů.",
      },
      {
        q: "Vydrží potisk praní?",
        a: "Ano, kvalitní nažehlovací fólie vydrží desítky pracích cyklů při dodržení péče (praní naruby, nižší teplota). Zásady předáme s hotovou zakázkou.",
      },
      {
        q: "Můžu si vybrat vlastní značku textilu?",
        a: "Ano — buď vybereme z osvědčených řad, nebo potiskneme textil, který dodáte. U dodaného textilu jen předem ověříme vhodnost materiálu.",
      },
      {
        q: "Umíte i výšivku?",
        a: "Pro zakázky, kde dává výšivka smysl, ji zajistíme ve spolupráci s ověřeným partnerem — a pohlídáme, aby výsledek ladil s potiskem ostatních kusů.",
      },
      {
        q: "Kolik stojí potištěné tričko?",
        a: "Podle textilu a velikosti potisku — orientačně od nižších stovek korun za kus včetně trika. S počtem kusů cena klesá. Napište počty, vrátíme kalkulaci.",
      },
    ],
    guides: [
      { label: "Jak vybrat potisk textilu pro firmu", href: "/pruvodce/jak-vybrat-potisk-textilu-pro-firmu" },
      { label: "Logo na světlé a tmavé tričko", href: "/pruvodce/jaky-format-loga-poslat-do-tiskarny" },
    ],
    works: ["ps-green"],
    finalTitle: "Oblečte tým do vlastních barev.",
    finalCta: "Poptat potisk textilu",
  },
  {
    slug: "reklamni-predmety",
    hub: "reklama",
    navLabel: "Reklamní předměty",
    metaTitle: "Reklamní předměty a firemní dárky | Opava a Ostrava | Visibly",
    metaDescription:
      "Vybíráte firemní dárky s logem? Spočítejte si rozpočet na kus. V Opavě připravíme vzorek i celou sérii reklamních předmětů pro Ostravu a Moravskoslezský kraj.",
    eyebrow: "Dárky s logem",
    h1: "Reklamní\npředměty\na firemní dárky",
    intro:
      "Padesát dárků pro klienty, nebo pět set propisek na veletrh? V Opavě vybereme předměty podle vašeho rozpočtu, připravíme vzorek s logem a dodáme celou sérii do Ostravy i po kraji.",
    heroMedia: {
      src: "/images/darky/sada.webp", variant: "square",
      label: "Ukázková dárková sada",
      alt: "V dárkové krabici je zelený zápisník, kovová propiska a láhev v barvě mědi se stejným motivem hor",
    },
    giftProject: "bbq-art",
    scroll: { label: "Vybrat dárek", href: "#vyber" },
    hint: "Pro první návrh stačí počet lidí, rozpočet a termín.",
    faqTitle: "Než objednáte firemní dárky",
    faq: [
      {
        q: "Můžu si nejdřív objednat jeden kus s logem?",
        a: "U vhodného předmětu zvládneme přímý UV potisk už od jednoho kusu. Když předměty také dodáváme, nejdřív u vybraného modelu ověříme dostupnost vzorku a minimální odběr. Cenu zkoušky vám řekneme předem.",
      },
      {
        q: "Může být na každém dárku jiné jméno?",
        a: "Ano. K logu přiložte seznam jmen, každé na samostatném řádku, přesně včetně diakritiky. Do náhledu vezmeme i nejdelší jméno. Hned uvidíte, jestli se na víko nebo desky zápisníku vejde stejně velkým písmem jako ostatní.",
      },
      {
        q: "Potisknete i předměty, které už máme?",
        a: "Pošlete fotku, rozměry, materiál a počet kusů. U neznámého povrchu vyzkoušíme na jednom kusu, jak na něm barva drží. U lahve nebo hrnku záleží i na zakřivení a na tom, kam má logo přijít.",
      },
      {
        q: "Co se dá přečíst na klipu propisky?",
        a: "U úzkého klipu obvykle vybereme samotný znak nebo krátký název. Pošlete logo v PDF nebo SVG v křivkách. V náhledu v měřítku 1 ∶ 1 zkontrolujete, jestli zůstanou čitelné i mezery mezi písmeny.",
      },
      {
        q: "Jak se počítá cena reklamních předmětů?",
        a: "Vycházíme z ceny předmětu a počtu kusů. Připočítáme přípravu motivu, potisk, případná jména, obaly a dopravu. U sady počítáme všechny položky včetně krabičky. Pokud máte pevný strop na osobu, uveďte ho do poptávky.",
      },
      {
        q: "Kdy začít s vánočními dárky pro firmy?",
        a: "S výběrem začněte ideálně v říjnu. Od data předání odečteme dopravu, balení, potisk i čas na schválení vzorku. Před objednávkou ověříme, že je vybraná barva skladem pro celou sérii.",
      },
    ],
    guides: [
      { label: "V jakém formátu poslat logo", href: "/pruvodce/jaky-format-loga-poslat-do-tiskarny" },
      { label: "Jak k dárkům vybrat firemní textil", href: "/pruvodce/jak-vybrat-potisk-textilu-pro-firmu" },
      { label: "Potisk vlastních předmětů", href: "/tisk/potisk-predmetu" },
    ],
    finalTitle: "Komu uděláte radost?",
    finalText: "Napište nám, pro koho dárky chystáte a kdy je budete rozdávat. Podle počtu a rozpočtu vybereme konkrétní předměty a naceníme je i s vaším logem.",
    finalCta: "Poptat dárky",
  },
];
