import { LinkLabel } from "@/components/LinkLabel";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CookieSettingsButton } from "@/components/CookieSettingsLink";
import { ParallaxHeading } from "@/components/ParallaxHeading";
import { buildMetadata } from "@/lib/seo";
import { ADDRESS_FULL, EMAIL, EMAIL_HREF } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Cookies a soukromí | Visibly",
  description:
    "Co si visibly.cz ukládá do prohlížeče, co měříme, co načítáme od Googlu — a jak si to kdykoli přenastavit.",
  path: "/cookies",
});

export default function CookiesPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Cookies", href: "/cookies" }]} />
      <section className="section container">
        <article className="prose">
          <ParallaxHeading text="Cookies a soukromí" className="h2" stagger />

          <p>
            Krátce: dokud si nevyberete v liště se sušenkou, web nic neměří a nenačte nic od cizích
            služeb. Sám od sebe si pamatuje jen zvolený vzhled a to, jak jste se rozhodli.
          </p>

          <h2>Vaše volba</h2>
          <p>
            Souhlas s měřením návštěvnosti a vloženým obsahem můžete kdykoli změnit nebo odvolat.
          </p>
          <p>
            <CookieSettingsButton />
          </p>

          <h2>Co si web pamatuje i bez souhlasu</h2>
          <p>
            Tohle zůstává jen ve vašem prohlížeči, v místním úložišti, a nikam se to neodesílá.
            Vypnout to nejde — bez toho bychom si vaši volbu nezapamatovali a ptali se pořád dokola.
          </p>
          <table>
            <thead>
              <tr>
                <th>Název</th>
                <th>K čemu</th>
                <th>Jak dlouho</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>visibly-theme</td>
                <td>Jestli chcete web světlý, nebo tmavý.</td>
                <td>Než smažete data prohlížeče</td>
              </tr>
              <tr>
                <td>visibly-cookies</td>
                <td>Vaše volba v liště, ať se neptáme znovu.</td>
                <td>Než smažete data prohlížeče</td>
              </tr>
            </tbody>
          </table>

          <h2>Poptávkový formulář</h2>
          <p>
            Údaje z formuláře použijeme k vyřízení poptávky a k zaslání potvrzení.
            Aby opakování po výpadku nevytvořilo další poptávku, záložka si dočasně
            pamatuje náhodný identifikátor pokusu a jeho kontrolní otisk. Údaje
            vyplněné ve formuláři do úložiště prohlížeče neukládáme.
          </p>

          <h2>Měření návštěvnosti — jen se souhlasem</h2>
          <p>
            Používáme Google Analytics 4. Zajímá nás, které stránky lidé čtou a kudy na web
            přicházejí. Se souhlasem měříme také využití kontaktních tlačítek, jednotlivé
            kroky formuláře a potvrzené přijetí poptávky. Do Analytics neposíláme jména,
            kontakty, obsah zadání ani číslo poptávky.
          </p>
          <table>
            <thead>
              <tr>
                <th>Název</th>
                <th>K čemu</th>
                <th>Jak dlouho</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>_ga</td>
                <td>Rozliší jednotlivé návštěvníky.</td>
                <td>2 roky</td>
              </tr>
              <tr>
                <td>_ga_*</td>
                <td>Drží pohromadě jednu návštěvu.</td>
                <td>2 roky</td>
              </tr>
            </tbody>
          </table>
          <p>
            Data zpracovává Google Ireland Limited. Jak s nimi nakládá, popisuje ve svých{" "}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">
              <LinkLabel>zásadách ochrany soukromí</LinkLabel>
            </a>
            .
          </p>

          <h2>Mapa a videa výrobců</h2>
          <p>
            V kontaktech si můžete otevřít mapu Google. Na stránkách technologií si můžete pustit
            video výrobce z YouTube. Při načtení takové služby získá poskytovatel vaši IP adresu
            a může uložit vlastní cookies. Mapu a externí přehrávač načteme až s vaším svolením.
            Vlastní záběry tisku z dílny Visibly přehráváme přímo z našeho webu.
          </p>

          <h2>Kdo za tím stojí</h2>
          <p>
            Správcem je <strong>studio visibly s.r.o.</strong>, {ADDRESS_FULL}. S čímkoli k soukromí
            se ozvěte na <a href={EMAIL_HREF}>{EMAIL}</a> — odpovíme normálně, bez formulářů.
          </p>

          <p>
            <small>
              Stránka popisuje skutečný stav webu. Až přibude něco dalšího, co potřebuje souhlas,
              upravíme ji a lišta se zeptá znovu.
            </small>
          </p>
        </article>
      </section>
    </>
  );
}
