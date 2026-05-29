// src/pages/api/contact.json.ts
import type { APIRoute } from 'astro';
import { Resend } from 'resend';

// Initialize Resend with your environment variable
const resend = new Resend(import.meta.env.RESEND_API_KEY);

export const POST: APIRoute = async ({ request }) => {
  const data = await request.formData();
  
  // Extracting the new fields
  const name = data.get('name');
  const email = data.get('email');
  const subject = data.get('subject');
  const message = data.get('message');

  // Basic validation to ensure all fields are present
  if (!name || !email || !subject || !message) {
    return new Response(JSON.stringify({ error: 'Missing required fields' }), { status: 400 });
  }

  // Send the email
  try {
    await resend.emails.send({
      from: 'Website <onboarding@resend.dev>', // Keep your verified sender
      to: 'rohanapandit1506@gmail.com',
      // Using the user-provided subject, with a fallback if needed
      subject: `[Website Message] ${name} just sent you a message: ${subject.toString()}`,
      // Formatting the body to include the sender's details
      text: `Message:\n${message.toString()}\n\nEmail: ${email}`,
    });
    
    return new Response(JSON.stringify({ message: 'Success!' }), { status: 200 });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: 'Failed to send' }), { status: 500 });
  }
};