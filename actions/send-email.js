"use server";

import { Resend } from "resend";

export async function sendEmail({ to, subject, react }) {
  const resend = new Resend(process.env.RESEND_API_KEY || "");

  try {
    const data = await resend.emails.send({
      from: process.env.EMAIL_FROM || "Finance App <onboarding@resend.dev>",
      to,
      subject,
      react,
      // Add reply-to for better deliverability
      replyTo: process.env.EMAIL_REPLY_TO,
    });

    return { success: true, data };
  } catch (error) {
    console.error("Failed to send email:", error);
    return { success: false, error };
  }
}
