import type { Guide } from "./types";
import { vehiclePrices } from "./vehicle-wrap";

/** Články průvodce: polepy, reklama a textil. Slugy zachovány z původního webu. */
export const guidesPolepyReklama: Guide[] = [
  {
    slug: "kolik-stoji-polep-auta",
    searchTerms: "auto cena kalkulačka ceník dodávka celopolep",
    featured: { position: 3, title: "Spočítat cenu polepu auta" },
    category: "Polepy",
    title: "Kolik stojí polep auta",
    layout: "wrap-budget",
    cover: {
      src: "/images/realizace-ps-green-polep-optimized.jpg",
      alt: "Částečný polep bílého pick-upu PS GREEN se siluetou lesa na boku",
    },
    metaTitle: "Kolik stojí polep auta? Ceník a kalkulačka | Visibly Opava",
    metaDescription:
      `Logo ${vehiclePrices.logo}, celopolep auta ${vehiclePrices.carFull} bez DPH včetně nalepení. Spočítejte si polep auta i dodávky pro Opavu, Ostravu a celý kraj.`,
    excerpt: "Vyberte auto nebo dodávku. Porovnejte cenu za logo, částečný polep i změnu barvy celé karoserie.",
    service: { label: "Polepy aut", href: "/polepy/polepy-aut" },
    related: [
      { label: "Polepy dodávek a flotil", href: "/polepy/polepy-dodavek" },
      { label: "Jak dlouho vydrží polep auta", href: "/pruvodce/jak-dlouho-vydrzi-polep-auta" },
      { label: "Jak připravit auto před polepem", href: "/pruvodce/jak-pripravit-auto-pred-polepem" },
    ],
  },
  {
    slug: "jak-dlouho-vydrzi-polep-auta",
    modified: "2026-12-29",
    searchTerms: "auto životnost fólie mytí údržba lak",
    breakAfter: 3,
    detail: { src: "/images/realizace-ps-green-polep-optimized.jpg", alt: "Částečný polep PS GREEN s motivem přes lem zadního kola" },
    cover: { src: "/images/realizace-rezani-betonu-dodavka-optimized.jpg", alt: "Motiv přes boční dveře a zadní blatník dodávky Řezání betonu" },
    category: "Polepy",
    title: "Jak dlouho vydrží polep auta",
    metaTitle: "Jak dlouho vydrží polep auta — životnost fólií | Visibly",
    metaDescription:
      "Jak se liší životnost levné fólie a polepu s laminací? Jak auto šetrně umýt, kdy zkontrolovat hrany a podle čeho poznat čas na výměnu.",
    excerpt: "Jak se na fólii projeví slunce, mytí a parkování venku. Kdy stačí oprava a kdy už polep vyměnit.",
    body: [
      {
        p: "U kvalitního polepu s laminací počítejte orientačně s 5–8 lety, u levného řešení se 2–3 roky. Skutečnou životnost ovlivní i to, kde parkujete a jak auto myjete. Délku záruky si ověřte u konkrétní fólie.",
      },
      { h2: "Co životnost určuje" },
      {
        ul: [
          "Typ fólie — lité fólie stárnou pomaleji než kalandrované a nekroutí se na prolisech.",
          "Laminace — ochranná vrstva proti UV, mikropoškrábání z mytí a chemii. U tištěných polepů nutnost.",
          "Garážování — auto spící venku na slunci stárne rychleji, polep s ním.",
          "Strany světové — jižní bok vozu vybledne dřív než severní. Fyzika, nic osobního.",
        ],
      },
      { link: { label: "Vybrat fólii podle plánované životnosti", href: "/polepy/polepy-aut" } },
      { h2: "Co polep zabíjí" },
      {
        ol: [
          "Vysokotlaká tryska nastříkaná zblízka na hranu polepu — nejčastější příčina odlepených rohů.",
          "Automyčky s tvrdými kartáči — mikropoškrábání, které matní barvy.",
          "Agresivní chemie a rozpouštědla.",
          "Mechanické poškození — škrábance klíči, větvemi, nákladem.",
        ],
      },
      { h2: "Péče, která prodlouží život" },
      {
        p: "Ruční mytí nebo bezkontaktní myčka s odstupem trysky, žádný vosk přes tištěnou grafiku a občasná kontrola hran. Drobné odlepení rohu umíme opravit za pár minut — přijedete, přelepíme, jedete.",
      },
      { link: { label: "Porovnat matnou a lesklou laminaci polepu", href: "/pruvodce/matna-nebo-leskla-laminace" } },
      { h2: "Kdy je čas na výměnu" },
      { p: [
        "U vybledlé nebo popraskané fólie nechte nejdřív posoudit stav polepu i laku pod ním. Měníte jen telefonní číslo? Pokud je z ",
        { label: "řezané fólie", href: "/polepy/rezana-grafika" },
        " a leží přímo na laku, může stačit výměna jednoho řádku. U čísla vytištěného do fotografie budeme potřebovat vidět celý díl.",
      ] },
      {
        tip: {
          title: "Nejste si jistí stavem polepu?",
          text: "Zastavte se u nás v Opavě — hrany a stav fólie posoudíme na počkání a řekneme, jestli má smysl opravovat, nebo plánovat výměnu.",
        },
      },
    ],
    service: { label: "Polepy aut", href: "/polepy/polepy-aut" },
    related: [
      { label: "Polepy dodávek a flotil", href: "/polepy/polepy-dodavek" },
      { label: "Kolik stojí polep auta", href: "/pruvodce/kolik-stoji-polep-auta" },
      { label: "Matná nebo lesklá laminace", href: "/pruvodce/matna-nebo-leskla-laminace" },
    ],
  },
  {
    slug: "jak-pripravit-auto-pred-polepem",
    modified: "2026-12-29",
    searchTerms: "příprava vůz vozidlo vosk myčka",
    breakAfter: 3,
    detail: { src: "/images/realizace-witwit-hero-optimized.jpg", alt: "Stejný vůz WIT WIT po polepení matnou černou fólií" },
    cover: { src: "/images/realizace-witwit-pred-optimized.jpg", alt: "Modrá dodávka WIT WIT s výstražnými pruhy před celopolepem" },
    category: "Polepy",
    title: "Jak připravit auto před polepem",
    metaTitle: "Jak připravit auto před polepem — checklist | Visibly",
    metaDescription:
      "Checklist přípravy auta na polep: mytí bez vosku, čisté hrany, suchý vůz a co nahlásit předem. Dobře připravené auto = rychlejší aplikace a delší životnost.",
    excerpt: "Mytí bez vosku, suchý vůz, čisté hrany — checklist, který zrychlí aplikaci.",
    body: [
      {
        p: "Přivezte čisté a suché auto umyté bez vosku. Vodu nechte vytéct i ze spár a zpod lišt. Pokud jste některý díl nechali přelakovat nebo na autě zůstala stará fólie, ozvěte se nám předem.",
      },
      { h2: "Den až dva předem" },
      {
        checklist: [
          "Umyjte auto — ideálně ručně nebo bezkontaktně, bez vosku a leštěnek. Program „s voskem“ je před polepem zakázané slovo.",
          "Vynechte konzervace a tekuté stěrky — vytvářejí film, na kterém fólie nedrží.",
          "Nechte auto vyschnout, hlavně lišty, spáry a gumy — voda z nich vytéká ještě hodiny.",
        ],
      },
      { h2: "Co nahlásit předem" },
      {
        checklist: [
          "Opravované nebo přelakované díly — čerstvý lak potřebuje vytvrdnout, jinak fólii nesnese.",
          "Zbytky starého polepu — odstranění je práce navíc, ale zvládneme ji.",
          "Korozi či odloupaný lak — fólie na nich nedrží a při sundání může lak vzít s sebou.",
          "Nedávné mytí s voskem — raději přijeďte o den později, než aplikovat na vosk.",
        ],
      },
      { p: [
        "U ",
        { label: "polepu dodávky", href: "/polepy/polepy-dodavek#varianty" },
        " počítejte i s časem na odstranění staré grafiky. Pokud máte víc vozů, pošlete jejich seznam a napište, které můžete přistavit ve stejný den.",
      ] },
      { h2: "V den aplikace" },
      {
        p: "Přijeďte s čistým suchým vozem, vyklizeným prostorem kolem polepovaných ploch (nosiče, reklamní magnety, samolepky dolů) a s trochou časové rezervy. Aplikujeme v temperované dílně — počasí venku roli nehraje.",
      },
      { link: { label: "Jak probíhá aplikace polepu auta", href: "/polepy/polepy-aut" } },
      { h2: "Péče po polepu" },
      { h3: "Prvních 48 hodin" },
      { p: "Fólii nechte v klidu. Drobné bublinky nemačkejte ani nepropichujte. Když se někde zvedá okraj, vyfoťte ho a ozvěte se nám." },
      { h3: "První týden" },
      { p: "Auto nemyjte alespoň týden od převzetí, ani ručně. Lepidlo potřebuje čas, aby se spojilo s povrchem." },
      { h3: "První mytí a další péče" },
      { p: "Začněte šetrným ručním mytím. Minimálně první měsíc vynechte vysokotlaké mytí hran. Ani později nemiřte tryskou zblízka na okraje fólie. Řiďte se pokyny pro konkrétní polep, které dostanete při předání." },
      {
        tip: {
          title: "Nestíháte přípravu?",
          text: "Domluvíme mytí před aplikací u nás. Auto převezmeme, připravíme a vrátíme polepené — vy řešíte jen předání klíčů.",
        },
      },
    ],
    service: { label: "Polepy aut", href: "/polepy/polepy-aut" },
    related: [
      { label: "Polepy dodávek a flotil", href: "/polepy/polepy-dodavek" },
      { label: "Kolik stojí polep auta", href: "/pruvodce/kolik-stoji-polep-auta" },
      { label: "Jak dlouho vydrží polep auta", href: "/pruvodce/jak-dlouho-vydrzi-polep-auta" },
    ],
  },
  {
    slug: "co-dat-na-vylohu-provozovny",
    modified: "2026-12-29",
    searchTerms: "výloha výlohy sklo mléčná fólie soukromí",
    breakAfter: 2,
    detail: { src: "/images/realizace-reformlab-polep-optimized.jpg", alt: "Polep s hlavním motivem na výloze a informacemi u dveří" },
    cover: { src: "/images/realizace-linealux-polep-optimized.jpg", alt: "Výrobní plán polepu LineaLux s rozměry jednotlivých tabulí skla" },
    category: "Polepy",
    title: "Co dát na výlohu provozovny",
    metaTitle: "Co dát na výlohu provozovny — a co na ni nepatří | Visibly",
    metaDescription:
      "Co patří na výlohu: název, co děláte, otevírací doba, kontakt. Co výlohu zabíjí: přeplnění a vybledlé plakáty. Praktický průvodce polepem výlohy.",
    excerpt: "Co na sklo patří, co ho zabíjí a jak výlohu rozdělit na trvalé a sezónní vrstvy.",
    body: [
      {
        p: "Výloha má jedinou práci: aby kolemjdoucí za dvě vteřiny pochopil, co uvnitř najde, a dostal důvod vejít. Většina výloh selhává ve dvou extrémech — prázdné sklo bez informací, nebo koláž deseti vybledlých plakátů.",
      },
      { h2: "Základní vrstva: co na skle nesmí chybět" },
      {
        checklist: [
          "Název a logo — čitelné z protějšího chodníku.",
          "Co děláte — jedním souslovím. „Kadeřnictví“, ne „péče o vaši krásu“.",
          "Otevírací doba — nejhledanější informace na dveřích vůbec.",
          "Kontakt — telefon a web pro ty, kdo jdou kolem po zavíračce.",
        ],
      },
      { link: { label: "Zadat rozměry řezaného nápisu na dveře", href: "/polepy/rezana-grafika#cena" } },
      { h2: "Druhá vrstva: nabídka a sezóna" },
      { p: [
        "Pro sezónní nabídku si na skle nechte jedno místo. Na delší kampaň se hodí ",
        { label: "tištěná samolepicí fólie", href: "/tisk/samolepky-a-folie" },
        ". Pokud měníte menu každý týden, stačí do kapsy zasunout ",
        { label: "nový plakát", href: "/tisk/plakaty#formaty" },
        ". Před tiskem změřte vnitřek kapsy i část papíru, kterou překryje rámeček.",
      ] },
      { link: { label: "Vyzkoušet různé fólie na výloze", href: "/polepy/polepy-vyloh" } },
      { h2: "Co výlohu zabíjí" },
      {
        ol: [
          "Vybledlé plakáty — nic neříká „tady to umírá“ hlasitěji.",
          "Přeplnění — když je sdělení pět, kolemjdoucí nepřečte žádné.",
          "Papíry lepené izolepou zevnitř — vizitka, kterou si nezasloužíte.",
          "Zalepené celé sklo — provozovna bez výhledu působí zavřeně a temně.",
        ],
      },
      { h2: "Světlo a soukromí" },
      {
        p: "V ordinaci nebo salonu mléčná fólie rozostří pohled z ulice a propustí denní světlo. Přes perforovanou fólii s potiskem uvidíte ve dne ven. Večer se ale může po rozsvícení ukázat i interiér.",
      },
      {
        tip: {
          title: "Pošlete fotku výlohy",
          text: "Vyfoťte sklo z chodníku a pošlete nám ji. Vrátíme návrh rozvržení — co na sklo, co do kapes a co vynechat — i s cenou realizace.",
        },
      },
    ],
    service: { label: "Polepy výloh", href: "/polepy/polepy-vyloh" },
    related: [
      { label: "Řezané nápisy na sklo", href: "/polepy/rezana-grafika" },
      { label: "Jak označit provozovnu", href: "/pruvodce/jak-oznacit-provozovnu" },
      { label: "Interiérové polepy", href: "/polepy/interierove-polepy" },
    ],
  },
  {
    slug: "jak-oznacit-provozovnu",
    modified: "2026-12-29",
    searchTerms: "označení provozovna cedule navigace výstrč vchod",
    breakAfter: 3,
    detail: { src: "/images/realizace-ribenhouse-vstup-optimized.jpg", alt: "Označení vstupu do apartmánů Riben House nad dveřmi" },
    featured: { position: 4, title: "Označit provozovnu" },
    cover: { src: "/images/realizace-rezani-betonu-hero-optimized.jpg", alt: "Cedule Řezání betonu s červenobílým řezným kotoučem v Opavě" },
    category: "Reklama",
    title: "Jak označit provozovnu, aby byla vidět",
    metaTitle: "Jak označit provozovnu, aby byla vidět | Visibly",
    metaDescription:
      "Jak označit provozovnu: cedule, výloha, navigace ke vchodu a světlo. V jakém pořadí investovat a jaké chyby dělají provozovny nejčastěji.",
    excerpt: "Cedule, výloha, navádění a světlo — v jakém pořadí investovat a proč.",
    body: [
      {
        p: "Nad dveřmi už máte jméno firmy, ale lidé pořád volají z parkoviště. Začněte tam, kde zabloudí poprvé. Někdy pomůže větší nápis na fasádě, jindy jediná šipka u brány.",
      },
      { h2: "1. Co uvidí lidé z ulice?" },
      { p: [
        "Přijďte ke vchodu ze zastávky nebo od parkoviště. Kde se poprvé musíte rozhodnout, kudy dál? Odtud by měl být vidět ",
        { label: "název na fasádě", href: "/reklama/3d-loga#model" },
        ". Pokud k vám lidé chodí podél domu, uvidí dřív ",
        { label: "výstrč kolmo ke zdi", href: "/reklama/venkovni-reklama#vyber" },
        ".",
      ] },
      { link: { label: "Vybrat ceduli pro provozovnu", href: "/reklama/reklamni-cedule" } },
      { h2: "2. Které dveře jsou vaše?" },
      { p: [
        { label: "Do výlohy", href: "/polepy/polepy-vyloh#varianty" },
        " dejte jednu hlavní službu nebo výrobek. Název ze štítu zopakujte na dveřích, zvlášť když je vedle sebe několik vchodů. Tady se lidé zastaví a mají čas přečíst si i ",
        { label: "otevírací dobu", href: "/polepy/rezana-grafika" },
        ".",
      ] },
      { h2: "3. Kudy do dvora nebo do patra?" },
      {
        p: "Zkuste si projít cestu od brány až ke zvonku. U každé odbočky dejte šipku tam, kde ji návštěvník uvidí ještě před zatáčkou. Na schodišti stačí číslo patra, na konci chodby číslo dveří.",
      },
      { p: [
        "Na prosklené příčce lze patro nebo číslo místnosti vyznačit ",
        { label: "polepem skla", href: "/polepy/interierove-polepy" },
        ". V hale s několika firmami pomůže u recepce ",
        { label: "přehledné označení interiéru", href: "/reklama/interierova-reklama#promena" },
        ".",
      ] },
      { link: { label: "Vybrat směrovky do budovy", href: "/reklama/orientacni-systemy" } },
      { h2: "4. Najdou vás i po setmění?" },
      { p: [
        "Podívejte se na vchod za tmy z protějšího chodníku. Výloha může svítit naplno, zatímco nápis nad ní zůstane ve stínu. Podle místa pomůže nasvětlení cedule nebo ",
        { label: "světelný box", href: "/reklama/svetelna-reklama#ukazka" },
        ".",
      ] },
      { h2: "Nejčastější chyby" },
      {
        ul: [
          "Písmo zvolené podle vkusu, ne podle vzdálenosti čtení.",
          "Cedule kolmo k fasádě chybí — z chodníku podél zdi vás nikdo nevidí.",
          "Deset informací na jedné ceduli.",
          "Označení se řeší až po otevření, z rozpočtu „co zbylo“.",
        ],
      },
      {
        tip: {
          title: "Dvě fotky pro první návrh",
          text: "Vyfoťte vchod zblízka a pak z místa, odkud k vám lidé přicházejí. Připište město a přibližnou šířku místa pro ceduli. Podle adresy a rozsahu práce se domluvíme na zaměření.",
        },
      },
    ],
    service: { label: "Reklamní cedule", href: "/reklama/reklamni-cedule" },
    related: [
      { label: "Polepy výloh a dveří", href: "/polepy/polepy-vyloh" },
      { label: "Orientační systémy", href: "/reklama/orientacni-systemy" },
      { label: "Světelná reklama", href: "/reklama/svetelna-reklama" },
      { label: "Co dát na výlohu provozovny", href: "/pruvodce/co-dat-na-vylohu-provozovny" },
      { label: "Světelná reklama nebo cedule", href: "/pruvodce/svetelna-reklama-nebo-cedule" },
    ],
  },
  {
    slug: "jaky-material-na-reklamni-ceduli",
    searchTerms: "dibondu deska plexisklo fasáda PVC",
    breakAfter: 3,
    detail: { src: "/images/cedule/dibond.webp", alt: "Detail sendvičové desky s hliníkovými vrstvami na obou stranách" },
    cover: { src: "/images/realizace-ribenhouse-cedulky-optimized.jpg", alt: "Stříbrná směrovka s čísly apartmánů a šipkami v Riben House" },
    modified: "2026-12-29",
    category: "Reklama",
    title: "Jaký materiál zvolit na reklamní ceduli",
    metaTitle: "Dibond, PVC, nebo plexi? Výběr reklamní cedule | Visibly",
    metaDescription:
      "Jakou desku zvolit na fasádu, ke dveřím nebo na sezónní stánek? Srovnání materiálů, příklad směrovek a podklady pro nacenění montáže.",
    excerpt: "Co bude vidět za čirým plexi, kdy stačí PVC a proč jsme na vnitřní směrovky zvolili dibond.",
    body: [
      {
        p: "Pro dlouhodobé označení fasády obvykle volíme dibond. Na sezónní výdejní místo často stačí lehké pěněné PVC. Pokud má kolem loga prosvítat původní zdivo, zvažte čiré plexisklo.",
      },
      { h2: "Jaký materiál se hodí na vaše místo?" },
      {
        table: {
          head: ["Místo", "Materiál", "Co rozhoduje"],
          rows: [
            [{ label: "Fasáda nebo vjezd do areálu", href: "/reklama/venkovni-reklama#vyber" }, "Dibond", "Deska s hliníkovými vrstvami drží tvar i na větší ploše."],
            [{ label: "Stánek nebo regál v prodejně", href: "/tisk/pos-materialy#ukazka" }, "Pěněné PVC", "Lehkou ceduli snadno vyměníte s novou nabídkou."],
            [{ label: "Recepce nebo dveře", href: "/reklama/interierova-reklama#promena" }, "Plexisklo", "Čiré odhalí stěnu za nápisem, mléčné potlačí rušivou kresbu podkladu."],
            [{ label: "Plot s dočasnou nabídkou", href: "/tisk/bannery-a-plachty#uchyceni" }, "Banner", "Pružnou plachtu lze po akci srolovat a uložit."],
          ],
        },
      },
      { link: { label: "Vybrat provedení reklamní cedule", href: "/reklama/reklamni-cedule" } },
      { h2: "Kdy dává dibond smysl i uvnitř?" },
      { p: [
        "V pražském Riben House jsme chtěli ",
        { label: "na každé směrovce", href: "/reklama/orientacni-systemy#trasa" },
        " zachovat stříbrný povrch kolem čísla a šipky. Cedulky jsme vyfrézovali z dibondu se zaoblenými rohy a značení vytiskli ",
        { label: "UV tiskem přímo na desku", href: "/technologie/uv-tisk-na-desky" },
        ".",
      ] },
      { link: { label: "Směrovky pro apartmány Riben House", href: "/realizace/ribenhouse" } },
      { link: { label: "Porovnat přímý UV tisk a polep na stejné desce", href: "/pruvodce/uv-tisk-na-desku-nebo-polep" } },
      { h2: "Jak porovnat cenu dvou cedulí?" },
      {
        p: "U obou variant zadejte stejný rozměr a grafiku. Ověřte si, zda cena zahrnuje i řezání do tvaru, otvory, úchyty, dopravu a montáž. U cedule nad vchodem může cenu změnit i přístup k fasádě.",
      },
      {
        tip: {
          title: "Dvě fotky pro první návrh",
          text: "Z dálky vyfoťte vchod ze směru, kterým přichází zákazník. Zblízka zaberte povrch stěny a případné staré úchyty. Připište město, rozměr cedule a výšku její spodní hrany nad zemí.",
        },
      },
    ],
    service: { label: "Reklamní cedule", href: "/reklama/reklamni-cedule" },
    related: [
      { label: "Směrovky a orientační systémy", href: "/reklama/orientacni-systemy" },
      { label: "Reklamní bannery na plot", href: "/tisk/bannery-a-plachty" },
      { label: "Cedule a banner pro Řezání betonu v Opavě", href: "/realizace/rezani-betonu" },
      { label: "Kdy zvolit světelnou reklamu", href: "/pruvodce/svetelna-reklama-nebo-cedule" },
      { label: "Jak vybrat reklamní banner", href: "/pruvodce/jak-vybrat-reklamni-banner" },
    ],
  },
  {
    slug: "svetelna-reklama-nebo-cedule",
    modified: "2026-12-29",
    searchTerms: "osvětlení světlo LED box reflektor",
    breakAfter: 2,
    detail: { src: "/images/realizace-rezani-betonu-hero-optimized.jpg", alt: "Nesvětelná reklamní cedule s kontrastním nápisem pro Řezání betonu" },
    cover: { src: "/images/svetlo/pismeno.webp", alt: "Detail svítícího písmene V na tmavé stěně" },
    category: "Reklama",
    title: "Světelná reklama, nebo nesvětelná cedule",
    metaTitle: "Světelná reklama, nebo cedule? Jak se rozhodnout | Visibly",
    metaDescription:
      "Kdy se vyplatí světelná reklama a kdy stačí cedule s nasvícením? Srovnání podle otevírací doby, okolí, rozpočtu a povolení.",
    excerpt: "Kdy se světlo vyplatí, kdy stačí nasvícená cedule a jak rozhodnout podle provozu.",
    body: [
      {
        p: "Světelná reklama stojí násobek obyčejné cedule. Někdy je to nejlepší investice do viditelnosti, jindy vyhozené peníze. Rozhodnutí naštěstí není otázka vkusu, ale tří otázek o vašem provozu.",
      },
      { h2: "Otázka 1: Kdy máte otevřeno?" },
      {
        p: "Provozovny se zavíračkou v pět mají v zimě polovinu otevírací doby po setmění. Restaurace, bary, večerky, fitka a služby s večerní klientelou — pro ně světlo pracuje každý den. Kancelář otevřená 8–16 ho využije minimálně.",
      },
      { h2: "Otázka 2: Jak svítí vaše okolí?" },
      {
        p: "Na tmavé ulici zazáří i menší světelný prvek. Na třídě plné svítících výloh naopak nesvítící cedule zmizí — světlo tu není luxus, ale vstupenka do hry. Projděte si ulici večer a spočítejte, kolik konkurentů svítí.",
      },
      { link: { label: "Porovnat světelný nápis ve dne a večer", href: "/reklama/svetelna-reklama#ukazka" } },
      { h2: "Otázka 3: Jaký je rozpočet — včetně provozu?" },
      {
        ul: [
          "Nesvětelná cedule (dibond): nejnižší pořizovací cena, nulový provoz.",
          "Nasvícená cedule reflektorem: střední cesta — světlo za zlomek ceny světelného prvku.",
          "Světelný box: klasika s dobrým poměrem cena/výkon.",
          "Prosvětlená 3D písmena: nejvyšší liga vzhledu i ceny.",
        ],
      },
      {
        p: "Provozní náklady LED jsou dnes zanedbatelné (koruny denně). Skutečný rozdíl je v pořízení a případném povolování — světelná reklama častěji zajímá úřady, zvlášť v památkových zónách.",
      },
      { link: { label: "Vybrat nesvětelnou ceduli", href: "/reklama/reklamni-cedule" } },
      { link: { label: "Otočit 3D nápis a vyzkoušet podsvícení", href: "/reklama/3d-loga#model" } },
      { h2: "Zlatá střední cesta, na kterou se zapomíná" },
      {
        p: "Kvalitní nesvětelná cedule + dobře mířený reflektor. Za výrazně méně peněz získáte 80 % efektu — a kdykoli později můžete upgradovat na prosvětlená písmena, aniž byste měnili koncept označení.",
      },
      {
        tip: {
          title: "Ukážeme vám obě varianty",
          text: "Připravíme vizualizaci vaší fasády se světelnou i nesvětelnou variantou — večer i ve dne — a k tomu ceny. Rozhodnete se s obrázky na stole.",
        },
      },
    ],
    service: { label: "Světelná reklama", href: "/reklama/svetelna-reklama" },
    related: [
      { label: "Nesvětelné reklamní cedule", href: "/reklama/reklamni-cedule" },
      { label: "3D loga a prostorová písmena", href: "/reklama/3d-loga" },
      { label: "Jak označit provozovnu", href: "/pruvodce/jak-oznacit-provozovnu" },
      { label: "Jaký materiál na reklamní ceduli", href: "/pruvodce/jaky-material-na-reklamni-ceduli" },
    ],
  },
  {
    slug: "jak-vybrat-potisk-textilu-pro-firmu",
    searchTerms: "trička tričko mikiny oblečení logo termolis MALFINI",
    breakAfter: 3,
    detail: { src: "/images/realizace-ps-green-textil-tiskoviny-optimized.jpg", alt: "Světlá a tmavá varianta potisku triček PS GREEN" },
    featured: { position: 2, title: "Vybrat potisk pro tým" },
    cover: { src: "/images/realizace-bbqart-textil-optimized.jpg", alt: "Stříbrný motiv burgeru na černém tričku pro BBQ Art" },
    modified: "2026-12-29",
    category: "Textil",
    title: "Jak vybrat potisk textilu pro firmu",
    metaTitle: "Potisk firemních triček a mikin | Jak vybrat motiv | Visibly",
    metaDescription:
      "Jak vybrat potisk na světlá a tmavá trička, kam dát logo a jak porovnat cenu za kus. Příklad objednávky pro tým a dvě realizace z Opavy.",
    excerpt: "Jedno logo na dvě barvy triček. Jak vybrat motiv, rozepsat velikosti a porovnat cenu za kus.",
    body: [
      {
        p: "Nejdřív si ujasněte, odkud má být značka vidět. U obsluhy za pultem se nabízí menší logo na prsou. U montérů, kteří pracují zády k zákazníkovi, může lépe fungovat velký nápis na zádech.",
      },
      { h2: "Jaký potisk vybrat podle motivu?" },
      {
        ul: [
          "Jednobarevný symbol s čistým obrysem lze vyříznout z nažehlovací fólie. Pro opavské BBQ Art jsme tak na černá trička přenesli stříbrný burger.",
          "U fotky nebo barevného přechodu pošlete původní soubor a rozměr potisku. Podle detailů motivu a složení látky vybereme vhodnou tiskovou techniku.",
          "U jmen na zádech připojte ke každému jménu velikost trička. Na nejmenším střihu ověřte, jestli se vejde i nejdelší jméno.",
        ],
      },
      { link: { label: "Stříbrný potisk pro BBQ Art", href: "/realizace/bbq-art" } },
      { h2: "Potřebujete pro dvě barvy triček dvě loga?" },
      {
        p: "U opavské firmy PS GREEN jsme na tmavě zelená trička dali světlý nápis a na bílá tmavý. Červený strom zůstal stejný. Obě verze jsme na oblečení přenesli v termolisu.",
      },
      { link: { label: "Obě varianty potisku pro PS GREEN", href: "/realizace/ps-green" } },
      { p: [
        "Chybí vám světlá verze loga? U ",
        { label: "přípravy loga pro tisk", href: "/navrh-loga-a-vizualni-identity#varianty" },
        " pošlete obě barvy triček a původní soubor. Při převodu do jedné barvy zkontrolujte, jestli se neslily drobné detaily.",
      ] },
      { h2: "Jak zadat a porovnat cenu za 12 triček?" },
      { p: [
        "V ",
        { label: "katalogu MALFINI", href: "/reklama/reklamni-textil/katalog-malfini#katalog" },
        " vidíte cenu textilu bez potisku a DPH. Pro nabídku doplňte ke kódu modelu počty kusů, šířku motivu a každé místo potisku. Takto může vypadat rozpis pro jeden tým.",
      ] },
      {
        table: {
          head: ["Barva", "Velikosti", "Potisk"],
          rows: [
            ["Černá · 8 ks", "2× S, 4× M, 2× L", "Světlé logo vlevo na prsou, šířka 8 cm"],
            ["Bílá · 4 ks", "2× M, 2× L", "Tmavé logo vlevo na prsou, šířka 8 cm"],
          ],
        },
      },
      {
        p: "Chcete znát příplatek za záda? U stejných 12 kusů si nechte nacenit i variantu s druhým potiskem. Rozdíl obou celkových cen vydělte dvanácti. Před porovnáním zkontrolujte, že obě nabídky zahrnují přípravu motivu a stejný způsob dodání.",
      },
    ],
    service: { label: "Potisk firemního textilu", href: "/reklama/reklamni-textil" },
    related: [
      { label: "Katalog textilu MALFINI", href: "/reklama/reklamni-textil/katalog-malfini" },
      { label: "Jaký formát loga poslat do tiskárny", href: "/pruvodce/jaky-format-loga-poslat-do-tiskarny" },
    ],
  },
];
