import type { MediaSpec, Work } from "./types";
import { works2026 } from "./works-2026";
import { portfolioShots } from "./portfolio";

function shot(id: string, label: string, alt: string): MediaSpec {
  return { src: `/images/realizace-${id}-optimized.jpg`, variant: "square", label, alt };
}

export const featuredWorks: Work[] = [
  {
    slug: "bbq-art",
    client: "BBQ ART BISTRO",
    location: "Opava",
    rok: "2023–26",
    clientUrl: "https://bbqart-cz.webnode.cz/",
    previewTitle: "Logo na stříbrné fólii pro zrcadlový food truck",
    title: "Stříbro, které určilo všechno ostatní.",
    summary: "Zrcadlový food truck, polep tištěný na stříbrnou fólii, poukazy na stříbrném papíru, textil se stříbrnou nažehlovačkou a věrnostní systém s vyřezanými body.",
    deliverables: ["Polep zrcadlového food trucku", "Tisk na stříbrnou fólii", "Dárkové poukazy na stříbrném papíru", "Firemní textil se stříbrnou nažehlovačkou", "Návrh a tisk věrnostních kartiček", "Vyřezané věrnostní body", "Venkovní bannery na food truck"],
    stitky: ["polepy-aut", "reklamni-textil", "tiskoviny", "samolepky-a-folie", "bannery-a-plachty"],
    headline: ["Polep pro", "zrcadlový", "food truck."],
    intro: "Na stěnách bistra BBQ ART v Opavě se odráží celá ulice. Jak na takový povrch dostat logo, které přečtete i proti světlu?",
    metaTitle: "Polep food trucku a potisk triček pro BBQ ART v Opavě | Visibly",
    metaDescription: "Jak vynikne logo na zrcadlovém food trucku? Pro BBQ ART v Opavě jsme sladili polep na stříbrné fólii, potisk triček i věrnostní kartičky.",
    hero: { ...shot("bbqart-hero", "Food truck BBQ ART v Opavě", "Zrcadlový přívěs s černým logem bistra na zaobleném čele"), variant: "tall" },
    sections: [
      {
        heading: "Co udrží logo čitelné? Tenká bílá linka.",
        text: "V plechu se chvíli zrcadlí tmavé listí, pak zase světlá obloha. Znak jsme vytiskli na stříbrnou fólii a černou kresbu obtáhli bílou. I když se odraz změní, obrys burgeru zůstává celý.",
        media: shot("bbqart-polep", "Bílá kontura na stříbrné fólii", "Černý burger a nápis BBQ ART s bílým lemem na lesklém plechu"),
        link: "polepy-aut",
      },
      {
        heading: "Nový člověk za okénkem. Stejné tričko.",
        text: "Na černém tričku obsluhy jsme obrátili barvy. Tentokrát se leskne samotné logo ze stříbrné nažehlovací fólie. Od roku 2023 se k zakázce vracíme. Když bistro doplňuje tým, stačí poslat počty a velikosti. Motiv i postup máme uložené.",
        media: shot("bbqart-textil", "Potisk pro obsluhu", "Černé tričko se stříbrným burgerem a nápisem BBQ ART na hrudi"),
        second: shot("bbqart-sada", "Stejný motiv na látce a papíře", "Stříbrný dárkový poukaz položený vedle potisku trička"),
        action: "alternative",
      },
      {
        heading: "Kousek přívěsu v obálce.",
        text: "Na dárkovém poukazu jsme nechali velké plochy bez potisku. Světlo se tak odráží přímo od stříbrného papíru a černý nápis na něm vynikne stejně jako na přívěsu.",
        media: shot("bbqart-poukazka", "Dárkový poukaz na stříbrném papíře", "Poukaz BBQ ART s černým nápisem Enjoy your meal a lesklým podkladem"),
        link: "tiskoviny",
      },
      {
        heading: "Pět bodů k dalšímu burgeru.",
        text: "Na věrnostní kartičce přibývají barevné burgery. Každý bod tiskneme na samolepicí fólii a vyřezáváme přesně do kruhu. Obsluha ho sloupne z archu a host rovnou vidí, kolik mu zbývá do odměny. Pro bistro jsme vytiskli i venkovní bannery.",
        media: shot("bbqart-vernostni", "Kartička s pěti políčky", "Dvě strany černé věrnostní kartičky s barevnými symboly burgeru"),
        second: shot("bbqart-samolepky", "Samolepky po výřezu", "Arch kulatých samolepek s logem bistra v několika barvách"),
        link: "samolepky-a-folie",
      },
    ],
    closing: "Co chystáte pro své bistro?",
    related: ["witwit", "ps-green"],
  },
  {
    slug: "hotel-andante",
    client: "HOTEL ANDANTE",
    location: "Praha",
    rok: "2024",
    clientUrl: "https://andante.cz/",
    previewTitle: "Banner vysoký 11 m a držák na míru",
    title: "Hotel, který mluví jedním hlasem.",
    summary: "Redesign loga, jedenáctimetrový banner včetně držáku, dvě prostorová loga, polepy recepce a dveří a desítky fotoobrazů do pokojů.",
    deliverables: ["Redesign loga", "Banner 11 m včetně tisku a návrhu", "Držák banneru na míru", "Dvě prostorová 3D loga", "Polep recepce a skříně", "Řezaná pískovaná fólie na dveře", "Desítky fotoobrazů do pokojů", "Montáž na místě"],
    stitky: ["navrh-loga-a-vizualni-identity", "bannery-a-plachty", "3d-loga", "interierove-polepy", "rezana-grafika", "tisk-fotoobrazu"],
    headline: ["Banner", "vysoký", "11 metrů."],
    intro: "Hotel Andante měl být vidět už z kraje pražské ulice. Banner jsme osadili z lešení za plného provozu hotelu.",
    metaTitle: "Hotel Andante Praha – banner 11 m a montáž na fasádu | Visibly",
    metaDescription: "Jedenáctimetrový banner pro Hotel Andante v Praze. Od návrhu držáku přes montáž z lešení po prostorová loga, polepy dveří a fotoobrazy do pokojů.",
    hero: { ...shot("andante-hero", "Jedenáctimetrový banner v Praze", "Svislý hnědý banner Hotel Andante přes několik pater světlé fasády"), variant: "tall" },
    sections: [
      {
        heading: "Nejdřív držák. Potom plachta.",
        text: "Polohu banneru určilo místo, kde jsme mohli držák ukotvit do nosné stěny. Podle fasády jsme vyrobili konstrukci i s rameny pro nasvícení. V úzké ulici jsme si domluvili zábor části chodníku a montáž z lešení. Hotel po celou dobu přijímal hosty.",
        media: shot("andante-drzak", "Kotvení do nosné stěny", "Detail držáku na fasádě a vyloženého ramene pro osvětlení banneru"),
        second: shot("andante-montaz", "Montáž za provozu hotelu", "Lešení na části chodníku před pražským hotelem"),
        action: "primary",
      },
      {
        heading: "Z dálky velká písmena. Zblízka podpis.",
        text: "Název na banneru se čte shora dolů. U vchodu se vrací původní rukopis hotelu. Upravili jsme tahy písma a rozestupy hvězd, aby šel podpis vyřezat i v menší velikosti do fólie s pískovaným efektem.",
        media: shot("andante-dvere", "Řezaná fólie na skle", "Jemný světlý podpis Andante na prosklených vstupních dveřích"),
        second: shot("andante-recepce", "Bílý podpis na recepci", "Bílé logo na černém čele recepčního pultu"),
        link: "rezana-grafika",
      },
      {
        heading: "Dvě stěny, dvě hloubky písma.",
        text: "V lobby vystupuje podpis z hladké světlé stěny. V kavárně ho protíná rytmus dřevěných lamel. Pro druhé prostorové logo jsme proto změnili odstín i hloubku písmen, aby se tenké tahy mezi lamelami neztrácely.",
        media: shot("andante-logo", "Prostorové logo v lobby", "Zlatavý nápis Andante s hvězdami na bílé stěně v hotelové hale"),
        second: shot("andante-kavarna", "Logo na lamelách kavárny", "Prostorový podpis nad stolky na svislých dřevěných lamelách"),
        link: "3d-loga",
      },
      {
        heading: "Poslední dvojice nad postelí.",
        text: "Do pokojů jsme vytiskli desítky fotoobrazů. Na téhle dvojici se opakují teplé tóny dřeva a tmavá zelená z čela postele.",
        media: shot("andante-fotoobrazy", "Fotoobrazy do pokojů", "Dva obrazy nad zeleným čelem hotelové postele v teplém osvětlení"),
        link: "tisk-fotoobrazu",
      },
    ],
    closing: "Kam přijde váš banner?",
    related: ["ribenhouse", "rezani-betonu"],
  },
  {
    slug: "ribenhouse",
    client: "RIBEN HOUSE",
    location: "Praha",
    rok: "2023",
    clientUrl: "https://ribenhouse.cz/",
    previewTitle: "Výložní banner a 3D logo v hale",
    title: "Dům, který se hostům představí dřív, než zazvoní.",
    summary: "Apartmánový dům v centru Prahy: výložní banner, prostorové logo, řezaná grafika na portálu a orientační cedulky z frézovaného dibondu. Výroba i montáž.",
    deliverables: ["Prostorové 3D logo a nápis", "Výložní banner na fasádu", "Řezaná grafika na vstupní portál", "Orientační cedulky z frézovaného dibondu", "Montáž na místě"],
    stitky: ["3d-loga", "bannery-a-plachty", "orientacni-systemy", "rezana-grafika"],
    headline: ["Od ulice", "ke dveřím", "apartmánu."],
    intro: "Hosté pražského Riben House se často ubytují sami. Jak je dovést z ulice až ke správným dveřím?",
    metaTitle: "Značení apartmánů Riben House v Praze | Visibly",
    metaDescription: "Výložní banner, řezaná grafika nad vstupem, prostorové logo a číslování apartmánů v Praze. Prohlédněte si značení Riben House i jeho montáž.",
    hero: { ...shot("ribenhouse-hero", "Výložní banner v pražské ulici", "Zelený banner Riben House vyložený kolmo k fasádě domu"), variant: "tall" },
    sections: [
      {
        heading: "Správný dům. A které dveře?",
        text: "Zelený banner vyčnívá do ulice, takže ho host zahlédne už cestou po chodníku. Přímo nad dveře jsme přidali název a monogram z řezané fólie. Grafika drží na skle a kamenný portál kolem ní zůstává volný.",
        media: shot("ribenhouse-vstup", "Řezaná grafika nad vchodem", "Nápis a kruhové monogramy ve skle nad vstupem v kamenném portálu"),
        link: "rezana-grafika",
      },
      {
        heading: "Jak dostat každé písmeno na své místo.",
        text: "Ve vstupní hale se monogram ze skla proměnil v prostorový znak. Pod ním jsme osazovali každé písmeno zvlášť. Vodováhou jsme si vyznačili vodicí linku, aby oba řádky seděly i při pohledu z boku.",
        media: shot("ribenhouse-montaz", "Osazování písmen podle vodováhy", "Montáž zelených písmen pod kruhovým znakem ve vstupní hale"),
        second: shot("ribenhouse-3d-logo", "Hotové logo v hale", "Tmavozelený monogram RH a dva řádky prostorových písmen na bílé stěně"),
        link: "3d-loga",
      },
      {
        heading: "Ke 102 doprava. Ke 103 rovně.",
        text: "Tam, kde se cesta rozděluje, stačí dvě šipky a dvě čísla. Cedulky jsme vyfrézovali ze stříbrného dibondu, zaoblili rohy a čísla se šipkami vytiskli přímo na povrch UV tiskem. Formát se v celém domě opakuje.",
        media: shot("ribenhouse-cedulky", "Frézovaný dibond s přímým UV tiskem", "Stříbrná směrovka k apartmánům 102 a 103 s různě natočenými šipkami"),
        action: "primary",
      },
    ],
    closing: "Kolik dveří označíme?",
    related: ["hotel-andante", "reformlab"],
  },
  {
    slug: "witwit",
    client: "WIT WIT",
    location: "Praha",
    rok: "2025–26",
    clientUrl: "https://witwit.cz/",
    previewTitle: "Celopolep dodávky a bílé logo na skle",
    title: "Auto, které rozváží prádlo i značku.",
    summary: "Celopolep rozvozové dodávky do matné černé fólie, logo z řezané samolepky na skla a návrh i tisk letáků pro hotely a apartmány.",
    deliverables: ["Celopolep dodávky do matné černé fólie", "Logo z řezané bílé samolepky", "Návrh letáku", "Tisk letáků"],
    stitky: ["polepy-dodavek", "rezana-grafika", "tiskoviny", "letaky"],
    headline: ["Celopolep", "do matné", "černé."],
    intro: "Modrou dodávku pražské prádelny WIT WIT jsme v opavské dílně celou potáhli matnou černou fólií.",
    metaTitle: "Matný celopolep dodávky WIT WIT – před a po | Visibly",
    metaDescription: "Porovnejte rozvozovou dodávku WIT WIT před polepem a po něm. V Opavě jsme modrý vůz potáhli matnou černou fólií a doplnili bílé řezané logo.",
    hero: { ...shot("witwit-hero", "Matný celopolep dodávky WIT WIT", "Černá dodávka pražské prádelny na silnici u pole"), variant: "tall" },
    cover: shot("witwit-logo", "Rozvozová dodávka pražské prádelny", "Matně černá dodávka WIT WIT s bílým logem na zadních dveřích a boku"),
    sections: [
      {
        heading: "Modrá nesměla vykouknout ani u klik.",
        text: "Výstražné pruhy a původní nápisy vystřídala souvislá černá plocha. Při celopolepu jsme se dostali až ke sloupkům, prahům a klikám. Právě na hranách by byl přechod z černé na modrou vidět nejvíc.",
        compare: true,
        media: shot("witwit-pred", "Před polepem", "Modrá elektrická dodávka s červenobílými výstražnými pruhy na kapotě"),
        second: shot("witwit-hero", "Po polepu", "Stejná dodávka s matnou černou karoserií a bílým logem z pravého boku"),
        action: "primary",
      },
      {
        heading: "Na skle zůstala jen písmena a rámeček.",
        text: "Bílé logo jsme vyřezali z fólie a přenesli na boky i zadní sklo. Mezi písmeny tak zůstává původní tmavý povrch. Na zádi je značka přesně tam, kam se dívá řidič auta za dodávkou.",
        link: "rezana-grafika",
      },
      {
        heading: "Co si nechá vedoucí hotelu na stole?",
        text: "Zatímco na autě stačí název, při výběru prádelny rozhodují služby a ceny. Pro hotely a apartmány jsme proto navrhli a vytiskli skládaný leták. Vedle fotek z prádelny má každá položka prádla vlastní řádek v ceníku.",
        media: shot("witwit-letaky", "Letáky pro hotely a apartmány", "Rozložené tiskoviny WIT WIT s fotografiemi provozu a ceníkem praní"),
        link: "letaky",
      },
    ],
    closing: "Jak bude vypadat váš rozvoz?",
    related: ["ps-green", "bbq-art"],
  },
  {
    slug: "ps-green",
    client: "PS GREEN",
    location: "Opava",
    rok: "2025–26",
    previewTitle: "Polep auta a potisk triček i mikin pro tým",
    title: "Jedna značka. Od auta po tiskoviny.",
    summary: "Polep vozu, firemní textil, vizitky a tiskoviny propojené jedním vizuálním systémem.",
    deliverables: ["Polep firemního vozu", "Firemní textil s potiskem", "Vizitky a tiskoviny", "Grafika a webové podklady"],
    stitky: ["polepy-aut", "reklamni-textil", "tiskoviny"],
    focus: { photo: 2, x: 34, y: 29, zoom: 2.75 },
    headline: ["Z auta", "na firemní", "trička."],
    intro: "Pro opavskou firmu PS GREEN jsme sladili polep pick-upu, pracovní trička, mikiny i vizitky.",
    metaTitle: "PS GREEN Opava – potisk triček, mikin a polep auta | Visibly",
    metaDescription: "Pro PS GREEN v Opavě jsme propojili polep firemního pick-upu, potisk triček a mikin v termolisu i tisk vizitek. Jak objednat sadu pro vlastní tým?",
    hero: { ...shot("ps-green", "Firemní sada PS GREEN v Opavě", "Oblečení, vizitky a obrazovka s webem před polepeným bílým pick-upem"), variant: "tall" },
    sections: [
      {
        heading: "Dveře pro název. Korba pro les.",
        text: "Na bílých dveřích jsme nechali kolem loga a kontaktu volnou plochu. Směrem ke korbě přibývají stromy a přes zadní kolo pokračuje silueta lesa. Název firmy tak zůstává čitelný i při pohledu z druhé strany silnice.",
        linkLabel: "Prohlédnout polepy aut",
        media: shot("ps-green-polep", "Polep firemního pick-upu", "Bílý pick-up s logem PS GREEN na dveřích a pásem zelených stromů na boku"),
        link: "polepy-aut",
      },
      {
        heading: "Dvě barvy triček, dvě verze loga.",
        text: "U triček jsme přizpůsobili barvu nápisu látce. Na tmavé zelené vynikne světlá varianta, na bílé tmavá. Trička i mikiny jsme potiskli v termolisu. Pro další sérii může firma navázat na stejný motiv a doplnit velikosti podle složení týmu.",
        media: shot("ps-green-textil-tiskoviny", "Dvě varianty potisku a firemní tiskoviny", "Zelené a bílé tričko PS GREEN s kontrastním logem vedle vizitek a tiskovin"),
        action: "primary",
      },
      {
        heading: "Co zůstane po návštěvě.",
        text: "Na vizitce dostal nejvíc místa kontakt. Červené stromky z loga jsme použili i na dalších tiskovinách a pro web jsme připravili grafické podklady.",
        link: "tiskoviny",
      },
    ],
    closing: "Chcete sladit auto, oblečení i vizitky?",
    related: ["bbq-art", "witwit"],
  },
  {
    slug: "reformlab",
    client: "REFORMLAB",
    location: "Brno",
    rok: "2025",
    previewTitle: "Řezaná grafika na výloze a dveřích studia",
    title: "Studio, které drží pohromadě online i na místě.",
    summary: "Identita, web, polepy výlohy, dárkové poukázky a tiskoviny v jednom systému.",
    deliverables: ["Vizuální identita", "Web", "Polep výlohy a interiéru", "Dárkové poukázky", "Firemní tiskoviny"],
    stitky: ["polepy-vyloh", "interierove-polepy", "tiskoviny", "navrh-loga-a-vizualni-identity", "webdesign"],
    headline: ["Z webu", "až ke dveřím", "studia."],
    intro: "První lekci pilates si vyberete na webu. Pak potřebujete najít správný vchod. V brněnském ReformLabu jsme řešili obojí.",
    metaTitle: "ReformLab Brno – polep výlohy a dveří studia pilates | Visibly",
    metaDescription: "Jak poznat studio pilates už od vchodu? Pro ReformLab v Brně jsme připravili web, polepy výlohy a dveří, značení interiéru i dárkové poukazy.",
    hero: { ...shot("reformlab-hero", "Značka a web studia ReformLab", "Web ReformLab na notebooku před prosklenou stěnou studia pilates"), variant: "tall" },
    sections: [
      {
        heading: "Na výloze velký motiv. Na dveřích jemné linky.",
        text: "Velkou plochu výlohy jsme využili pro název a motiv cvičení. Na dveřích už jsou informace, které si člověk čte zblízka. Písmo a jemné linky jsme vyřezali z fólie. Na stejnou grafiku navazuje značení uvnitř studia.",
        media: shot("reformlab-polep", "Výloha a vstup do studia", "Tmavý polep výlohy ReformLab s logem, fotografií cvičení a označením vstupu"),
        action: "primary",
      },
      {
        heading: "První lekce v obálce.",
        text: "Někdo se s ReformLabem poprvé potká až u dárku. Na přední stranu poukazu jsme proto dali stejný motiv jako na výlohu. Na druhé straně zůstalo dost místa pro ruční vyplnění.",
        media: shot("reformlab-poukazy", "Dárkové poukazy a vizitky", "Líc a rub dárkového poukazu ReformLab vedle bílé vizitky se zeleným znakem"),
        link: "tiskoviny",
      },
    ],
    closing: "Co uvidí lidé z ulice?",
    related: ["linealux", "ribenhouse"],
  },
  {
    slug: "linealux",
    client: "LINEALUX",
    location: "Brno",
    rok: "2025–26",
    previewTitle: "Návrh loga a značení showroomu",
    title: "Čistý vizuální systém pro showroom.",
    summary: "Logo, identita, webová vizitka a značení showroomu s tiskovými podklady.",
    deliverables: ["Logo a vizuální identita", "Webová vizitka", "Značení showroomu", "Tiskové podklady"],
    stitky: ["navrh-loga-a-vizualni-identity", "webdesign", "interierova-reklama"],
    headline: ["Výloha", "showroomu", "po dílech."],
    intro: "Kudy povedou rámy skel? U brněnského showroomu LineaLux jsme s nimi počítali už při návrhu grafiky.",
    metaTitle: "LineaLux Brno – identita a návrh značení showroomu | Visibly",
    metaDescription: "Od loga a webové vizitky k rozkresu jednotlivých tabulí. Prohlédněte si výrobní plán značení showroomu LineaLux v Brně a podklady pro tisk.",
    hero: { ...shot("linealux-hero", "Vizuální identita LineaLux", "Světlý monogram a název LineaLux na tmavých prezentačních deskách a vizitce"), variant: "tall" },
    sections: [
      {
        heading: "Kolik místa potřebuje monogram?",
        text: "Na tmavé ploše vyniknou i jemné světlé tahy. U loga jsme si ověřili, že se dají rozeznat vedle fotografie interiéru na webu i na malé vizitce. Pro větší plochy jsme pak pracovali se stejným kontrastem.",
        media: shot("linealux-web", "Webová vizitka showroomu", "Návrh webu LineaLux s fotografií osvětleného interiéru na monitoru"),
        link: "navrh-loga-a-vizualni-identity",
      },
      {
        heading: "Kde končí sklo, končí i tisk.",
        text: "Do výrobního plánu jsme zvlášť zakreslili vstup a stranu do ulice. Každá tabule má vlastní rozměr a část motivu. Ještě před výrobou se tak dá zkontrolovat, jestli rám neprotne písmeno a zda kresba naváže na vedlejším skle.",
        media: shot("linealux-polep", "Výrobní plán s rozměry jednotlivých tabulí", "Vytištěný rozkres značení LineaLux po dílech pro vstup a stranu do ulice"),
        action: "primary",
      },
      {
        heading: "Když se mění jediná tabule.",
        text: "Součástí předání byla i tisková data. Podle rozkresu může zákazník označit konkrétní díl a při další objednávce se vrátit jen k němu.",
        link: "interierova-reklama",
      },
    ],
    closing: "Kolik ploch má váš showroom?",
    related: ["reformlab", "rezani-betonu"],
  },
  {
    slug: "rezani-betonu",
    client: "ŘEZÁNÍ BETONU",
    location: "Opava",
    rok: "2025",
    previewTitle: "Označení provozovny a banner u silnice",
    title: "Technická značka čitelná v reálném provozu.",
    summary: "Identita, označení provozovny, banner a tisková data pro stavební řemeslo.",
    deliverables: ["Vizuální identita", "Označení provozovny", "Banner", "Tisková data"],
    stitky: ["reklamni-cedule", "bannery-a-plachty", "navrh-loga-a-vizualni-identity"],
    headline: ["Cedule", "na první", "pohled."],
    intro: "Řidič má na odbočení pár vteřin. Pro Řezání betonu v Opavě jsme zvolili jeden symbol a dvě slova.",
    metaTitle: "Řezání betonu Opava – cedule k provozovně a banner | Visibly",
    metaDescription: "Pro opavskou firmu Řezání betonu jsme navrhli logo, označení provozovny a banner. Jak jsme přizpůsobili velikost písma směru příjezdu?",
    hero: { ...shot("rezani-betonu-hero", "Cedule k provozovně", "Černá cedule Řezání betonu s bílým názvem a červenobílým řezným kotoučem"), variant: "tall" },
    sections: [
      {
        heading: "Kotouč poznáte dřív, než přečtete název.",
        text: "Zuby po obvodu a šikmý řez napříč kruhem tvoří základ loga. Znak jsme posadili vedle dvou krátkých řádků písma. Červená a bílá drží tvar kotouče na světlém i tmavém podkladu.",
        media: shot("rezani-betonu-brand", "Podklady k vizuální identitě", "Varianty loga, písma a barev značky Řezání betonu v tištěné prezentaci"),
        link: "navrh-loga-a-vizualni-identity",
      },
      {
        heading: "U silnice banner, na budově cedule.",
        text: "Velikost písma na ceduli jsme volili podle vzdálenosti, ze které řidič hledá provozovnu. Banner podél příjezdu opakuje stejný znak. Řidič tak při odbočování hledá kotouč, který už jednou viděl.",
        action: "both",
      },
      {
        heading: "Stejný kotouč na boku dodávky.",
        text: "Na bílé karoserii jsme obrátili kontrast a nechali název na největší volné ploše. V předaných tiskových datech má firma i podklady pro další rozměry a dotisky.",
        media: shot("rezani-betonu-dodavka", "Grafika pro firemní dodávku", "Bílá dodávka s červeným kotoučem a černým nápisem Řezání betonu na boku"),
        link: "polepy-dodavek",
      },
    ],
    closing: "Odkud má být cedule vidět?",
    related: ["linealux", "hotel-andante"],
  },
];

