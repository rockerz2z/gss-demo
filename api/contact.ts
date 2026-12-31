import type { IncomingMessage, ServerResponse } from 'node:http';
import nodemailer from 'nodemailer';

interface ContactPayload {
  fullName?: string;
  company?: string;
  email?: string;
  phone?: string;
  propertyType?: string;
  services?: string[] | string;
  siteLocation?: string;
  message?: string;
  website?: string; // honeypot
  turnstileToken?: string;
}

interface TurnstileVerifyResponse {
  success: boolean;
  'error-codes'?: string[];
}

const ALLOWED_ORIGINS = new Set([
  'https://gss-demo.vercel.app',
  'https://www.gsssecurityindia.com',
  'https://gsssecurityindia.com',
  'http://localhost:5173',
  'http://127.0.0.1:4173',
]);

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sendJson(res: ServerResponse, status: number, body: Record<string, unknown>) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(body));
}

async function readBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let size = 0;
    req.on('data', (chunk: Buffer) => {
      size += chunk.length;
      if (size > 32 * 1024) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  const origin = req.headers.origin;
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== 'POST') {
    return sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
  }

  let data: ContactPayload;
  try {
    const raw = await readBody(req);
    data = JSON.parse(raw || '{}') as ContactPayload;
  } catch (err) {
    if (err instanceof Error && err.message === 'PAYLOAD_TOO_LARGE') {
      return sendJson(res, 413, { ok: false, error: 'Request payload too large.' });
    }
    return sendJson(res, 400, { ok: false, error: 'Invalid JSON request body.' });
  }

  // Honeypot spam trap: silently succeed for bots
  if (typeof data.website === 'string' && data.website.trim().length > 0) {
    return sendJson(res, 200, { ok: true, message: 'Enquiry received.' });
  }

  const fullName = String(data.fullName ?? '').trim().slice(0, 120);
  const company = String(data.company ?? '').trim().slice(0, 150) || 'Not specified';
  const email = String(data.email ?? '').trim().slice(0, 160);
  const phone = String(data.phone ?? '').trim().slice(0, 40);
  const propertyType = String(data.propertyType ?? '').trim().slice(0, 120);
  const siteLocation = String(data.siteLocation ?? '').trim().slice(0, 200);
  const message = String(data.message ?? '').trim().slice(0, 4000);
  const servicesArr = Array.isArray(data.services)
    ? data.services.map((s) => String(s).trim()).filter(Boolean).slice(0, 10)
    : typeof data.services === 'string' && data.services.trim()
      ? [data.services.trim().slice(0, 150)]
      : [];

  if (!fullName) return sendJson(res, 400, { ok: false, error: 'Full name is required.' });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return sendJson(res, 400, { ok: false, error: 'A valid email address is required.' });
  }
  if (phone.replace(/\D/g, '').length < 10) {
    return sendJson(res, 400, { ok: false, error: 'A valid 10-digit phone number is required.' });
  }
  if (!propertyType) return sendJson(res, 400, { ok: false, error: 'Property type is required.' });
  if (!siteLocation) return sendJson(res, 400, { ok: false, error: 'Site location is required.' });
  if (servicesArr.length === 0) {
    return sendJson(res, 400, { ok: false, error: 'Select at least one required service.' });
  }
  if (message.length < 10) {
    return sendJson(res, 400, { ok: false, error: 'Please include brief site details.' });
  }

  // Cloudflare Turnstile server-side verification
  const turnstileSecret = (process.env.TURNSTILE_SECRET_KEY ?? '').trim();
  const turnstileToken = String(data.turnstileToken ?? '').trim();
  if (!turnstileSecret) {
    return sendJson(res, 503, {
      ok: false,
      error: 'Security verification is not configured on the server yet.',
    });
  }
  if (!turnstileToken) {
    return sendJson(res, 400, {
      ok: false,
      error: 'Please complete the security verification check before submitting.',
    });
  }

  try {
    const forwarded = req.headers['x-forwarded-for'];
    const remoteIp = Array.isArray(forwarded)
      ? forwarded[0]
      : typeof forwarded === 'string'
        ? forwarded.split(',')[0].trim()
        : '';

    const verifyBody = new URLSearchParams({
      secret: turnstileSecret,
      response: turnstileToken,
    });
    if (remoteIp) verifyBody.set('remoteip', remoteIp);

    const verifyRes = await fetch(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: verifyBody.toString(),
      },
    );
    const verifyJson = (await verifyRes.json()) as TurnstileVerifyResponse;
    if (!verifyRes.ok || !verifyJson.success) {
      return sendJson(res, 403, {
        ok: false,
        error: 'Security verification failed or expired. Please try the check again.',
      });
    }
  } catch (err) {
    console.error('Turnstile verify failed:', err instanceof Error ? err.message : 'Unknown error');
    return sendJson(res, 502, {
      ok: false,
      error: 'Could not verify security check right now. Please try again or email GSS directly.',
    });
  }

  const smtpUser = (process.env.SMTP_USER ?? '').trim();
  const smtpPass = (process.env.SMTP_PASS ?? '').replace(/\s+/g, '');
  const smtpTo = (process.env.SMTP_TO ?? smtpUser).trim();

  if (!smtpUser || !smtpPass || !smtpTo) {
    return sendJson(res, 503, {
      ok: false,
      error: 'Email service is not configured on the server yet.',
    });
  }

  const servicesText = servicesArr.join(', ');
  const subject = `Site Assessment Enquiry — ${propertyType} (${siteLocation})`;

  const textBody = [
    'New Site Assessment Enquiry from GSS Website',
    '--------------------------------------------------',
    `Full Name: ${fullName}`,
    `Company / Organisation: ${company}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    `Property / Industry Type: ${propertyType}`,
    `Required Services: ${servicesText}`,
    `Site Location: ${siteLocation}`,
    '',
    'Message / Site Details:',
    message,
  ].join('\n');

  const htmlBody = `
    <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;border:1px solid #dfe6ef;border-radius:12px;overflow:hidden;color:#243447;">
      <div style="background:#041226;padding:20px 24px;border-bottom:3px solid #F0B32A;">
        <h2 style="margin:0;color:#ffffff;font-size:18px;">New Site Assessment Enquiry</h2>
        <p style="margin:4px 0 0;color:#F5C758;font-size:12px;letter-spacing:1px;">GSS SECURITY &amp; FACILITY MANAGEMENT SERVICES</p>
      </div>
      <div style="padding:24px;background:#ffffff;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          <tr><td style="padding:8px 0;font-weight:bold;width:190px;color:#032251;">Full Name</td><td style="padding:8px 0;">${escapeHtml(fullName)}</td></tr>
          <tr><td style="padding:8px 0;font-weight:bold;color:#032251;border-top:1px solid #eef2f6;">Company / RWA</td><td style="padding:8px 0;border-top:1px solid #eef2f6;">${escapeHtml(company)}</td></tr>
          <tr><td style="padding:8px 0;font-weight:bold;color:#032251;border-top:1px solid #eef2f6;">Email</td><td style="padding:8px 0;border-top:1px solid #eef2f6;">${escapeHtml(email)}</td></tr>
          <tr><td style="padding:8px 0;font-weight:bold;color:#032251;border-top:1px solid #eef2f6;">Phone</td><td style="padding:8px 0;border-top:1px solid #eef2f6;">${escapeHtml(phone)}</td></tr>
          <tr><td style="padding:8px 0;font-weight:bold;color:#032251;border-top:1px solid #eef2f6;">Property / Industry</td><td style="padding:8px 0;border-top:1px solid #eef2f6;">${escapeHtml(propertyType)}</td></tr>
          <tr><td style="padding:8px 0;font-weight:bold;color:#032251;border-top:1px solid #eef2f6;">Required Services</td><td style="padding:8px 0;border-top:1px solid #eef2f6;">${escapeHtml(servicesText)}</td></tr>
          <tr><td style="padding:8px 0;font-weight:bold;color:#032251;border-top:1px solid #eef2f6;">Site Location</td><td style="padding:8px 0;border-top:1px solid #eef2f6;">${escapeHtml(siteLocation)}</td></tr>
        </table>
        <div style="margin-top:18px;padding:14px 16px;background:#F6F8FB;border-radius:8px;border:1px solid #dfe6ef;">
          <p style="margin:0 0 6px;font-weight:bold;color:#032251;font-size:13px;">Message / Site Details</p>
          <p style="margin:0;white-space:pre-line;font-size:14px;line-height:1.5;">${escapeHtml(message)}</p>
        </div>
      </div>
      <div style="background:#F6F8FB;padding:12px 24px;font-size:11px;color:#4F6177;">
        Sent from www.gsssecurityindia.com contact form. Reply directly to reach the enquirer.
      </div>
    </div>
  `;

  try {
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: `"GSS Website Enquiries" <${smtpUser}>`,
      to: smtpTo,
      replyTo: `"${fullName.replace(/"/g, '')}" <${email}>`,
      subject,
      text: textBody,
      html: htmlBody,
    });

    return sendJson(res, 200, {
      ok: true,
      message: 'Thank you. Your site assessment enquiry has been emailed to GSS.',
    });
  } catch (err) {
    console.error('SMTP send failed:', err instanceof Error ? err.message : 'Unknown error');
    return sendJson(res, 502, {
      ok: false,
      error: 'Unable to send email right now. Please use the email client or call GSS directly.',
    });
  }
}
