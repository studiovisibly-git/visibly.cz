import tls from "node:tls";
import MailComposer from "nodemailer/lib/mail-composer/index.js";
import SMTPConnection from "nodemailer/lib/smtp-connection/index.js";
import { VISIBLY_MAIL_FROM_NAME, VISIBLY_OFFICE_MAIL_FROM_NAME } from "./email-template.mjs";

const HOST = "smtp.seznam.cz";
const SMTP_UNCONFIRMED = "smtp_unconfirmed";

export { SMTP_UNCONFIRMED };

function connectTrustedSocket(signal) {
  return new Promise((resolve, reject) => {
    if (signal.aborted) {
      reject(new Error("SMTP connection timed out"));
      return;
    }

    // Let the runtime choose a reachable address for the hostname. Nodemailer's
    // custom DNS/IP selection may choose IPv6 even when the Worker cannot reach it.
    const socket = tls.connect({ host: HOST, port: 465, servername: HOST, rejectUnauthorized: true });

    function done(error) {
      socket.removeListener("secureConnect", onConnect);
      socket.removeListener("error", done);
      signal.removeEventListener("abort", onAbort);
      if (error) {
        socket.destroy();
        reject(error);
      } else {
        resolve(socket);
      }
    }

    function onConnect() {
      done(socket.authorized ? undefined : new Error("SMTP certificate not verified"));
    }

    function onAbort() {
      done(new Error("SMTP connection timed out"));
    }

    socket.on("error", () => {});
    socket.once("error", done);
    socket.once("secureConnect", onConnect);
    signal.addEventListener("abort", onAbort, { once: true });
  });
}

function command(connection, signal, run) {
  return new Promise((resolve, reject) => {
    function done(error, result) {
      connection.removeListener("error", done);
      connection.removeListener("end", aborted);
      signal.removeEventListener("abort", aborted);
      if (error) reject(error);
      else resolve(result);
    }

    function aborted() {
      done(new Error("SMTP connection ended or timed out"));
    }

    if (signal.aborted) {
      aborted();
      return;
    }
    connection.once("error", done);
    connection.once("end", aborted);
    signal.addEventListener("abort", aborted, { once: true });
    try {
      run(done);
    } catch (error) {
      done(error);
    }
  });
}

function smtpFailure(error, sendStarted) {
  const code = error?.responseCode;
  if (Number.isInteger(code) && code >= 400 && code < 600) {
    return { error: `smtp_${code}`, permanent: code >= 500 && code !== 503 };
  }
  return sendStarted
    ? { error: SMTP_UNCONFIRMED, uncertain: true, permanent: true }
    : { error: "smtp_setup_failed" };
}

export async function sendViaSeznam(env, row, message, markSending) {
  const user = env.LEADS_SMTP_USER;
  if (!user || !env.LEADS_SMTP_PASSWORD || !env.LEADS_OFFICE_EMAIL) return { error: "mail_not_configured" };
  const messageId = `<visibly-${row.kind}.${row.inquiry_id}@visibly.cz>`;
  const signal = AbortSignal.timeout(12000);
  let sendStarted = false;
  let connection;
  let socket;
  try {
    const senderName = row.kind === "office" ? VISIBLY_OFFICE_MAIL_FROM_NAME : VISIBLY_MAIL_FROM_NAME;
    const raw = await new MailComposer({
      from: { name: senderName, address: user },
      to: message.to,
      replyTo: message.reply_to,
      subject: message.subject,
      text: message.text,
      html: message.html,
      date: new Date(row.received_at),
      messageId,
      disableFileAccess: true,
      disableUrlAccess: true,
    }).compile().build();

    socket = await connectTrustedSocket(signal);
    connection = new SMTPConnection({
      connection: socket, secure: true, secured: true, name: "visibly.cz",
      greetingTimeout: 5000, socketTimeout: 12000,
    });
    // Absorb late idle errors outside the active command listener.
    connection.on("error", () => {});
    await command(connection, signal, (done) => connection.connect(done));
    await command(connection, signal, (done) => connection.login({ user, pass: env.LEADS_SMTP_PASSWORD }, done));
    if (signal.aborted || !await markSending()) return { error: "smtp_setup_failed" };
    if (signal.aborted) return { error: "smtp_setup_failed" };
    sendStarted = true;
    const sent = await command(connection, signal, (done) => {
      connection.send({ from: user, to: message.to }, raw, done);
    });
    if (sent?.accepted?.length === 1) return { providerId: messageId };
    return { error: SMTP_UNCONFIRMED, uncertain: true, permanent: true };
  } catch (error) {
    return smtpFailure(error, sendStarted);
  } finally {
    if (connection) connection.close();
    else socket?.destroy();
  }
}