export const works: Work[] = [...works2026, ...featuredWorks];

export function getWork(slug: string): Work {
  const work = works.find((w) => w.slug === slug);
  if (!work) throw new Error(`Neznámá realizace: ${slug}`);
  return work;
}

/** Realizace, na kterých tahle služba doopravdy byla — podle štítků. */
export function realizaceSeStitkem(slug: string): Work[] {
  return works.filter((w) => w.stitky.includes(slug));
}

/** Stejná fotka a titulek ve filtru portfolia i na stránce vybrané služby. */
function exampleFor(work: Work, tag: string): Work {
  const view = portfolioShots(work).find(v => v.tags.includes(tag));
  if (!view) return work;
  const media = [work.hero, work.cover, ...work.sections.flatMap(s => [s.media, s.second])];
  const hero = media.find(m => m?.src === view.src) ?? work.hero;
  return { ...work, hero, title: view.title, previewTitle: view.title };
}

// Ruční výběr zůstává pro služby bez přímé ukázky. Nepřimícháváme jej do filtrovaných zakázek.
export function realizaceProSluzbu(slug: string, rucne: string[]): Work[] {
  const matched = realizaceSeStitkem(slug);
  if (!matched.length) return rucne.slice(0, 4).map(getWork);
  // U širokých kategorií patří na první místa práce, pro které je služba hlavní.
  if (slug === "samolepky-a-folie" || slug === "polepy-vyloh" || slug === "velkoformatovy-tisk") {
    matched.sort((a, b) => a.stitky.indexOf(slug) - b.stitky.indexOf(slug));
  }
  return matched.slice(0, 4).map(work => exampleFor(work, slug));
}

/** Ke stroji přiřazujeme pouze zakázky s potvrzeným výrobním postupem. */
export function realizaceProStroj(slug: string): Work[] {
  return works.filter(w => w.technologies?.includes(slug)).slice(0, 4)
    .map(work => exampleFor(work, slug));
}
