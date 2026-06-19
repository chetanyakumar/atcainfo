/**
 * Form submission helpers — frontend stubs ready for backend integration.
 */

export interface ContactFormPayload {
  name: string;
  email: string;
  phone: string;
  message: string;
}

/**
 * TODO: Connect to email/API backend (Resend, SendGrid, Nodemailer, or Google Apps Script).
 * Example: POST to `/api/contact` or external webhook with ContactFormPayload.
 */
export async function submitContactForm(data: ContactFormPayload): Promise<void> {
  // Replace simulation with real API call:
  // const res = await fetch("/api/contact", { method: "POST", body: JSON.stringify(data) });
  // if (!res.ok) throw new Error("Failed to send message");
  void data;
  await new Promise((resolve) => setTimeout(resolve, 800));
}

/**
 * TODO: Connect to newsletter provider (Mailchimp, ConvertKit, Brevo, etc.).
 * Example: POST to `/api/newsletter` with { email }.
 */
export async function submitNewsletter(email: string): Promise<void> {
  // Replace simulation with real API call:
  // const res = await fetch("/api/newsletter", { method: "POST", body: JSON.stringify({ email }) });
  // if (!res.ok) throw new Error("Failed to subscribe");
  void email;
  await new Promise((resolve) => setTimeout(resolve, 600));
}
