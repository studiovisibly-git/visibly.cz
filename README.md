# visibly.cz

Nový web tiskárny a reklamního studia **Visibly** (Opava). Next.js (App Router) + React,
statické generování, Satoshi, vlastní design systém.

## Vývoj

```bash
npm install
npm run dev      # http://localhost:3000
```

## Produkční build

```bash
npm run build
npm run start
```

Obsahové stránky se generují staticky (SSG). Produktové adresy katalogu textilu
(`/reklama/reklamni-textil/katalog-malfini/<kód>/<barva>`) se vykreslují na vyžádání a drží
se v cache 12 h. Katalog a serverová API potřebují hosting s podporou Next.js
namísto prostého statického exportu.

## Struktura

- `app/` — stránky (App Router), `sitemap.ts`, `robots.ts`
- `components/` — sdílené komponenty (Hero, FinalCta, ParallaxHeading, Sections, Header, Footer…)
- `lib/` — data a konfigurace
  - `site.ts` — kontakt, adresa, GPS
  - `schema.ts` — LocalBusiness / Service structured data (areaServed: celý MS kraj + Ostrava)
  - `nav.ts`, `services-*.ts`, `guides-*.ts`, `works.ts`, `clients.ts`
- `styles/` — `globals.css` (tokeny), `site.css` (komponenty)
- `public/` — obrázky (`/images`), loga klientů (`/logos`), video (`/video`), logo `visibly-logo.svg`
- `app/fonts/` — Satoshi (Medium 500, Bold 700)

## Nástupy obsahu

Stránku obal jednou komponentou `CircleMotion`. Jednotné načasování řídí
[`CircleMotion.tsx`](components/CircleMotion.tsx) a [`circle-motion.css`](styles/circle-motion.css).

- Úvod označ `data-pilot-opening`. Hlavní nadpis používá `ParallaxHeading` nebo
  řádky `data-pilot-line` uvnitř `data-pilot-drift="hero"`.
- Na související sekci dej `data-pilot-sequence="reading"`. Obsahové nadpisy
  `data-pilot-enter="heading"` připlouvají zleva. Odstavce, fotky a skupiny
  ovládacích prvků s `data-pilot-enter` následují zdola. Pro kruhové vzorky
  použij hodnotu `circle`, pro mřížku karet `card`.
- Označ vždy jen jednu úroveň obsahu. Sdílené komponenty jako `SectionHead`,
  `WorkCard` a `FinalCta` mají nástupy vlastní. Pro otázky uvnitř stejné
  sekvence použij `CircleFaq inSequence`.
- U souvisejících ovladačů použij `data-pilot-controls`. Když se během práce
  přidávají nová pole nebo karty, zapni na jejich `CircleMotion` volbu `dynamic`.

Na telefonu i počítači ověř první průchod, skok na kotvu, návrat k přečtené
části a ovládání během nástupu. Při omezení pohybu je obsah vidět ihned.
Automatickou kontrolu všech adres z mapy webu spustíš nad běžícím lokálním
sestavením přes `python3 scripts/check-motion.py http://localhost:3000`.
Vyžaduje Python s balíčkem Playwright a jeho Chromium.

## Poptávkový formulář

Formulář volá `POST /api/poptavka`. Web předává požadavek vyhrazenému
Cloudflare Workeru. D1 v jedné transakci uloží poptávku a dvě e-mailové
úlohy. Zákazník dostane referenci až po zápisu. Opakování stejného pokusu
vrátí tutéž referenci. Nové poptávky dostávají čísla od `V-1001`. Stejné
číslo se zobrazí na webu, v předmětu obou e-mailů a ve Visibly OS. Původní
čísla zůstávají platná. Přehled umí dohledat konkrétní záznam přes
`GET /inbox?reference=V-1001` s oprávněním ke čtení.

Worker posílá zákaznické potvrzení a oznámení do CHCI ze stávající schránky
`chci@visibly.cz` přes Seznam Email Profi. Plánovaná úloha
každé dvě minuty zpracovává čekající pokusy i při výpadku Visibly OS. Stav
`sent` znamená, že poštovní server e-mail převzal k doručení. Potvrzené
dočasné odmítnutí se opakuje se stejným Message-ID. Když se spojení přeruší
při předávání zprávy a server nestihne potvrdit přijetí, přehled označí e-mail
`needs_review` a obsluha zkontroluje doručení podle reference. Resend zůstává
volitelná alternativa s vlastním mechanismem opakování.

Nasazení připravujte nejprve s oddělenou testovací databází a testovacími
adresami.

1. V `inquiry-worker/` spusťte `npm ci`, `npm test` a `npm run build` (Node 24). Vytvořte
   databázi Cloudflare D1 s jurisdikcí EU a aplikujte migrace ze složky
   `inquiry-worker/migrations/` v číselném pořadí před nasazením Workeru.
2. Předejte ID databáze v `VISIBLY_LEADS_D1_ID`. Pro Worker nastavte
   `LEADS_WRITE_TOKEN` a `LEADS_READ_TOKEN` jako dva nezávislé náhodné
   klíče. Pro Seznam použijte `VISIBLY_LEADS_MAIL_TRANSPORT=seznam` při
   sestavení a do záložky Secrets přidejte `LEADS_SMTP_PASSWORD` pro
   `chci@visibly.cz`. Odesílatele lze změnit při sestavení pomocí
   `VISIBLY_LEADS_SMTP_USER`. Odpovědi zákazníků v produkci chodí na CHCI.
