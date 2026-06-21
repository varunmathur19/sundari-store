import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { promises as fs } from "fs";
import path from "path";

const IS_VERCEL = process.env.VERCEL === "1";
const SUBSCRIBERS_FILE = IS_VERCEL
  ? "/tmp/newsletter-subscribers.txt"
  : path.join(process.cwd(), "data", "newsletter-subscribers.txt");

export async function GET(req: Request) {
  // Security: only allow requests with the correct CRON_SECRET header
  const authHeader = req.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!process.env.SMTP_USER || !process.env.SMTP_PASS || !process.env.ADMIN_EMAIL) {
    return NextResponse.json({ error: "Email not configured" }, { status: 500 });
  }

  // Read subscriber list
  let rawContent = "";
  let subscribers: string[] = [];
  try {
    rawContent = await fs.readFile(SUBSCRIBERS_FILE, "utf8");
    subscribers = rawContent
      .split("\n")
      .map(line => line.trim())
      .filter(Boolean);
  } catch (_) {
    subscribers = [];
  }

  const count = subscribers.length;
  const reportDate = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });

  // Build HTML table of subscribers
  const rows = subscribers.map((line, i) => {
    const [email, ...rest] = line.split(" | ");
    const meta = rest.join(" | ");
    return `
      <tr style="background: ${i % 2 === 0 ? "#fff" : "#fdf8fa"};">
        <td style="padding: 10px 14px; font-size: 13px; color: #333;">${i + 1}</td>
        <td style="padding: 10px 14px; font-size: 13px; color: #333;">${email}</td>
        <td style="padding: 10px 14px; font-size: 12px; color: #888;">${meta}</td>
      </tr>`;
  }).join("");

  const html = `
    <div style="font-family: sans-serif; max-width: 700px; margin: 0 auto; color: #1a1a1a;">
      <div style="background: #1a1a1a; padding: 28px 32px;">
        <h1 style="margin: 0; color: #fff; font-size: 20px; letter-spacing: 3px;">SHAKUMBHARI</h1>
        <p style="margin: 4px 0 0; color: #db2777; font-size: 10px; letter-spacing: 4px; text-transform: uppercase;">Daily Newsletter Report</p>
      </div>

      <div style="padding: 28px 32px; background: #fff5f7; border-bottom: 1px solid #f3d1dc;">
        <h2 style="margin: 0 0 4px; font-size: 18px; color: #1a1a1a;">Subscriber Report</h2>
        <p style="margin: 0; color: #888; font-size: 13px;">Generated: ${reportDate} IST</p>
      </div>

      <div style="padding: 24px 32px; background: #fff;">
        <div style="display: flex; gap: 24px; margin-bottom: 28px;">
          <div style="background: #fff5f7; border: 1px solid #f3d1dc; padding: 20px 28px; border-radius: 8px; text-align: center; flex: 1;">
            <div style="font-size: 32px; font-weight: 700; color: #db2777;">${count}</div>
            <div style="font-size: 11px; letter-spacing: 2px; color: #888; text-transform: uppercase; margin-top: 4px;">Total Subscribers</div>
          </div>
        </div>

        ${count > 0 ? `
        <table style="width: 100%; border-collapse: collapse; border: 1px solid #f3d1dc;">
          <thead>
            <tr style="background: #1a1a1a;">
              <th style="padding: 10px 14px; text-align: left; color: #fff; font-size: 11px; letter-spacing: 2px; width: 40px;">#</th>
              <th style="padding: 10px 14px; text-align: left; color: #fff; font-size: 11px; letter-spacing: 2px;">Email</th>
              <th style="padding: 10px 14px; text-align: left; color: #fff; font-size: 11px; letter-spacing: 2px;">Details</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
        ` : `<p style="color: #888; text-align: center; padding: 40px 0;">No subscribers yet.</p>`}
      </div>

      <div style="padding: 20px 32px; background: #f9f9f9; border-top: 1px solid #eee; text-align: center;">
        <p style="margin: 0; font-size: 11px; color: #aaa; letter-spacing: 1px;">
          Shakumbhari &nbsp;·&nbsp; Automated Daily Report &nbsp;·&nbsp; 11:00 PM IST
        </p>
      </div>
    </div>
  `;

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_PORT === "465",
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });

  await transporter.sendMail({
    from: `"Shakumbhari System" <${process.env.SMTP_USER}>`,
    to: process.env.ADMIN_EMAIL,
    subject: `📋 Daily Subscriber Report — ${count} subscribers | ${reportDate}`,
    html,
    // Also attach raw text file as attachment
    attachments: count > 0 ? [{
      filename: `shakumbhari-subscribers-${new Date().toISOString().split("T")[0]}.txt`,
      content: rawContent,
      contentType: "text/plain",
    }] : [],
  });

  return NextResponse.json({
    success: true,
    subscriberCount: count,
    sentTo: process.env.ADMIN_EMAIL,
  });
}
