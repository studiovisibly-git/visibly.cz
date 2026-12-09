import { bindings, defineConfig, triggers } from "cf/config";
import { VISIBLY_MAIL_FROM_NAME, VISIBLY_OFFICE_MAIL_FROM_NAME } from "./email-template.mjs";

export default defineConfig(({ mode }) => {
  const preview = mode === "staging";
  const testAddress = "studiovisibly@gmail.com";
  const officeAddress = "chci@visibly.cz";
  const database = process.env.VISIBLY_LEADS_D1_ID;
  const mailTransport = process.env.VISIBLY_LEADS_MAIL_TRANSPORT || (preview ? "off" : "seznam");
  const sender = process.env.VISIBLY_LEADS_SMTP_USER || officeAddress;
  const fromAddress = mailTransport === "resend" ? "poptavky@potvrzeni.visibly.cz" : sender;
  const name = preview ? "visibly-web-inquiries-preview" : "visibly-web-inquiries";

  if (!["off", "seznam", "resend"].includes(mailTransport)) {
    throw new Error("VISIBLY_LEADS_MAIL_TRANSPORT must be off, seznam or resend");
  }

  return {
    worker: {
      name,
      entrypoint: "./index.mjs",
      compatibilityDate: "2026-12-08",
      env: {
        DB: bindings.d1(database ? { id: database } : { name, jurisdiction: "eu" }),
        LEADS_READ_TOKEN: bindings.secret(),
        LEADS_WRITE_TOKEN: bindings.secret(),
        LEADS_MAIL_TRANSPORT: bindings.text(mailTransport),
        LEADS_TEST_RECIPIENT: preview ? bindings.text(testAddress) : undefined,
        LEADS_SMTP_USER: mailTransport === "seznam" ? bindings.text(sender) : undefined,
        LEADS_SMTP_PASSWORD: mailTransport === "seznam" ? bindings.secret() : undefined,
        RESEND_API_KEY: mailTransport === "resend" ? bindings.secret() : undefined,
        LEADS_MAIL_FROM: bindings.text(`"${VISIBLY_MAIL_FROM_NAME}" <${fromAddress}>`),
        LEADS_OFFICE_MAIL_FROM: bindings.text(`"${VISIBLY_OFFICE_MAIL_FROM_NAME}" <${fromAddress}>`),
        LEADS_OFFICE_EMAIL: bindings.text(preview ? testAddress : officeAddress),
      },
      triggers: mailTransport === "off" ? [] : [triggers.scheduled({ schedule: "*/2 * * * *" })],
    },
  };
});
