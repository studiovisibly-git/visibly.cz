import type { StudioPage } from "./types";

/** Samostatné služby studia — nové SEO stránky mimo tři hlavní huby. */
export const studioServices: StudioPage[] = [
  {
    slug: "navrh-loga-a-vizualni-identity",
    hub: null,
    navLabel: "Logo a vizuální identita",
    metaTitle: "Tvorba loga a vizuální identity – Opava a Ostrava | Visibly",
    metaDescription:
      "Tvorba loga pro firmy z Opavy, Ostravy i celého Moravskoslezského kraje. Od překreslení do křivek po vizuální identitu. Ukázky na autech, cedulích i vizitkách.",
    eyebrow: "Grafické studio v Opavě",
    h1: "Tvorba loga\na vizuální identity",
    intro:
      "Vizitku si prohlédnete zblízka. Na projíždějící dodávku máte vteřinu. Firmám z Opavy, Ostravy i celého kraje ukazujeme už při návrhu, jak bude logo vypadat v obou velikostech.",
    heroMedia: {
      label: "Řezání betonu · Opava",
      src: "/images/realizace-rezani-betonu-hero-optimized.jpg",
      alt: "Červený řezný kotouč s diamantem ve středu na černé ceduli firmy Řezání betonu v Opavě",
      variant: "square",
    },
    identityProject: "rezani-betonu",
    scroll: { label: "Porovnat možnosti", href: "#varianty" },
    hint: "Pro začátek stačí název, obor a místo, kde chcete logo použít.",
    faqTitle: "Cena, termín a podklady",
    faq: [
      {
        q: "Kolik stojí tvorba loga?",
        a: "Návrh nového loga začíná v nižších desítkách tisíc korun. Překreslení naceníme podle složitosti předlohy. U vizuální identity záleží i na tom, jestli potřebujete třeba vizitku, šablonu nabídky nebo grafiku pro celou flotilu aut.",
      },
      {
        q: "Za jak dlouho bude logo hotové?",
        a: "Návrh nového loga obvykle trvá 3 až 5 týdnů včetně úprav. U celé identity potřebujeme víc času. Pokud otevíráte provozovnu, napište nám datum hned na začátku. Do plánu zahrneme i čas na výrobu a montáž označení.",
      },
      {
        q: "Stačí k překreslení fotka vizitky nebo JPG?",
        a: "Ano. Pošlete nejostřejší předlohu, kterou máte, ideálně vyfocenou zpříma. U drobných písmen si s vámi ověříme přesné znění. Logo překreslíme do křivek, aby šlo zvětšit i na fasádu bez zubatých okrajů.",
      },
      {
        q: "Má smysl měnit logo, které už zákazníci znají?",
        a: "Často stačí upravit jeden detail. Když se při výšivce slévají písmena, můžeme připravit jednodušší verzi pro textil. Pokud každá pobočka používá jiný odstín, pomůže sjednotit barvy a pravidla pro tisk.",
      },
      {
        q: "Co obsahuje manuál vizuální identity?",
        a: "Ukazuje, kterou verzi loga použít na světlé a tmavé ploše, kolik místa kolem ní nechat a do jaké velikosti ji lze zmenšit. Doplňuje barvy pro tisk a obrazovky, písmo a dohodnuté ukázky použití. Rozsah manuálu najdete v nabídce.",
      },
      {
        q: "Můžeme návrh vyřešit z Ostravy na dálku?",
        a: "Ano. Na úvod nám pošlete pár vět o firmě a fotku místa, kam logo přijde. Návrhy i připomínky můžeme projít online. Pokud má navázat výroba cedule nebo polep výlohy, domluvíme si v Ostravě zaměření přímo u vás.",
      },
    ],
    guides: [
      { label: "Jaký formát loga poslat do tiskárny", href: "/pruvodce/jaky-format-loga-poslat-do-tiskarny" },
      { label: "Jak připravit samolepku ve tvaru loga", href: "/pruvodce/jak-pripravit-samolepku-na-vyrez" },
      { label: "Logo na firemním oblečení", href: "/pruvodce/jak-vybrat-potisk-textilu-pro-firmu" },
      { label: "Jak značku využít na provozovně", href: "/pruvodce/jak-oznacit-provozovnu" },
    ],
    finalTitle: "Kam přijde vaše logo?",
    finalText: "Napište nám název firmy, čím se zabýváte a kde chcete značku použít jako první. Máte původní logo? Přidejte odkaz. Navrhneme rozsah práce a spočítáme cenu.",
    finalCta: "Probrat logo a identitu",
  },
  {
    slug: "webdesign",
    hub: null,
    webProject: "psgreen",
    navLabel: "Webdesign",
    metaTitle: "Tvorba webových stránek Opava a Ostrava | Visibly",
    metaDescription: "Navrhujeme a programujeme weby pro firmy z Opavy, Ostravy a celého kraje. Prohlédněte si weby PS GREEN a Staveris na mobilu i počítači a vyberte si rozsah.",
    eyebrow: "Webové studio v Opavě",
    h1: "Webdesign\nz Opavy",
    intro: "Na počítači si zákazník porovná vaše služby. Z mobilu vám rovnou zavolá. Tvoříme webové stránky pro firmy z Opavy, Ostravy a celého kraje.",
    heroMedia: {
      label: "PS GREEN · Opava",
      src: "/images/webdesign/psgreen-desktop.webp",
      alt: "Úvod webu PS GREEN s nabídkou péče o zeleň, leteckým záběrem krajiny a poptávkou zakázky",
      variant: "wide",
    },
    scroll: { label: "Vybrat typ webu", href: "#rozsah" },
    guides: [
      { label: "Velikost QR kódu pro odkaz na web", href: "/pruvodce/velikost-qr-kodu-pro-tisk" },
      { label: "Logo a vizuální identita", href: "/navrh-loga-a-vizualni-identity" },
      { label: "Web a výloha ReformLab", href: "/realizace/reformlab" },
    ],
    faqTitle: "Než začneme s webem",
    faq: [
      {
        q: "Kolik stojí vytvoření webových stránek?",
        a: "Záleží na tom, co má web umět a jaké podklady už máte. Středně velký prezentační web s několika službami, referencemi a poptávkovým formulářem může vyjít na nižší desítky tisíc korun bez DPH. Pokud vám stačí jednoduchá vizitka, navrhneme úspornější řešení na jedné stránce. Po krátké konzultaci vám dáme pevnou cenu za domluvený rozsah.",
      },
      {
        q: "Kolik budu platit po spuštění?",
        a: "Počítejte s obnovou domény. Podle řešení přibude hosting, e-mail, případně licence a správa. U každé položky v nabídce odlišíme jednorázovou práci od pravidelné platby. Když se má web měnit dvakrát ročně, porovnáme cenu jednotlivých úprav s provozem administrace.",
      },
      {
        q: "Mám už web. Co bude se starými odkazy?",
        a: "Nejdřív projdeme současné adresy a zjistíme, které stránky lidé nacházejí. Užitečné adresy zachováme. Změněné přesměrujeme na odpovídající obsah a po spuštění ověříme i odkazy z vizitek, QR kódů a firemních profilů, které nám pošlete.",
      },
      {
        q: "Můžu si pak web upravovat sám?",
        a: "Ano. Předem vybereme, co potřebujete měnit. Pro nové reference můžeme připravit jednoduchou šablonu, kam vložíte název, popis a fotky. Při předání si na vlastní zakázce vyzkoušíte, jak ji zveřejnit.",
      },
      {
        q: "Potřebuji hotové logo, texty a fotky?",
        a: "Stačí, když nám ukážete svou práci. Zeptáme se, na co se před objednávkou ptají vaši zákazníci, a připravíme podle toho texty. Z vašich fotek vybereme použitelné záběry a domluvíme, co zbývá nafotit. Můžeme navrhnout i logo.",
        guide: { label: "Který soubor s logem se hodí i pro tisk", href: "/pruvodce/jaky-format-loga-poslat-do-tiskarny" },
      },
      {
        q: "Jak dlouho trvá výroba webových stránek?",
        a: "Termín navrhneme podle počtu stránek, požadovaných funkcí a toho, které podklady už máte hotové. Otevíráte třeba novou provozovnu? Napište nám datum. Ještě před otevřením můžeme spustit stránku s nabídkou, otevírací dobou a mapou. Fotky z otevření a první reference doplníme později.",
      },
      {
        q: "Dostaneme se na první místo v Googlu?",
        a: "Pořadí ani zmínku v odpovědi AI vám nikdo spolehlivě neslíbí. Můžeme ale ověřit, zda Google stránky našel, na které dotazy je ukazuje a kolik lidí se na web proklikne. Podle toho poznáme, kde upravit obsah a co na webu dál měřit.",
      },
    ],
    finalTitle: "Co má váš web umět?",
    finalText: "Napište nám, s čím za vámi lidé chodí a co jim má web usnadnit. Pokud už web máte, přidejte odkaz.",
    finalCta: "Poptat web",
  },
];
