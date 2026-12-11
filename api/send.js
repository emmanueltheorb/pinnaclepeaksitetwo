import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { name, email, message } = req.body;

    const { data, error } = await resend.emails.send({
      from: 'Website Form <onboarding@resend.dev>',
      to: ['obakaemma@gmail.com'],
      replyTo: email,
      subject: `New Form Submission from ${name}`,
      html: `
        <h2>New Website Inquiry</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    });

    if (error) {
      return res.status(400).json({ error });
    }

    return res.status(200).json({ message: 'Email sent successfully!', data });
  } catch (err) {
    return res.status(500).json({ error: 'Internal server error' });
  }
}