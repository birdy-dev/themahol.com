import nodemailer from "nodemailer";

export type MailEnvironment = {
  SMTP_HOST?: string;
  SMTP_PORT?: string;
  SMTP_SECURE?: string;
  SMTP_USER?: string;
  SMTP_PASS?: string;
  MAIL_FROM?: string;
};

export type MailMessage = {
  to: string;
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
};

export function createMailer(env: MailEnvironment) {
  if (!env.SMTP_HOST || !env.MAIL_FROM) throw new Error("SMTP_HOST and MAIL_FROM are required.");
  const port = Number(env.SMTP_PORT || 587);
  const transport = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port,
    secure: env.SMTP_SECURE ? env.SMTP_SECURE === "true" : port === 465,
    auth: env.SMTP_USER ? { user: env.SMTP_USER, pass: env.SMTP_PASS } : undefined,
  });
  return {
    send: (message: MailMessage) => transport.sendMail({ from: env.MAIL_FROM, ...message }),
    verify: () => transport.verify(),
  };
}