3. Na webovém hostingu nastavte `VISIBLY_LEADS_WORKER_URL` a
   `VISIBLY_LEADS_WRITE_TOKEN` z Workeru. Když konfigurace chybí nebo
   databáze neodpovídá, web zobrazí možnost opakovat pokus nebo napsat
   přímo na kontaktní e-mail.
4. Visibly OS používá `VISIBLY_WEB_LEADS_READ_TOKEN` se stejnou hodnotou
   jako `LEADS_READ_TOKEN`. Volitelná `VISIBLY_WEB_LEADS_URL` může cílit
   přímo na `/inbox` Workeru. Výchozí URL v OS vede přes veřejný web.
   Kopie v CHCI dál procházejí stávajícím příjmem n8n.

Cloudflare náhled webu se staví z kořene projektu pro Worker
`visibly-web-preview`. Používá `VISIBLY_PREVIEW_KEY` a má vypnutou analytiku
i indexování. API Worker se staví v `inquiry-worker/` s `--mode staging`
pro `visibly-web-inquiries-preview` a používá samostatnou D1. Povolí jen
testovací adresu `studiovisibly@gmail.com` a kopii pro studio směruje tamtéž.
Bez explicitní volby poštovního transportu náhled uloží poptávku a ponechá
obě e-mailové úlohy čekat.

GA4 na produkční doméně až po souhlasu registruje kontaktní kliknutí,
začátek formuláře, dokončený první krok a chyby. Klíčová událost
`generate_lead` vyžaduje uloženou poptávku a jednorázový nárok na měření.
Do událostí se neposílají kontaktní údaje, zadání ani reference. Pro počet
přijatých poptávek je zdrojem databáze, včetně návštěvníků bez analytiky.

### Chráněný náhled na Cloudflare

Vinext sestavuje vedle Next.js samostatný Worker `visibly-web-preview`.
Náhled vyžaduje přihlášení uživatele `preview`, zakazuje indexaci a vypíná
GA4. Na testovací adrese se poptávky směrují výhradně do náhledové databáze.

Z kořene projektu sestavte náhled příkazem `npx cf build`. Hotová sestava
vznikne v `.cloudflare/output/v1/`. Po ověření, že konfigurace odkazuje na
náhledový Worker příjmu, ji nasadíte přes
`npx cf deploy --prebuilt --secrets-file /bezpecna/cesta/preview.json`.
Soubor mimo Git obsahuje `VISIBLY_PREVIEW_KEY` a
`VISIBLY_LEADS_WRITE_TOKEN`. Web volá příjem poptávek interní vazbou
`VISIBLY_LEADS_API`. Ostrá doména se při tomto nasazení nepřipojuje.

## Odkazy do katalogu textilu

Výběr v katalogu je celý v adrese, takže se dá poslat mailem i do chatu.
Parametry se dají libovolně kombinovat a vynechávat:

| parametr | co znamená | příklady |
|---|---|---|
| `komu` | skupina | `panske`, `unisex`, `damske`, `detske` |
| `typ` | typ oblečení | `tricka`, `polokosile`, `mikiny`, `bundy-vesty` |
| `znacka` | značka | `malfini`, `malfini-premium`, `rimeck`, `puma` |
| `barva` | barva | `cervena`, `bila`, `namorni-modra` |
| `cena` | cena za kus bez DPH | `do-150`, `150-300`, `300-600`, `nad-600` |
| `hledat` | fulltext v názvu a kódu | `basic` |

```
/reklama/reklamni-textil/katalog-malfini?typ=tricka&barva=cervena
/reklama/reklamni-textil/katalog-malfini?typ=mikiny&znacka=rimeck&cena=300-600
```

Hodnoty se odvozují z názvů, které posílá dodavatel — nedrží se ručně. Kde je
název dvojznačný (tři různé „bílé"), dostane ho ta nejpočetnější volba a na
zbylé zbude kód dodavatele. Kód se dá napsat i ručně (`?barva=07`) a adresa se
sama přepíše do čitelného tvaru. Nesmysl se tiše zahodí.

Jednotlivý produkt má vlastní adresu `…/katalog-malfini/<kód>/<barva>`. Z mřížky
se otevírá v modálu (zachycená trasa), přímý odkaz vede na celou stránku.

## SEO

- Unikátní `title` + `description` + `canonical` na každé stránce
- OpenGraph + Twitter karty
- `sitemap.xml`, `robots.txt` generované z route mapy
- Structured data: `LocalBusiness` + `ProfessionalService` (homepage, kontakt),
  `Service` (podstránky), `FAQPage`, `BreadcrumbList`, `WebSite`, `Article` (průvodce)
- `areaServed` pokrývá celý Moravskoslezský kraj (Opava, **Ostrava**, Krnov, Havířov,
  Karviná, Frýdek-Místek, Nový Jičín, Bruntál a další) + ČR
- Kanonická doména `https://www.visibly.cz` (apex → www redirect v `next.config.ts`)
- Produktové stránky katalogu textilu mají `noindex` — existují kvůli sdílení odkazu,
  obsah je dodavatelův. Záměrně **ne** přes `robots.txt`: zákaz procházení by vyhledávači
  zabránil tu hlavičku vůbec uvidět.

## Co ještě doplnit

- Fotografie na podstránkách (kruhové hero fotky) — zatím placeholder „Fotografie připravujeme".
  Stačí doplnit `src` v příslušných datech (`lib/services-*.ts`, `lib/works.ts`).
- Otevírací doba do `lib/schema.ts` (`openingHoursSpecification`) — záměrně nevyplněno.
- Horní infolišta hlásí „web se dolaďuje"; text je v `components/Header.tsx`.
