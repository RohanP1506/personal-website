// src/pages/api/contact.json.ts
import type { APIRoute } from 'astro';
import { Resend } from 'resend';

// Initialize Resend with your environment variable
const resend = new Resend(import.meta.env.RESEND_API_KEY);

export const POST: APIRoute = async ({ request }) => {
  const data = await request.formData();
  const email = data.get('email');
  const message = data.get('message');

  // Basic validation
  if (!email || !message) {
    return new Response(JSON.stringify({ error: 'Missing fields' }), { status: 400 });
  }

  // Send the email
  try {
    await resend.emails.send({
      from: 'Portfolio <onboarding@resend.dev>', // Must be a verified domain/email
      to: 'rohanapandit1506@gmail.com',
      subject: `New Message from ${email}`,
      text: message.toString(),
    });
    return new Response(JSON.stringify({ message: 'Success!' }), { status: 200 });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: 'Failed to send' }), { status: 500 });
  }
};