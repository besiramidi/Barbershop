export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, phone, reason, message } = req.body ?? {};
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  if (typeof message !== 'string' || message.length > 5000) {
    return res.status(400).json({ error: 'Invalid message' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || 'besiramidi0@gmail.com';
  const from = process.env.CONTACT_FROM_EMAIL || 'Best Barber <onboarding@resend.dev>';
  if (!apiKey) {
    return res.status(500).json({ error: 'Server not configured' });
  }

  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `[Best Barber] ${reason || 'Inquiry'} — ${name}`,
      text: `From: ${name} <${email}>\nPhone: ${phone || '-'}\nReason: ${reason || '-'}\n\n${message}`,
    }),
  });

  if (!r.ok) {
    const detail = await r.text();
    return res.status(502).json({ error: 'Send failed', detail });
  }
  return res.status(200).json({ ok: true });
}
