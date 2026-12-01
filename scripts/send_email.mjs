import { createMailer } from "../src/lib/mailer.ts";
import { localMailSettings, webInboxPort } from "./local_mail_settings.mjs";

const settings = localMailSettings();
const message = {
  to: "test@example.com",
  subject: "Sample message from Mahol",
  text: "This is a sample message sent through the local Nodemailer setup.",
  html: "<p>This is a sample message sent through the local <strong>Nodemailer</strong> setup.</p>",
};

try {
  const info = await createMailer(settings).send(message);
  console.log(`Sent "${message.subject}" to ${message.to} (${info.response}).
Open http://localhost:${webInboxPort} to read it.`);
} catch (error) {
  console.error(
    error.code === "ESOCKET"
      ? `Could not reach MailDev at ${settings.SMTP_HOST}:${settings.SMTP_PORT}. Start it with pnpm email in another terminal first.`
      : `Could not send the sample message: ${error.message}`,
  );
  process.exitCode = 1;
}
