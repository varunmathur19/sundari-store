import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const { name, email, subject, message } = await req.json();

    // Check for required environment variables
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS || !process.env.ADMIN_EMAIL) {
      console.error("Missing email configuration in .env.local");
      return NextResponse.json(
        { error: "Email service is not configured. Please add credentials to .env.local" },
        { status: 500 }
      );
    }

    // Create a transporter using SMTP
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_PORT === "465",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // 1. Email to Admin
    const adminMailOptions = {
      from: `"Shakumbhari Contact Form" <${process.env.SMTP_USER}>`,
      to: process.env.ADMIN_EMAIL,
      subject: `New Contact Form Submission: ${subject}`,
      html: `
        <div style="font-family: sans-serif; padding: 20px; color: #333;">
          <h2 style="color: #db2777;">New Inquiry from Shakumbhari Website</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Subject:</strong> ${subject}</p>
          <p><strong>Message:</strong></p>
          <p style="background: #f4f4f4; padding: 15px; border-left: 4px solid #db2777;">${message}</p>
        </div>
      `,
    };

    // 2. Confirmation Email to Client
    const clientMailOptions = {
      from: `"Shakumbhari Clothing" <${process.env.SMTP_USER}>`,
      to: email,
      subject: "We've received your message! - Shakumbhari Clothing",
      html: `
        <div style="font-family: sans-serif; padding: 20px; color: #333; line-height: 1.6;">
          <h2 style="color: #db2777;">Hello ${name},</h2>
          <p>Thank you for reaching out to Shakumbhari Clothing! We've received your message regarding "<strong>${subject}</strong>".</p>
          <p>Our team is already looking into your inquiry and we'll get back to you within 24-48 hours.</p>
          <p>In the meantime, feel free to browse our latest collections on our website.</p>
          <br />
          <p>Warm regards,</p>
          <p><strong>Team Shakumbhari</strong></p>
          <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
          <p style="font-size: 12px; color: #999;">This is an automated response. Please do not reply directly to this email.</p>
        </div>
      `,
    };

    // Send both emails
    await Promise.all([
      transporter.sendMail(adminMailOptions),
      transporter.sendMail(clientMailOptions),
    ]);

    return NextResponse.json({ message: "Emails sent successfully" }, { status: 200 });
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }
}
