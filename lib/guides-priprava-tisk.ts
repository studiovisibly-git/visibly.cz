import type { Guide } from "./types";

/** Články průvodce: příprava dat, tisk a důvěra. Slugy zachovány z původního webu. */
export const guidesPripravaTisk: Guide[] = [
  {
    slug: "jak-pripravit-data-pro-tisk",
    searchTerms: "spadávka ořez vizitky letáky plakáty PDF DPI PPI",
    breakAfter: 2,
    modified: "2026-12-29",
    cover: { src: "/images/letaky/hero.webp", alt: "Růžové a žluté letáky s ilustracemi rajčat a ředkviček pro trhy v Opavě a Ostravě" },
    category: "Příprava dat",
    title: "Jak připravit data pro tisk",
    metaTitle: "Jak připravit PDF pro tisk | Spadávka a rozlišení | Visibly",
    metaDescription:
      "Rozměry vizitky se spadávkou, bezpečný odstup textu u skládaného letáku a rozlišení fotek na plakát. Zkontrolujte PDF před odesláním do tisku.",
    excerpt: "Kolik přidat na ořez, kam umístit QR kód a jak uložit oboustranný leták do PDF.",
    body: [
      {
        p: "V grafickém programu nastavte stránku na rozměr po ořezu a před složením. Pozadí protáhněte přes čáru řezu a při exportu do PDF zahrňte i tento přesah. Říká se mu spadávka. Díky ní po ořezu nezůstane u kraje bílý proužek.",
      },
      { h2: "Jakou spadávku potřebuje vizitka a leták?" },
      {
        table: {
          head: ["Hotový formát", "Pozadí se spadávkou 3 mm ze všech stran", "Kam dát text"],
          rows: [
            [{ label: "Vizitka 90 × 50 mm", href: "/tisk/tiskoviny#vizitky" }, "96 × 56 mm", "Alespoň 3 mm od řezu"],
            ["Leták A5, 148 × 210 mm", "154 × 216 mm", "Alespoň 5 mm od řezu i přehybu"],
          ],
        },
      },
      { link: { label: "Pracujete v Canvě? Projděte export oboustranného letáku", href: "/pruvodce/jak-pripravit-pdf-pro-tisk-z-canvy" } },
      { study: "bleed" },
      {
        p: "U oboustranného letáku uložte líc na první stránku PDF a rub na druhou. Skládaný leták připravte rozložený. U skladu do C se jedna část schová dovnitř a potřebuje být užší. Před sazbou si proto vyžádejte šablonu.",
      },
      { link: { label: "Vyzkoušet skládání letáku do C a do Z", href: "/tisk/letaky#skladani" } },
      { link: { label: "Otestovat QR kód před složením a po něm", href: "/pruvodce/velikost-qr-kodu-pro-tisk" } },
      { h2: "Stačí rozlišení fotky i po zvětšení?" },
      { p: [
        "U vizitek a letáků míříme na 300 obrazových bodů na palec (PPI), u ",
        { label: "plakátů A2 až A0", href: "/tisk/plakaty#formaty" },
        " čtených zblízka na 150–200 PPI. Počítejte s velikostí fotky na hotovém výtisku. Když stejný snímek roztáhnete z 10 cm na 20 cm, jeho rozlišení klesne na polovinu.",
      ] },
      {
        p: "U banneru napište výsledný rozměr, měřítko dat a způsob zavěšení. Prostor na lem nebo tunel závisí na uchycení. Přesah z vizitky tu nepomůže.",
      },
      { link: { label: "Spočítat rozlišení fotky po ořezu na A3 až A0", href: "/pruvodce/rozmery-plakatu-a-rozliseni-pro-tisk" } },
      { link: { label: "Jak vybrat banner a uchycení", href: "/pruvodce/jak-vybrat-reklamni-banner" } },
      { link: { label: "Požadavky na tisk bannerů a plachet", href: "/tisk/bannery-a-plachty" } },
      { h3: "A když grafika zajíždí do stojanu?" },
      { p: [
        "U ",
        { label: "roll-upu", href: "/tisk/roll-upy#vyber" },
        " vycházejte ze šablony konkrétní sestavy. Spodní část pásu se schová v kazetě, proto do ní protáhněte pozadí a text posuňte výš.",
      ] },
      { link: { label: "Podívat se na tiskový soubor a sestavený roll-up", href: "/pruvodce/jak-pripravit-grafiku-na-roll-up" } },
      { h3: "Kdy si vyžádat šablonu předem?" },
      { p: [
        "U ",
        { label: "samolepky do tvaru", href: "/tisk/samolepky-a-folie#serie" },
        " zakreslete dráhu řezu zvlášť. Pro ",
        { label: "stojánek na pult", href: "/tisk/pos-materialy#ukazka" },
        " si vyžádejte rozkres výseku a ohybů. Nápis, který vypadá dobře na rozloženém archu, se může po složení schovat pod chlopeň.",
      ] },
      { p: [
        "U ",
        { label: "fototapety", href: "/tisk/tapety#navrh" },
        " pošlete rozměr celé stěny a polohu dveří nebo oken. Než motiv rozdělíte na pásy, domluvte si s tiskárnou umístění spojů. Pro ",
        { label: "billboardy a citylighty", href: "/tisk/billboardy-a-citylighty#zadani" },
        " vycházejte ze šablony konkrétní plochy.",
      ] },
      { h2: "Poslední kontrola před odesláním" },
      {
        checklist: [
          "Otevřete vyexportované PDF. Zkontrolujte rozměr, pořadí stránek a vložená písma včetně diakritiky.",
          "Překontrolujte telefon, adresu a datum. QR kód zkuste načíst z výtisku ve skutečné velikosti, ideálně už po složení.",
          "Záleží na přesném odstínu loga? Přiložte barevnou specifikaci z manuálu značky. Na monitoru se může barva jevit jinak než na papíře.",
        ],
      },
    ],
    service: { label: "Tisk vizitek a tiskovin", href: "/tisk/tiskoviny" },
    related: [
      { label: "Tisk letáků", href: "/tisk/letaky" },
      { label: "Tisk plakátů", href: "/tisk/plakaty" },
      { label: "Velkoformátový tisk", href: "/tisk/velkoformatovy-tisk" },
      { label: "Jaký formát loga poslat do tiskárny", href: "/pruvodce/jaky-format-loga-poslat-do-tiskarny" },
      { label: "Jak spočítat rozlišení fotografie", href: "/pruvodce/jak-kvalitni-fotku-na-fotoobraz" },
      { label: "Matná nebo lesklá laminace", href: "/pruvodce/matna-nebo-leskla-laminace" },
    ],
  },
  {
    slug: "jaky-format-loga-poslat-do-tiskarny",
    searchTerms: "křivky vektor rastr bitmapa JPG AI EPS ploter",
    breakAfter: 3,
    detail: { src: "/images/realizace-reformlab-poukazy-optimized.jpg", alt: "Stejná značka na poukazu a vizitce studia ReformLab" },
    cover: { src: "/images/realizace-reformlab-polep-optimized.jpg", alt: "Řezané nápisy a jemné linky na skle výlohy a dveří ReformLab" },
    modified: "2026-12-29",
    category: "Příprava dat",
    title: "Jaký formát loga poslat do tiskárny",
    metaTitle: "Jaký formát loga poslat do tiskárny? PDF, SVG, PNG | Visibly",
    metaDescription:
      "Kdy stačí PNG, jak poznat logo v křivkách a proč uložení JPG do PDF nepomůže. Příklady pro tisk, polep výlohy a firemní trička.",
    excerpt: "Kdy stačí obrázek a kdy potřebujete logo v křivkách? Rozhoduje, jak se bude vyrábět.",
    body: [
      {
        p: "Máte od grafika vektorové PDF, SVG, AI nebo EPS? Pošlete ho spolu s rozměrem loga a napište, kam přijde. Pokud máte jen PNG nebo JPG, pošlete původní soubor. Na drobný tisk může stačit.",
      },
      { h2: "Co bude tiskárna s logem dělat?" },
      {
        table: {
          head: ["Použití", "Co poslat", "Proč"],
          rows: [
            [{ label: "Logo na letáku", href: "/tisk/letaky" }, "PDF nebo ostrý obrázek v potřebné velikosti", "Při zvětšení obrázku mohou být vidět jednotlivé body."],
            [{ label: "Nápis z řezané fólie na skle", href: "/polepy/rezana-grafika" }, "Vektorové obrysy písmen", "Nůž plotru potřebuje přesnou dráhu řezu."],
            [{ label: "Barevná samolepka do tvaru", href: "/tisk/samolepky-a-folie#serie" }, "Motiv a zvlášť vyznačený obrys", "Fotku vytiskneme, po obrysu ji vyřízneme."],
            [{ label: "Potisk světlých a tmavých triček", href: "/reklama/reklamni-textil" }, "Obě barevné verze loga a barvy látek", "Černý nápis na tmavé látce snadno zanikne."],
          ],
        },
      },
      { link: { label: "Vyzkoušet řezací konturu kolem loga", href: "/pruvodce/jak-pripravit-samolepku-na-vyrez" } },
      { p: [
        "U ",
        { label: "potisku vlastních předmětů", href: "/tisk/potisk-predmetu#varianty" },
        " přiložte fotku a rozměry místa pro logo. Pokud teprve vybíráte ",
        { label: "reklamní předměty", href: "/reklama/reklamni-predmety#vyber" },
        ", porovnejte, jestli se na ně vejde i drobný text pod značkou.",
      ] },
      { p: [
        "Pro ",
        { label: "3D logo na stěnu", href: "/reklama/3d-loga#model" },
        " pošlete i celkovou šířku nápisu. Podle ní zkontrolujeme, jak široké po zvětšení vyjdou nejtenčí části písmen.",
      ] },
      { h2: "Jak poznám, že mám logo v křivkách?" },
      {
        p: "I PDF může uvnitř obsahovat obyčejný obrázek. Zvětšete si v něm šikmý okraj písmene. Viditelné čtverečky prozradí obrázek. Hladká hrana sama o sobě křivky nepotvrdí. Ve vektorovém editoru zkuste vybrat samotný obrys písmene a zobrazit jeho body.",
      },
      { study: "vector" },
      { p: [
        "Uložením JPG do PDF dráhy pro řezání nevzniknou. Zkuste najít původní soubory v balíčku s logem od grafika. Pokud se nedochovaly, podle obrázku a velikosti nápisu posoudíme, zda potřebujete ",
        { label: "překreslit logo do křivek", href: "/navrh-loga-a-vizualni-identity#varianty" },
        ".",
      ] },
      { link: { label: "Jak vyrábíme nápisy z řezané fólie", href: "/polepy/rezana-grafika" } },
      { h2: "Stejné logo na výlohu i na dveře" },
      { p: [
        "V brněnském ReformLabu jsme ",
        { label: "na výlohu", href: "/polepy/polepy-vyloh#varianty" },
        " dali velký motiv. Na dveřích jsme z fólie vyřezali i jemné linky. Když posíláte jeden podklad pro dvě skla, uveďte šířku obou nápisů. U menší verze je potřeba ověřit, zda půjdou oddělit i nejtenčí tahy.",
      ] },
      { link: { label: "Výloha a dveře studia ReformLab", href: "/realizace/reformlab" } },
    ],
    service: { label: "Řezaná grafika", href: "/polepy/rezana-grafika" },
    related: [
      { label: "Polepy výloh a dveří", href: "/polepy/polepy-vyloh" },
      { label: "Potisk firemního textilu", href: "/reklama/reklamni-textil" },
      { label: "Jak připravit data pro tisk", href: "/pruvodce/jak-pripravit-data-pro-tisk" },
      { label: "Jak vybrat potisk textilu", href: "/pruvodce/jak-vybrat-potisk-textilu-pro-firmu" },
      { label: "Návrh loga a vizuální identity", href: "/navrh-loga-a-vizualni-identity" },
    ],
  },
  {
    slug: "jak-vybrat-reklamni-banner",
    searchTerms: "mesh bannerovina plachty oko uchycení",
    breakAfter: 2,
    detail: { src: "/images/technologie/vzorek-oko.webp", alt: "Zpevněný lem plachty s kovovým okem" },
    featured: { position: 1, title: "Vybrat materiál na banner" },
    cover: { src: "/images/technologie/vzorky-povrch.webp", alt: "Stejný žlutočerný motiv na plné bannerovině a na síťovině" },
    modified: "2026-12-29",
    category: "Tisk",
    title: "Jak vybrat reklamní banner",
    metaTitle: "Jak vybrat reklamní banner na plot, fasádu a lešení | Visibly",
    metaDescription:
      "Plná plachta, nebo síťovina? Kdy zvolit oka, kdy tunel a proč dvě menší plachty potřebují víc lemu než jeden velký banner o stejné ploše.",
    excerpt: "Plachta na plot, síťovina na lešení a výpočet lemu na příkladu banneru 4 × 2 m.",
    body: [
      {
        p: "Na plot u prodejny, kde mají vyniknout barvy a fotky, se hodí plná plachta. Na velkou fasádu nebo lešení zvažte síťovinu. Jejími otvory prochází část vzduchu i světla, takže přes motiv může prosvítat pozadí.",
      },
      { h2: "Oka, nebo tunel na tyč?" },
      {
        ul: [
          "Na plot nebo do rámu se hodí zpevněný lem s kovovými oky. Pokud už máte úchyty, změřte jejich rozteč.",
          "Pro zavěšení na tyč připravíme tunel. Napište průměr tyče a zda bude nahoře, dole, nebo na obou stranách.",
          "U stávající konstrukce vyfoťte celek i detail uchycení. Připište, jestli je místo vystavené větru.",
        ],
      },
      { link: { label: "Vyzkoušet velikost písma na banneru z 5 až 20 metrů", href: "/pruvodce/velikost-pisma-na-banner" } },
      { h2: "Proč dvě menší plachty potřebují víc lemu?" },
      {
        p: "Při nacenění počítáme vedle potištěné plochy také délku lemu a počet ok. Při lemování po celém obvodu vychází tento rozdíl.",
      },
      {
        table: {
          head: ["Rozměr a počet", "Plocha tisku", "Délka lemu"],
          rows: [
            ["1 banner 4 × 2 m", "8 m²", "12 m"],
            ["2 bannery po 2 × 2 m", "8 m²", "16 m"],
          ],
        },
      },
      { study: "hem" },
      {
        p: "Na jednom banneru 4 × 2 m vedou dva metry napříč rolí. V Opavě tiskneme do šířky 3,2 m, takže čtyřmetrový motiv můžeme vytisknout vcelku. U rozměrů blízko limitu je potřeba připočítat rezervu na dokončení okrajů.",
      },
      { link: { label: "Ověřit, jestli půjde plachtu vytisknout bez spoje", href: "/tisk/velkoformatovy-tisk#rozmer" } },
      { link: { label: "Spočítat plochu a délku lemu pro vlastní rozměr", href: "/tisk/bannery-a-plachty" } },
      { h2: "Co když je fasáda úzká?" },
      {
        p: "Na nároží pražského hotelu Andante jsme vedli název shora dolů mezi okny. Pro jedenáctimetrový banner jsme nejdřív navrhli držák podle místa na fasádě. Teprve podle něj jsme určili rozměr plachty.",
      },
      { link: { label: "Držák a montáž banneru na hotelu Andante", href: "/realizace/hotel-andante" } },
    ],
    service: { label: "Bannery a plachty", href: "/tisk/bannery-a-plachty" },
    related: [
      { label: "Velkoformátový tisk", href: "/tisk/velkoformatovy-tisk" },
      { label: "Venkovní reklama na fasádu", href: "/reklama/venkovni-reklama" },
      { label: "Kdy místo plachty zvolit ceduli", href: "/pruvodce/jaky-material-na-reklamni-ceduli" },
      { label: "Jak připravit data pro tisk", href: "/pruvodce/jak-pripravit-data-pro-tisk" },
      { label: "Rolový UV tisk do 3,2 m", href: "/technologie/rolovy-uv-tisk" },
    ],
  },
  {
    slug: "matna-nebo-leskla-laminace",
    searchTerms: "matná lesklá fólie etikety ochrana povrch",
    breakAfter: 2,
    detail: { src: "/images/realizace-bbqart-poukazka-optimized.jpg", alt: "Odlesk na hladkém povrchu stříbrného poukazu BBQ Art" },
    cover: { src: "/images/realizace-bbqart-samolepky-optimized.jpg", alt: "Kruhové etikety BBQ Art s barevnými motivy na černém podkladu" },
    modified: "2026-12-29",
    category: "Tisk",
    title: "Matná nebo lesklá laminace",
    metaTitle: "Matná, lesklá, nebo žádná laminace? | Visibly",
    metaDescription:
      "Jak zvolit povrch samolepky, polepu auta nebo tištěného poukazu podle odlesků, otěru a toho, jestli na tisk budete psát.",
    excerpt: "Mat tlumí odlesky, lesk zvýrazní barvy. Kdy se vyplatí ochranná fólie a kdy ji vynechat?",
    body: [
      {
        p: "Pod lampou nebo proti oknu se drobný text obvykle lépe čte na matném povrchu. Na lesku víc vynikne kontrast fotografie. Než vyberete povrch, zvažte, jak často bude někdo na tisk sahat a čím ho bude čistit.",
      },
      { h2: "Kdy přidat ochrannou fólii?" },
      { study: "laminate" },
      {
        table: {
          head: ["Co tisknete", "Co doporučujeme zvážit"],
          rows: [
            ["Etiketa na jednorázovou krabičku", "Na krátké použití v suchu často stačí samotný tisk."],
            ["Etiketa na opakovaně používanou lahev", "Laminace pomáhá proti oděru. Uveďte i způsob mytí, ať můžeme vybrat fólii a lepidlo."],
            ["Fotografie na boku auta", "Tištěný motiv chrání laminace. Na lesklém laku porovnejte lesk s matem přímo u vozu."],
            [{ label: "Jednobarevný nápis na skle", href: "/polepy/rezana-grafika" }, "Písmena lze vyříznout z barevné fólie. Samotné písmo pak tvoří fólie bez tisku."],
          ],
        },
      },
      { link: { label: "Změřit etiketu na lahev a vyzkoušet ji na papíře", href: "/pruvodce/jak-zmerit-etiketu-na-lahev-nebo-sklenici" } },
      { link: { label: "Tištěná samolepka a nápis z řezané fólie", href: "/tisk/samolepky-a-folie" } },
      { link: { label: "Porovnat druhy polepů aut", href: "/polepy/polepy-aut" } },
      { h2: "Půjde na matný povrch psát?" },
      { p: [
        "Matná fólie může na pohled připomínat papír, ale inkoust se na ní může rozmazat. U ",
        { label: "poukazu", href: "/tisk/tiskoviny#poukazy" },
        ", kam obsluha dopisuje datum a částku, nechte rub určený k vyplnění bez laminace. Vyzkoušejte na vzorku stejnou propisku nebo razítko, jaké používáte na provozovně.",
      ] },
      {
        tip: {
          title: "Jak porovnat dva vzorky",
          text: "Přiložte je na místo, odkud bude zákazník číst cenu nebo složení. Podívejte se zepředu i z boku. U etikety vzorek navíc ohněte kolem lahve. Odlesk se s tvarem obalu posune.",
        },
      },
    ],
    service: { label: "Samolepky a fólie", href: "/tisk/samolepky-a-folie" },
    related: [
      { label: "Polepy aut", href: "/polepy/polepy-aut" },
      { label: "Tisk vizitek a poukazů", href: "/tisk/tiskoviny" },
      { label: "Jak dlouho vydrží polep auta", href: "/pruvodce/jak-dlouho-vydrzi-polep-auta" },
      { label: "Poukazy a vizitky pro ReformLab", href: "/realizace/reformlab" },
    ],
  },
  {
    slug: "jak-kvalitni-fotku-na-fotoobraz",
    searchTerms: "fotka fotografie plátno pixely DPI PPI",
    breakAfter: 3,
    detail: { src: "/images/visibly-service-fotoobrazy-optimized.jpg", alt: "Barevný portrét a černobílá fotografie vytištěné na plátno" },
    cover: { src: "/images/realizace-andante-fotoobrazy-optimized.jpg", alt: "Dva fotoobrazy nad čelem postele v pokoji hotelu Andante" },
    modified: "2026-12-29",
    category: "Tisk",
    title: "Jak kvalitní fotku potřebuji na fotoobraz",
    metaTitle: "Stačí fotka z mobilu na fotoobraz? Rozměry a ořez | Visibly",
    metaDescription:
      "Jak velký obraz vytisknout z fotky 4 000 × 3 000 px? Porovnejte tři velikosti, spočítejte rozlišení a zjistěte, co zmizí při ořezu na čtverec.",
    excerpt: "Jedna fotka z mobilu, tři rozměry obrazu. Jak si před tiskem zkontrolovat ostrost a ořez.",
    body: [
      {
        p: "Ostrá fotka z mobilu může na obraz stačit. V galerii otevřete podrobnosti snímku a najděte jeho šířku a výšku v pixelech. Pak zkontrolujte, jestli má fotka stejný poměr stran jako místo na stěně.",
      },
      { h2: "Jak velký obraz udělám z 12 megapixelů?" },
      {
        p: "Vezměme fotku širokou 4 000 a vysokou 3 000 pixelů. Všechny tři rozměry v tabulce zachovají celý záběr. S velikostí obrazu se mění počet obrazových bodů na palec tisku (PPI).",
      },
      {
        table: {
          head: ["Velikost obrazu", "Rozlišení po zaokrouhlení"],
          rows: [
            ["40 × 30 cm", "254 PPI"],
            ["80 × 60 cm", "127 PPI"],
            ["120 × 90 cm", "85 PPI"],
          ],
        },
      },
      {
        p: "Pro vlastní snímek vydělte šířku fotky po ořezu v pixelech šířkou obrazu v centimetrech a vynásobte 2,54. U obrazu nad pohovkou se na jemné detaily díváte z větší dálky než u portrétu vedle pracovního stolu.",
      },
      { link: { label: "Vychází vám spíš plakát? Zkuste přepočet na A3 až A0", href: "/pruvodce/rozmery-plakatu-a-rozliseni-pro-tisk" } },
      { link: { label: "Vybrat rozměr fotoobrazu", href: "/tisk/tisk-fotoobrazu" } },
      { h2: "Co se ztratí na čtverci?" },
      {
        p: "Při ořezu stejné fotky na čtverec zbude 3 000 × 3 000 pixelů. Když výřez umístíte na střed, zleva i zprava zmizí po 500 pixelech. Pokud na kraji skupinové fotky někdo stojí, lépe poslouží obdélník.",
      },
      { study: "crop" },
      { p: [
        "Pokud chcete fotkou pokrýt celou stěnu, zkuste ",
        { label: "náhled fototapety", href: "/tisk/tapety#navrh" },
        ". Zkontrolujte i výřez kolem okna nebo dveří. U fotky do rámu se řiďte tím, kolik obrazu zůstane vidět po vložení pasparty.",
      ] },
      { h2: "Co zkontrolovat před odesláním?" },
      {
        checklist: [
          "Zvětšete původní snímek na 100 % a podívejte se na hlavní detail, třeba oči u portrétu. Vysoký počet pixelů nezachrání rozmazanou tvář.",
          "Přes odkaz na úložiště pošlete originál z fotoaparátu nebo telefonu. Kopie uložená z chatu může být zmenšená.",
          "Připište rozměr obrazu, vzdálenost, ze které se na něj budete dívat, a co musí zůstat v záběru. Podle toho ověříme vhodný formát.",
        ],
      },
      { link: { label: "Fotoobrazy do pokojů hotelu Andante", href: "/realizace/hotel-andante" } },
    ],
    service: { label: "Tisk fotoobrazů", href: "/tisk/tisk-fotoobrazu" },
    related: [
      { label: "Fototapety na míru", href: "/tisk/tapety" },
      { label: "Tisk plakátů", href: "/tisk/plakaty" },
      { label: "Jak připravit data pro tisk", href: "/pruvodce/jak-pripravit-data-pro-tisk" },
      { label: "Jak tiskneme fotografie na Epsonu", href: "/technologie/solventni-tisk" },
    ],
  },
  {
    slug: "jak-poznat-dobrou-tiskarnu-reklamni-vyrobu",
    modified: "2026-12-29",
    searchTerms: "tiskárna výběr dodavatele reference ukázky",
    breakAfter: 3,
    detail: { src: "/images/realizace-ribenhouse-3d-logo-optimized.jpg", alt: "Hotový monogram a prostorový nápis Riben House" },
    cover: { src: "/images/realizace-ribenhouse-montaz-optimized.jpg", alt: "Montáž písmen v hale RIBEN HOUSE podle vodováhy" },
    category: "Důvěra",
    title: "Jak poznat dobrou tiskárnu a reklamní výrobu",
    metaTitle: "Jak poznat dobrou tiskárnu a reklamní výrobu | Visibly",
    metaDescription:
      "Na co se ptát před zadáním zakázky tiskárně či reklamní výrobě: vlastní stroje, kontrola dat, reference a komunikace. Checklist před objednávkou.",
    excerpt: "Co si ověřit, než někomu svěříte zakázku — vlastní výroba, kontrola dat, reference.",
    body: [
      {
        p: "Tiskáren a „reklamek“ je všude plno a z webů se tváří stejně. Rozdíly poznáte až na zakázce — nebo dřív, když víte, na co se ptát. Tenhle checklist píšeme z druhé strany pultu.",
      },
      { h2: "1. Vyrábí sami, nebo přeprodávají?" },
      {
        p: "Nic proti zprostředkovatelům — ale každé předání zakázky přidává čas, cenu a riziko tiché pošty. Zeptejte se, co dělají na vlastních strojích. Kdo vyrábí sám, umí říct přesně, co je reálné a do kdy.",
      },
      { link: { label: "Prohlédnout si, co tiskneme v Opavě", href: "/tisk" } },
      { h2: "2. Kontrolují data před výrobou?" },
      {
        p: "Dobrá výroba se na data podívá dřív, než spustí stroj — a ozve se, když je rozlišení nízké nebo barevnost riskantní. Špatná vytiskne cokoli a pak krčí rameny, že „taková byla data“.",
      },
      { h2: "3. Ptají se na použití?" },
      { p: [
        "Když poptáte „",
        { label: "banner 3 × 1 m", href: "/tisk/bannery-a-plachty#cena" },
        "“ a nikdo se nezeptá, kde bude viset, zbystřete. Materiál, konfekce i grafika se odvíjejí od místa — kdo se neptá, střílí naslepo.",
      ] },
      { link: { label: "Možnosti velkoformátového tisku", href: "/tisk/velkoformatovy-tisk" } },
      { h2: "4. Ukazují skutečné realizace?" },
      {
        p: "Fotky z vlastní dílny a konkrétní zakázky s příběhem znamenají víc než banka obrázků. Ptejte se na realizace podobné té vaší — a klidně si o firmě od reference řekněte.",
      },
      { link: { label: "Jak jsme vyráběli a montovali nápis v Riben House", href: "/realizace/ribenhouse" } },
      { h2: "5. Mluví srozumitelně?" },
      {
        p: "Kdo vám bez ptaní sype zkratky (solvent, mactac, blueback), možná zakrývá, že neumí poradit. Dobrý dodavatel překládá technologii do vašich rozhodnutí: vydrží to X let, bude to stát Y, doporučuji Z, protože…",
      },
      {
        tip: {
          title: "Rychlý test jednou větou",
          text: "Napište: „Potřebuji označit provozovnu, nevím jak — poradíte?“ Kdo odpoví protiotázkami o místě a zákaznících, stojí za to. Kdo pošle ceník, hledejte dál.",
        },
      },
      { link: { label: "Vyzkoušet různé možnosti označení provozovny", href: "/reklama/venkovni-reklama#vyber" } },
    ],
    service: { label: "Naše technologie", href: "/technologie" },
    related: [
      { label: "Velkoformátový tisk", href: "/tisk/velkoformatovy-tisk" },
      { label: "Výroba reklamních cedulí", href: "/reklama/reklamni-cedule" },
      { label: "Jak připravit data pro tisk", href: "/pruvodce/jak-pripravit-data-pro-tisk" },
      { label: "O nás", href: "/o-nas" },
    ],
  },
  {
    slug: "partnersky-tisk-pro-agentury",
    searchTerms: "agentura brief rozpis zásilky",
    breakAfter: 2,
    detail: { src: "/images/letaky/serie.webp", alt: "Dva druhy letáků připravené k rozdělení do balíků" },
    cover: { src: "/images/plakaty/serie.webp", alt: "Dvě barevné verze plakátu Jazz pro Opavu a Ostravu" },
    modified: "2026-12-29",
    category: "B2B tisk",
    title: "Partnerský tisk pro agentury a grafiky",
    metaTitle: "Jak zadat partnerský tisk pro více poboček | Visibly",
    metaDescription:
      "Vzor zadání tisku pro agentury. Jak rozdělit plakáty a letáky mezi pobočky, označit verze, schválit data a domluvit doručení v neutrálním balení.",
    excerpt: "Dvě pobočky, dvě verze plakátu a jeden leták. Jak předat data a uhlídat obsah každého balíku.",
    body: [
      {
        p: "U partnerského tisku vede komunikaci s klientem agentura. My v Opavě připravíme výrobu a rozdělíme tiskoviny podle poboček. Předem domluvíme, zda zásilky převezmete vy, nebo mají jít přímo klientovi v neutrálním balení.",
      },
      { h2: "Jak zadat kampaň pro víc prodejen?" },
      { p: [
        "Příklad zadání pro dvě prodejny. Akce je společná, otevírací doba se liší. Každá pobočka má svůj ",
        { label: "plakát", href: "/tisk/plakaty#formaty" },
        ". U ",
        { label: "letáků", href: "/tisk/letaky#skladani" },
        " se mění jen počet kusů.",
      ] },
      {
        table: {
          head: ["Cíl zásilky", "Plakáty A2", "Letáky A5"],
          rows: [
            ["Opava", "2 ks · plakat-opava-v3.pdf", "300 ks · letak-v2.pdf"],
            ["Ostrava", "4 ks · plakat-ostrava-v1.pdf", "700 ks · letak-v2.pdf"],
            ["Celkem", "6 ks ve dvou verzích", "1 000 ks v jedné verzi"],
          ],
        },
      },
      { link: { label: "Jak sestavit sadu tiskovin pro prodejnu", href: "/tisk/pos-materialy" } },
      { h2: "Co doplnit k rozpisu?" },
      {
        checklist: [
          "Ke každému výrobku připište materiál, počet potištěných stran a dokončení. U letáku se skladem uveďte také rozložený formát.",
          "Určete, kdo z agentury schvaluje náhledy a změny. Když se změní otevírací doba jedné prodejny, nahraďte jen příslušný soubor a opravte jeho název v rozpisu.",
          "Ke každé zásilce doplňte adresu, příjemce a požadovaný den doručení. Pokud do balíku patří váš dodací list, přiložte verzi pro danou pobočku.",
        ],
      },
      { study: "brief" },
      {
        tip: {
          title: "Jak porovnat dvě nabídky",
          text: "Nechte si rozepsat tisk, kompletaci sad a dopravu na jednotlivé adresy. U plakátů si ověřte, jestli mohou přijít stočené, nebo je prodejna potřebuje převzít naplocho.",
        },
      },
    ],
    service: { label: "Tisk pro agentury", href: "/pro-agentury" },
    related: [
      { label: "Tisk letáků", href: "/tisk/letaky" },
      { label: "POS materiály pro prodejny", href: "/tisk/pos-materialy" },
      { label: "Jak připravit data pro tisk", href: "/pruvodce/jak-pripravit-data-pro-tisk" },
      { label: "Tisk plakátů", href: "/tisk/plakaty" },
      { label: "Výroba a předání v kraji", href: "/moravskoslezsky-kraj" },
    ],
  },
];
