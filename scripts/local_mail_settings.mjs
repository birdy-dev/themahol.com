import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

export const webInboxPort = 1080;

const localHosts = new Set(["127.0.0.1", "localhost", "::1"]);

export function localMailSettings() {
  const envFile = fileURLToPath(new URL("../.env", import.meta.url));
  if (existsSync(envFile)) process.loadEnvFile(envFile);
  const settings = {
    SMTP_HOST: process.env.SMTP_HOST || "127.0.0.1",
    SMTP_PORT: process.env.SMTP_PORT || "1025",
    SMTP_SECURE: "false",
    MAIL_FROM: process.env.MAIL_FROM || "Mahol <hello@themahol.com>",
  };
  if (!localHosts.has(settings.SMTP_HOST))
    throw new Error(
      `SMTP_HOST is ${settings.SMTP_HOST}. Local email only runs against MailDev on this computer, so set SMTP_HOST=127.0.0.1 in .env.`,
    );
  return settings;
}
