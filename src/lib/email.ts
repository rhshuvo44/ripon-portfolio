import nodemailer from "nodemailer";

interface SmtpConfig {
  host: string;
  port: number;
  user: string;
  pass: string;
  from: string;
}

export function getSmtpConfig(): SmtpConfig | null {
  const host = process.env.SMTP_HOST;
  const port = process.env.SMTP_PORT;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const from = process.env.SMTP_FROM;

  if (!host || !port || !user || !pass || !from) return null;

  return { host, port: Number(port), user, pass, from };
}

export function isSmtpConfigured(): boolean {
  return getSmtpConfig() !== null;
}

function createTransport(config: SmtpConfig) {
  return nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.port === 465,
    auth: {
      user: config.user,
      pass: config.pass,
    },
  });
}

export interface SendReplyOptions {
  to: string;
  subject: string;
  originalMessage: string;
  replyText: string;
}

export async function sendReply(options: SendReplyOptions): Promise<void> {
  const config = getSmtpConfig();
  if (!config) throw new Error("SMTP not configured");

  const transport = createTransport(config);

  const html = `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
      <p style="font-size: 14px; color: #555;">Hello,</p>
      <p style="font-size: 14px; color: #555;">${options.replyText.replace(/\n/g, "<br>")}</p>
      <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 24px 0;">
      <p style="font-size: 12px; color: #94a3b8;">Original message:</p>
      <blockquote style="font-size: 13px; color: #64748b; border-left: 3px solid #e2e8f0; padding-left: 12px; margin: 8px 0;">
        ${options.originalMessage.replace(/\n/g, "<br>")}
      </blockquote>
    </div>
  `;

  await transport.sendMail({
    from: config.from,
    to: options.to,
    subject: `Re: ${options.subject}`,
    html,
  });
}
