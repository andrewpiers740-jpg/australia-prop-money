import nodemailer, { type Transporter } from 'nodemailer';
import { SITE } from '@/src/config/site';

interface SendMailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
  replyTo?: string;
}

interface SendMailResult {
  sent: boolean;
  messageId?: string;
  error?: string;
  unconfigured?: boolean;
}

let transporter: Transporter | null = null;

function getTransporter(): Transporter | null {
  if (transporter) return transporter;

  const host = process.env.SMTP_HOST;
  const port = process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT, 10) : 587;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS || process.env.SMTP_PASSWORD;

  if (!host || !user || !pass) {
    return null;
  }

  transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: {
      user,
      pass,
    },
  });

  return transporter;
}

/**
 * Lazy singleton email dispatcher.
 * NEVER crashes if credentials are not configured.
 * Returns { sent: false, unconfigured: true } gracefully.
 */
export async function sendEmail({ to, subject, html, text, replyTo }: SendMailOptions): Promise<SendMailResult> {
  const mailer = getTransporter();
  const from = process.env.SMTP_FROM || `"${SITE.name}" <${SITE.contact.ordersEmail}>`;

  if (!mailer) {
    console.warn(`[Mailer] SMTP credentials not configured (SMTP_HOST/USER/PASS missing). Email to ${to} was queued in store only.`);
    return {
      sent: false,
      unconfigured: true,
      error: 'SMTP credentials pending configuration.',
    };
  }

  try {
    const info = await mailer.sendMail({
      from,
      to,
      subject,
      html,
      text: text || html.replace(/<[^>]*>?/gm, ''),
      replyTo: replyTo || SITE.contact.email,
    });

    return {
      sent: true,
      messageId: info.messageId,
    };
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : String(err);
    console.error('[Mailer] Error dispatching email:', errorMessage);
    return {
      sent: false,
      error: errorMessage,
    };
  }
}
