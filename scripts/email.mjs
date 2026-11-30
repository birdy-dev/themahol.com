import { MailDev } from "maildev";
import { createMailer } from "../src/lib/mailer.ts";
import { localMailSettings, webInboxPort } from "./local_mail_settings.mjs";

const settings = localMailSettings();
const smtpPort = Number(settings.SMTP_PORT);
const maildev = new MailDev({
  smtp: smtpPort,
  ip: "127.0.0.1",
  web: webInboxPort,
  webIp: "127.0.0.1",
  silent: true,
});

try {
  await maildev.start();
  await createMailer(settings).verify();
} catch (error) {
  console.error(
    error.code === "EADDRINUSE"
      ? `Port ${smtpPort} or ${webInboxPort} is already in use. MailDev may already be running in another terminal.`
      : `Could not start local email: ${error.message}`,
  );
  await maildev.stop().catch(() => {});
  process.exit(1);
}

console.log(`Local email is running and Nodemailer is connected.
  SMTP server: 127.0.0.1:${smtpPort}
  Web inbox:   http://localhost:${webInboxPort}

Run pnpm send_email in another terminal to send a sample message. Press Ctrl+C to stop.`);

const stop = async () => {
  await maildev.stop();
  process.exit(0);
};
process.once("SIGINT", stop);
process.once("SIGTERM", stop);
