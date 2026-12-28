import type { ServicePage } from "./types";

/** Samostatné služby studia — nové SEO stránky mimo tři hlavní huby. */
export const studioServices: ServicePage[] = [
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
    guides: [{ label: "Jaký formát loga poslat do tiskárny", href: "/pruvodce/jaky-format-loga-poslat-do-tiskarny" }],
    finalTitle: "Kam přijde vaše logo?",
    finalText: "Napište nám název firmy, čím se zabýváte a kde chcete značku použít jako první. Máte původní logo? Přidejte odkaz. Navrhneme rozsah práce a spočítáme cenu.",
    finalCta: "Probrat logo a identitu",
  },
  {
    slug: "webdesign",
    hub: null,
    navLabel: "Webdesign",
    metaTitle: "Webdesign Opava — weby pro firmy a živnostníky | Visibly",
    metaDescription:
      "Tvorba webů v Opavě: webové vizitky a firemní weby, které ladí s vaší značkou na cedulích, autech i tiskovinách. Návrh a realizace od Visibly.",
    eyebrow: "Studio · Webdesign",
    h1: "Web, který ladí s cedulí na vaší fasádě.",
    intro:
      "Firemní web a webová vizitka od studia, které zná vaši značku z výroby. Zákazník, který vás našel v ulici, u vás pozná i web — a naopak.",
    heroMedia: { label: "Web ReformLab na notebooku před prosklenou stěnou studia pilates", src: "/images/realizace-reformlab-hero-optimized.jpg", variant: "circle" },
    split: {
      title: "Web je vaše provozovna, která nikdy nezavírá.",
      text: "Většina zákazníků si vás před návštěvou či telefonátem prohlédne online. Stavíme weby, které řeknou podstatné za pár vteřin: co děláte, pro koho a jak vás kontaktovat.",
      media: { label: "Návrh webu LineaLux s osvětleným interiérem na monitoru", src: "/images/realizace-linealux-web-optimized.jpg", variant: "circle" },
    },
    proof: [
      { title: "Jednotná značka", text: "Web navazuje na logo, polepy i tiskoviny." },
      { title: "Rychlost a SEO", text: "Weby, které se načtou hned a Google je má rád." },
      { title: "Bez starostí", text: "Doména, hosting a drobné úpravy vyřešíme za vás." },
    ],
    variantsTitle: "Jaký web potřebujete?",
    variants: [
      { title: "Webovou vizitku", text: "Jedna stránka: kdo jste, co děláte, kontakt.", href: "/kontakt#poptavka", cta: "Poptat vizitku" },
      { title: "Firemní web", text: "Více stránek se službami a referencemi.", href: "/kontakt#poptavka", cta: "Poptat firemní web" },
      { title: "Web k nové identitě", text: "Značka a web v jednom projektu — ideální start.", href: "/navrh-loga-a-vizualni-identity", cta: "Projít identitu" },
      { title: "Oživit zastaralý web", text: "Redesign, který zachová adresu i pozice.", href: "/kontakt#poptavka", cta: "Probrat redesign" },
    ],
    band: {
      title: "Značka, web i výroba z jedné ruky.",
      text: "LineaLux nebo ReformLab jsme dělali přesně takhle — podívejte se na výsledek.",
      cta: "Prohlédnout realizace",
      href: "/realizace",
    },
    process: {
      title: "Od obsahu po spuštění.",
      steps: [
        { title: "Zadání", text: "Co má web říct a co má návštěvník udělat." },
        { title: "Struktura a texty", text: "Obsah dřív než barvičky." },
        { title: "Design a stavba", text: "Web ladící s vaší identitou." },
        { title: "Spuštění", text: "Doména, měření a předání přístupů." },
      ],
    },
    faqTitle: "Než se pustíte do webu",
    faq: [
      {
        q: "Kolik stojí firemní web?",
        a: "Webová vizitka od nižších desítek tisíc, větší firemní web podle rozsahu. Po úvodním rozhovoru dostanete nabídku s pevnou cenou — bez hodinových překvapení.",
      },
      {
        q: "Pomůžete i s texty na web?",
        a: "Ano, texty považujeme za polovinu webu. Vytáhneme z vás, co je podstatné, a napíšeme to jazykem zákazníka, ne katalogu.",
      },
      {
        q: "Budu si moct web upravovat sám?",
        a: "Podle domluvy — buď postavíme web s administrací, nebo drobné úpravy řešíme my obratem. Pro menší firmy je druhá cesta často levnější i rychlejší.",
      },
      {
        q: "Zajistíte doménu a hosting?",
        a: "Ano, kompletně — doména zůstává psaná na vás, takže o nic nepřijdete, ani kdybychom se jednou rozešli.",
      },
      {
        q: "Uděláte web, i když jste mi nedělali logo?",
        a: "Samozřejmě. Vyjdeme z vaší stávající identity — a když v ní něco chybí, doplníme jen nezbytné minimum.",
      },
    ],
    guides: [],
    works: ["linealux", "reformlab"],
    finalTitle: "Ať vás najdou i na internetu.",
    finalCta: "Poptat web",
  },
];
