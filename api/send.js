import { Resend } from 'resend';

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripHeaderBreaks(value) {
  return String(value ?? '').replace(/[\r\n]+/g, ' ').trim();
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'Email service is not configured on the server.' });
  }

  try {
    const rawBody = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    if (!rawBody || typeof rawBody !== 'object') {
      return res.status(400).json({ error: 'Invalid request payload.' });
    }

    const fullName = stripHeaderBreaks(rawBody.fullName);
    const email = stripHeaderBreaks(rawBody.email);
    const phone = String(rawBody.phone ?? '').trim();
    const company = String(rawBody.company ?? '').trim();
    const eventType = stripHeaderBreaks(rawBody.eventType);
    const eventDate = stripHeaderBreaks(rawBody.eventDate);
    const eventLocation = String(rawBody.eventLocation ?? '').trim();
    const guestCount = String(rawBody.guestCount ?? '').trim();
    const servicesRequired = Array.isArray(rawBody.servicesRequired)
      ? rawBody.servicesRequired.map((s) => String(s).trim()).filter(Boolean)
      : [];
    const rentalDetails = String(rawBody.rentalDetails ?? '').trim();
    const additionalInfo = String(rawBody.additionalInfo ?? '').trim();
    const referralSource = String(rawBody.referralSource ?? '').trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!fullName || !email || !emailRegex.test(email) || !eventType || !eventDate) {
      return res.status(400).json({
        error: 'Please provide your full name, a valid email address, event type, and proposed event date.',
      });
    }

    const resend = new Resend(apiKey);
    const servicesText = servicesRequired.length > 0 ? servicesRequired.join(', ') : 'None specified';

    const { data, error } = await resend.emails.send({
      from: 'Pinnacle Peak Events <onboarding@resend.dev>',
      to: ['obakaemma@gmail.com'],
      replyTo: email,
      subject: `New Event Booking Inquiry from ${fullName} (${eventType})`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #010719; max-width: 640px; margin: 0 auto; padding: 24px; background-color: #f4f7fb;">
          <div style="background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 28px;">
            <h1 style="font-size: 20px; margin: 0 0 6px; color: #020a57;">Pinnacle Peak Events — New Booking Submission</h1>
            <p style="margin: 0 0 24px; font-size: 14px; color: #5c6473;">A prospective client submitted the website booking form.</p>

            <h2 style="font-size: 14px; text-transform: uppercase; letter-spacing: 0.06em; color: #0452a4; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px; margin: 0 0 12px;">01. Client Information</h2>
            <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 22px;">
              <tr><td style="padding: 6px 0; color: #5c6473; width: 42%;">Full Name</td><td style="padding: 6px 0; font-weight: 600;">${escapeHtml(fullName)}</td></tr>
              <tr><td style="padding: 6px 0; color: #5c6473;">Email Address</td><td style="padding: 6px 0;">${escapeHtml(email)}</td></tr>
              <tr><td style="padding: 6px 0; color: #5c6473;">Phone / WhatsApp</td><td style="padding: 6px 0;">${escapeHtml(phone || 'Not provided')}</td></tr>
              <tr><td style="padding: 6px 0; color: #5c6473;">Company / Organisation</td><td style="padding: 6px 0;">${escapeHtml(company || 'Not applicable')}</td></tr>
            </table>

            <h2 style="font-size: 14px; text-transform: uppercase; letter-spacing: 0.06em; color: #0452a4; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px; margin: 0 0 12px;">02. Event Details</h2>
            <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 22px;">
              <tr><td style="padding: 6px 0; color: #5c6473; width: 42%;">Type of Event</td><td style="padding: 6px 0; font-weight: 600;">${escapeHtml(eventType)}</td></tr>
              <tr><td style="padding: 6px 0; color: #5c6473;">Proposed Event Date</td><td style="padding: 6px 0;">${escapeHtml(eventDate)}</td></tr>
              <tr><td style="padding: 6px 0; color: #5c6473;">Location of Event</td><td style="padding: 6px 0;">${escapeHtml(eventLocation || 'Not specified')}</td></tr>
              <tr><td style="padding: 6px 0; color: #5c6473;">Estimated Guests</td><td style="padding: 6px 0;">${escapeHtml(guestCount || 'Not specified')}</td></tr>
            </table>

            <h2 style="font-size: 14px; text-transform: uppercase; letter-spacing: 0.06em; color: #0452a4; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px; margin: 0 0 12px;">03. Service Required</h2>
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr><td style="padding: 6px 0; color: #5c6473; width: 42%; vertical-align: top;">Services Required</td><td style="padding: 6px 0; font-weight: 600;">${escapeHtml(servicesText)}</td></tr>
              <tr><td style="padding: 6px 0; color: #5c6473; vertical-align: top;">Rental Items &amp; Quantity</td><td style="padding: 6px 0; white-space: pre-wrap;">${escapeHtml(rentalDetails || 'None provided')}</td></tr>
              <tr><td style="padding: 6px 0; color: #5c6473; vertical-align: top;">Special Requests / Additional Info</td><td style="padding: 6px 0; white-space: pre-wrap;">${escapeHtml(additionalInfo || 'None provided')}</td></tr>
              <tr><td style="padding: 6px 0; color: #5c6473;">How They Heard About Us</td><td style="padding: 6px 0;">${escapeHtml(referralSource || 'Not specified')}</td></tr>
            </table>
          </div>
        </div>
      `,
    });

    if (error) {
      return res.status(400).json({ error: error.message || 'Failed to send booking request.' });
    }

    return res.status(200).json({ message: 'Email sent successfully!', data });
  } catch (err) {
    return res.status(500).json({ error: 'Internal server error' });
  }
}