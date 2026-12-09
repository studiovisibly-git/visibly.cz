import { ADDRESS_CITY, ADDRESS_STREET, COMPANY_LEGAL, EMAIL, PHONE_DISPLAY, SITE_URL } from "../lib/site.ts";

const TEAM_NAME = "Tým Visibly";
export const VISIBLY_MAIL_FROM_NAME = `${TEAM_NAME} [visibly.cz]`;
export const VISIBLY_OFFICE_MAIL_FROM_NAME = "Poptávky [visibly.cz]";

const SIGNATURE_WEBSITE = new URL(SITE_URL).hostname;
const SIGNATURE_PHONE = `m: +420 ${PHONE_DISPLAY}`;
const SIGNATURE_ADDRESS = [TEAM_NAME, "", COMPANY_LEGAL, "-".repeat(23), ADDRESS_STREET, `746 01 ${ADDRESS_CITY}`];
const SIGNATURE_TYPE = "font-family:'Courier New',Courier,monospace;font-size:14px;line-height:21px;";

const HTML_ENTITIES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

function escapeHtml(text) {
  return text.replace(/[&<>"']/g, (character) => HTML_ENTITIES[character]);
}

export function customerConfirmation(reference) {
  const paragraphs = [
    "Dobrý den,",
    "děkujeme, že jste nám napsali. Podíváme se na vaše zadání a ozveme se vám s návrhem, jak dál.",
    "Máte po ruce fotku, rozměry nebo návrh? Klidně nám je pošlete v odpovědi.",
    `Číslo poptávky: ${reference}`,
    "Hezký den!",
  ];
  const signature = [
    ...SIGNATURE_ADDRESS, "", SIGNATURE_PHONE, `e: ${EMAIL}`, `w: ${SIGNATURE_WEBSITE}`,
  ];
  const linkStyle = `${SIGNATURE_TYPE}color:#005dcd;text-decoration:underline;`;
  const htmlSignature = [
    ...SIGNATURE_ADDRESS.map(escapeHtml), "", escapeHtml(SIGNATURE_PHONE),
    `e: <a href="mailto:${EMAIL}" style="${linkStyle}">${EMAIL}</a>`,
    `w: <a href="${SITE_URL}/" style="${linkStyle}">${SIGNATURE_WEBSITE}</a>`,
  ];
  const htmlParagraphs = paragraphs.map((paragraph) => (
    `<p style="margin:0 0 16px;">${escapeHtml(paragraph)}</p>`
  )).join("\n");

  return {
    subject: `Děkujeme za poptávku · ${reference}`,
    text: `${paragraphs.join("\n\n")}\n\n${signature.join("\n")}`,
    html: `<!doctype html>
<html lang="cs">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head>
<body style="margin:0;padding:0;background-color:#fff;color:#191919;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#fff;">
    <tr><td style="padding:20px;">
      <div style="max-width:680px;text-align:left;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:24px;">
        ${htmlParagraphs}
        <p style="margin:0;${SIGNATURE_TYPE}">${htmlSignature.join("<br>\n")}</p>
      </div>
    </td></tr>
  </table>
</body>
</html>`,
  };
}
