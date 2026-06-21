import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const { name, email, cart, total } = await req.json();

    if (!process.env.SMTP_USER || !process.env.SMTP_PASS || !process.env.ADMIN_EMAIL) {
      return NextResponse.json({ error: "Email service not configured" }, { status: 500 });
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_PORT === "465",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const itemsHtml = cart.map((item: any) => `
      <tr style="border-bottom: 1px solid #eee;">
        <td style="padding: 10px; font-size: 14px;">${item.name}</td>
        <td style="padding: 10px; font-size: 14px; text-align: center;">${item.quantity}</td>
        <td style="padding: 10px; font-size: 14px; text-align: right;">₹${(item.price * item.quantity).toLocaleString('en-IN')}</td>
      </tr>
    `).join("");

    // 1. Email to Admin
    const adminMailOptions = {
      from: `"Shakumbhari Orders" <${process.env.SMTP_USER}>`,
      to: process.env.ADMIN_EMAIL,
      subject: `New Order Received from ${name}`,
      html: `
        <div style="font-family: sans-serif; padding: 20px; color: #333;">
          <h2 style="color: #db2777;">New Order Received!</h2>
          <p><strong>Customer:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
          <table style="width: 100%; border-collapse: collapse;">
            <thead>
              <tr style="background: #f9f9f9;">
                <th style="padding: 10px; text-align: left;">Product</th>
                <th style="padding: 10px; text-align: center;">Qty</th>
                <th style="padding: 10px; text-align: right;">Price</th>
              </tr>
            </thead>
            <tbody>
              ${itemsHtml}
            </tbody>
          </table>
          <div style="text-align: right; margin-top: 20px;">
            <p style="font-size: 18px; font-weight: bold;">Total: ₹${total.toLocaleString('en-IN')}</p>
          </div>
        </div>
      `,
    };

    // 2. Email to Client
    const clientMailOptions = {
      from: `"Shakumbhari Clothing" <${process.env.SMTP_USER}>`,
      to: email,
      subject: "Order Confirmation - Shakumbhari Clothing",
      html: `
        <div style="font-family: sans-serif; padding: 20px; color: #333; line-height: 1.6;">
          <h2 style="color: #db2777;">Thank you for your order, ${name}!</h2>
          <p>We've received your order and we're getting it ready for shipment.</p>
          <div style="background: #fff5f7; padding: 20px; border-radius: 10px; margin: 20px 0;">
            <h3 style="margin-top: 0;">Order Summary</h3>
            <table style="width: 100%; border-collapse: collapse;">
              ${itemsHtml}
            </table>
            <p style="text-align: right; font-weight: bold; font-size: 16px; margin-top: 15px;">
              Total Paid: ₹${total.toLocaleString('en-IN')}
            </p>
          </div>
          <p>We'll send you another email as soon as your items have shipped!</p>
          <br />
          <p>Stay elegant,</p>
          <p><strong>Team Shakumbhari</strong></p>
        </div>
      `,
    };

    await Promise.all([
      transporter.sendMail(adminMailOptions),
      transporter.sendMail(clientMailOptions),
    ]);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Order API Error:", error);
    return NextResponse.json({ error: "Failed to process order" }, { status: 500 });
  }
}
