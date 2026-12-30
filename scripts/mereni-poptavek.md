# Přijaté poptávky a potvrzená plocha

Přehled běží v Node.js 24.2+ nad místními soubory nebo s přístupem ke čtení poptávek z webu. Do GA4 nic neodesílá. Exporty obsahují osobní údaje. Uchovávejte je mimo repozitář a veřejné složky. Při práci s nimi stačí oprávněné obsluze terminál.

```sh
node scripts/mereni-poptavek.mjs ~/soukrome/inbox.json
node scripts/mereni-poptavek.mjs ~/soukrome/inbox.json ~/soukrome/objednavky.json
node --test scripts/mereni-poptavek.test.mjs
```

## Výběr období přímo z webu

V prostředí s nastaveným přístupem Visibly OS pro čtení `VISIBLY_WEB_LEADS_READ_TOKEN` lze vynechat export schránky. Obě data se počítají včetně celého dne v českém čase podle přijetí poptávky. Příkaz načítá stránky z `https://www.visibly.cz/api/poptavka/inbox` pouze do paměti. Při chybě čtení součet nevypíše. Uvedené období se vztahuje k přijetí poptávky, takže pozdější objednávku lze při další kontrole přičíst k původnímu měsíci.

```sh
node scripts/mereni-poptavek.mjs --web 2026-12-01 2026-12-28
node scripts/mereni-poptavek.mjs --web 2026-12-01 2026-12-28 ~/soukrome/objednavky.json
```

## Podklady pro práci se soubory

První soubor je odpověď interního `GET /inbox` s poli `items` a `nextCursor`, případně pole těchto odpovědí v pořadí stažení. Jedna stránka obsahuje nejvýše 25 poptávek. Pro celé období připravte navazující stránky až po poslední požadovaný záznam. V režimu místních souborů skript další stránky nestahuje ani nefiltruje datum. Počítá každou přijatou referenci jen jednou, včetně zákazníků bez analytiky. Stav doručení e-mailu nemá na počet vliv.

Druhý, volitelný soubor připravte z aktuální interní evidence výrobních položek. Ukázka používá smyšlené údaje.

```json
[
  { "reference": "V-1234", "itemId": "zakazka-42/1", "confirmed": true, "orderedM2": 6.5 },
  { "reference": "V-1234", "itemId": "zakazka-42/2", "confirmed": true, "orderedM2": 0.75 }
]
```

Každý řádek má referenci poptávky a stabilní textové ID položky jedinečné v rámci této reference. U potvrzených položek uveďte skutečnou celkovou plochu v m² za všechny kusy dané položky jako kladné číslo s nejvýše šesti desetinnými místy. Případná jednotka `unit` může být `m²` nebo `m2`. Zrušené nebo nepotvrzené položky vynechte nebo označte `confirmed: false`. Nepoužívejte původní odhad z poptávky. Shodné záznamy se započtou jednou, rozporné duplicity výpočet zastaví.

## Jak číst výsledky

- **Služba poptávky** vychází z názvu zdrojové služby a odpovídající oblasti ve formuláři. Kód odpovídá `lead_product`. Rozcestníky, rozporné zdroje a kombinované služby zůstanou v souhrnné skupině. Změní-li se zakázka, potvrzená plocha se stále vykazuje pod původní službou poptávky.
- **Poptáno m²** zahrnuje jen rozpoznatelné rozměry a počty. Velkoformát, UV desky, solvent a bannery používají cm. Plakáty a letáky používají mm. Každý kus se započte jednou bez ohledu na počet potištěných stran. U hromadných bannerů se ověřuje celý rozpis proti součtu. Varianty nákladů, nejasné rozměry a ostatní výrobky zůstávají bez odhadu. Sloupec vedle ukazuje počet změřených poptávek.
- **S objednávkou** počítá různé reference s potvrzenou plochou. **Objednáno m²** sčítá příslušné výrobní položky jen pro dodané poptávky. V ukázce jde o jednu spárovanou poptávku a 7,25 m². Pomlčka označuje chybějící údaje. Počet potvrzených referencí mimo výběr se uvádí zvlášť.


## Srovnání s GA4

Po nasazení webu událost `generate_lead` po souhlasu rozlišuje i výrobek. V GA4 použijte vlastní dimenzi „Výrobek poptávky“ s rozsahem události a parametrem `lead_product`. Parametr přibude po přijetí serverem, jen pro známý výrobek odpovídající potvrzené oblasti. Obecné odkazy, kombinovaná zadání a nejednoznačné volby zůstanou bez kódu. Plochu, zákaznické údaje ani referenci do tohoto parametru neposíláme. Počet přijatých poptávek v interní evidenci zahrnuje i návštěvníky bez souhlasu s analytikou.
