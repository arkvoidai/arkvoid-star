const ALLOWED_ROLES = new Set([
  'Player',
  'Builder',
  'Researcher',
  'Investor',
  'Co-founder',
]);

const EMAIL_RE = /^[^\s@<>()[\]\\,;:\s@"]+@(?:[A-Za-z0-9-]+\.)+[A-Za-z]{2,63}$/;

interface VercelLikeRequest {
  method?: string;
  body?: unknown;
  headers?: Record<string, string | string[] | undefined>;
}

interface VercelLikeResponse {
  status: (code: number) => VercelLikeResponse;
  setHeader: (name: string, value: string) => void;
  json: (body: unknown) => void;
  end: (body?: string) => void;
}

interface WaitlistPayload {
  email?: unknown;
  role?: unknown;
  note?: unknown;
  website?: unknown;
}

declare const process: { env?: Record<string, string | undefined> } | undefined;

function getEnvVar(name: string): string {
  const value = typeof process !== 'undefined' ? process?.env?.[name] : undefined;
  return typeof value === 'string' ? value.trim() : '';
}

function parsePayload(rawBody: unknown): WaitlistPayload | null {
  if (!rawBody) return null;
  if (typeof rawBody === 'string') {
    if (rawBody.length > 4096) return null;
    try {
      const parsed = JSON.parse(rawBody);
      return typeof parsed === 'object' && parsed !== null ? (parsed as WaitlistPayload) : null;
    } catch {
      return null;
    }
  }
  if (typeof rawBody === 'object') {
    return rawBody as WaitlistPayload;
  }
  return null;
}

export default async function handler(req: VercelLikeRequest, res: VercelLikeResponse) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({
      ok: false,
      code: 'METHOD_NOT_ALLOWED',
      message: 'Method not allowed. Use POST.',
    });
    return;
  }

  const payload = parsePayload(req.body);
  if (!payload) {
    res.status(400).json({
      ok: false,
      code: 'INVALID_BODY',
      message: 'Request body must be valid JSON.',
    });
    return;
  }

  // Honeypot trap: bots filling hidden "website" receive a quiet 200 without forwarding
  const honeypot = typeof payload.website === 'string' ? payload.website.trim() : '';
  if (honeypot.length > 0) {
    res.status(200).json({ ok: true, filtered: true });
    return;
  }

  const email = typeof payload.email === 'string' ? payload.email.trim() : '';
  if (!email || email.length > 254 || /[\r\n]/.test(email) || !EMAIL_RE.test(email)) {
    res.status(400).json({
      ok: false,
      code: 'INVALID_EMAIL',
      message: 'Please provide a valid email address.',
    });
    return;
  }

  const role = typeof payload.role === 'string' ? payload.role.trim() : '';
  if (!ALLOWED_ROLES.has(role)) {
    res.status(400).json({
      ok: false,
      code: 'INVALID_ROLE',
      message: 'Please choose one of the listed roles.',
    });
    return;
  }

  const rawNote = typeof payload.note === 'string' ? payload.note.trim() : '';
  const note = rawNote.slice(0, 500);

  const resendApiKey = getEnvVar('RESEND_API_KEY');
  const toEmail = getEnvVar('TO_EMAIL');

  if (!resendApiKey || !toEmail) {
    res.status(503).json({
      ok: false,
      code: 'WAITLIST_ENV_MISSING',
      message:
        'Waitlist email forwarding is not configured yet (RESEND_API_KEY / TO_EMAIL missing). Please use direct email fallback.',
    });
    return;
  }

  const fromEmail = getEnvVar('RESEND_FROM_EMAIL') || 'Arkvoid Waitlist <onboarding@resend.dev>';

  const textBody = [
    'New Arkvoid waitlist request',
    `Role: ${role}`,
    `Email: ${email}`,
    note ? `Note:\n${note}` : 'Note: (none)',
    `Timestamp: ${new Date().toISOString()}`,
  ].join('\n\n');

  try {
    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `Arkvoid Waitlist — ${role}`,
        text: textBody,
      }),
    });

    if (!resendRes.ok) {
      res.status(502).json({
        ok: false,
        code: 'UPSTREAM_RELAY_ERROR',
        message: 'Waitlist relay rejected the request. Please use the direct email option.',
      });
      return;
    }

    res.status(200).json({
      ok: true,
      delivered: true,
    });
  } catch {
    res.status(502).json({
      ok: false,
      code: 'RELAY_UNREACHABLE',
      message: 'Could not reach email relay right now. Please use the direct email option.',
    });
  }
}
