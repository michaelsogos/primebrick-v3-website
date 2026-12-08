/**
 * Investor email templates — magic-link email localized ×6 + lead
 * notification. Plain HTML tables-free markup, inline styles only
 * (email-client safe). All user-controlled strings are HTML-escaped.
 */

export type MailLang = 'en' | 'it' | 'de' | 'es' | 'pt' | 'fr';

interface MagicCopy {
  subject: string;
  heading: string;
  body: string;
  cta: string;
  expiry: string;
  ignore: string;
}

const MAGIC_COPY: Record<MailLang, MagicCopy> = {
  en: {
    subject: 'Your PrimeBrick investor materials access',
    heading: 'Your access to the investor materials',
    body: 'thank you for your interest in PrimeBrick. Use the button below to open the confidential investor library — one-pager, full thesis, business models and the funding math.',
    cta: 'Open the investor library',
    expiry: 'This link is personal and expires in 72 hours.',
    ignore: 'If you did not request this, you can ignore this email.',
  },
  it: {
    subject: 'Il tuo accesso ai materiali per investitori PrimeBrick',
    heading: 'Il tuo accesso ai materiali per investitori',
    body: 'grazie per il tuo interesse in PrimeBrick. Usa il pulsante qui sotto per aprire la libreria riservata per investitori — one-pager, tesi completa, modelli di business e la matematica del round.',
    cta: 'Apri la libreria investitori',
    expiry: 'Questo link è personale e scade tra 72 ore.',
    ignore: 'Se non hai fatto tu questa richiesta, puoi ignorare questa email.',
  },
  de: {
    subject: 'Ihr Zugang zu den PrimeBrick-Investorenmaterialien',
    heading: 'Ihr Zugang zu den Investorenmaterialien',
    body: 'vielen Dank für Ihr Interesse an PrimeBrick. Nutzen Sie die Schaltfläche unten, um die vertrauliche Investorenbibliothek zu öffnen — One-Pager, vollständige These, Geschäftsmodelle und die Finanzierungsmathematik.',
    cta: 'Investorenbibliothek öffnen',
    expiry: 'Dieser Link ist persönlich und läuft in 72 Stunden ab.',
    ignore: 'Wenn Sie dies nicht angefordert haben, können Sie diese E-Mail ignorieren.',
  },
  es: {
    subject: 'Tu acceso a los materiales para inversores de PrimeBrick',
    heading: 'Tu acceso a los materiales para inversores',
    body: 'gracias por tu interés en PrimeBrick. Usa el botón de abajo para abrir la biblioteca confidencial para inversores — one-pager, tesis completa, modelos de negocio y la matemática de la ronda.',
    cta: 'Abrir la biblioteca de inversores',
    expiry: 'Este enlace es personal y caduca en 72 horas.',
    ignore: 'Si no solicitaste esto, puedes ignorar este correo.',
  },
  pt: {
    subject: 'O seu acesso aos materiais para investidores PrimeBrick',
    heading: 'O seu acesso aos materiais para investidores',
    body: 'obrigado pelo seu interesse na PrimeBrick. Use o botão abaixo para abrir a biblioteca confidencial para investidores — one-pager, tese completa, modelos de negócio e a matemática da ronda.',
    cta: 'Abrir a biblioteca de investidores',
    expiry: 'Este link é pessoal e expira em 72 horas.',
    ignore: 'Se não foi você que pediu, pode ignorar este email.',
  },
  fr: {
    subject: 'Votre accès aux documents investisseurs PrimeBrick',
    heading: 'Votre accès aux documents investisseurs',
    body: 'merci de votre intérêt pour PrimeBrick. Utilisez le bouton ci-dessous pour ouvrir la bibliothèque confidentielle investisseurs — one-pager, thèse complète, modèles économiques et la mathématique de la levée.',
    cta: 'Ouvrir la bibliothèque investisseurs',
    expiry: 'Ce lien est personnel et expire dans 72 heures.',
    ignore: 'Si vous n\'êtes pas à l\'origine de cette demande, vous pouvez ignorer cet email.',
  },
};

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function renderMagicLinkEmail(lang: MailLang, link: string): { subject: string; html: string } {
  const copy = MAGIC_COPY[lang] ?? MAGIC_COPY.en;
  const safeLink = escapeHtml(link);
  const html = `<!doctype html>
<html><body style="margin:0;padding:0;background:#f8fafc;font-family:Arial,Helvetica,sans-serif;">
  <div style="max-width:560px;margin:0 auto;padding:32px 16px;">
    <div style="background:#0f172a;border-radius:12px;padding:32px;color:#e2e8f0;">
      <h1 style="margin:0 0 16px;font-size:20px;color:#38bdf8;">${escapeHtml(copy.heading)}</h1>
      <p style="margin:0 0 24px;font-size:14px;line-height:1.6;color:#cbd5e1;">${escapeHtml(copy.body)}</p>
      <p style="text-align:center;margin:0 0 24px;">
        <a href="${safeLink}" style="display:inline-block;background:#2563eb;color:#ffffff;text-decoration:none;font-size:14px;font-weight:bold;padding:12px 28px;border-radius:8px;">${escapeHtml(copy.cta)}</a>
      </p>
      <p style="margin:0 0 8px;font-size:12px;color:#94a3b8;">${escapeHtml(copy.expiry)}</p>
      <p style="margin:0;font-size:12px;color:#64748b;">${escapeHtml(copy.ignore)}</p>
    </div>
    <p style="margin:16px 0 0;font-size:11px;color:#94a3b8;text-align:center;">PrimeBrick — where business know-how becomes software assets</p>
  </div>
</body></html>`;
  return { subject: copy.subject, html };
}

export interface LeadInfo {
  email: string;
  name?: string;
  lang: string;
  when: string;
}

export function renderLeadNotification(lead: LeadInfo): { subject: string; html: string } {
  const rows = [
    ['Email', lead.email],
    ['Name', lead.name && lead.name.trim() ? lead.name.trim() : '(not provided)'],
    ['Language', lead.lang],
    ['When (UTC)', lead.when],
  ]
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 12px 6px 0;font-size:13px;color:#64748b;vertical-align:top;">${escapeHtml(k)}</td>` +
        `<td style="padding:6px 0;font-size:13px;color:#0f172a;">${escapeHtml(String(v))}</td></tr>`,
    )
    .join('\n');

  const html = `<!doctype html>
<html><body style="margin:0;padding:0;background:#f8fafc;font-family:Arial,Helvetica,sans-serif;">
  <div style="max-width:560px;margin:0 auto;padding:32px 16px;">
    <div style="background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;padding:24px;">
      <h1 style="margin:0 0 16px;font-size:17px;color:#0f172a;">New investor materials request</h1>
      <table style="border-collapse:collapse;">${rows}</table>
      <p style="margin:16px 0 0;font-size:12px;color:#64748b;">The access link has been sent automatically — a copy is in this inbox (BCC). Replies from the investor go to the sender address.</p>
    </div>
  </div>
</body></html>`;
  return { subject: `[investor lead] ${lead.email}`, html };
}
