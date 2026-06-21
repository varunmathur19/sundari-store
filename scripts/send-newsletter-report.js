#!/usr/bin/env node
/**
 * Shakumbhari — Daily Newsletter Report Sender
 * Run via PM2 cron or system cron at 11 PM IST daily.
 *
 * System cron (add via `crontab -e`):
 *   30 17 * * * node /path/to/shakumbhari/scripts/send-newsletter-report.js
 *
 * Or trigger manually:
 *   node scripts/send-newsletter-report.js
 */

const https = require("https");
const http = require("http");

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const CRON_SECRET = process.env.CRON_SECRET;

if (!CRON_SECRET) {
  console.error("❌ CRON_SECRET env variable is not set.");
  process.exit(1);
}

const url = new URL("/api/cron/newsletter-report", SITE_URL);
const lib = url.protocol === "https:" ? https : http;

const options = {
  hostname: url.hostname,
  port: url.port || (url.protocol === "https:" ? 443 : 80),
  path: url.pathname,
  method: "GET",
  headers: {
    Authorization: `Bearer ${CRON_SECRET}`,
    "Content-Type": "application/json",
  },
};

console.log(`[${new Date().toISOString()}] Triggering newsletter report...`);

const req = lib.request(options, (res) => {
  let body = "";
  res.on("data", (chunk) => (body += chunk));
  res.on("end", () => {
    try {
      const data = JSON.parse(body);
      if (data.success) {
        console.log(`✅ Report sent! ${data.subscriberCount} subscribers → ${data.sentTo}`);
      } else {
        console.error("❌ API error:", data.error || body);
      }
    } catch {
      console.error("❌ Unexpected response:", body);
    }
  });
});

req.on("error", (err) => {
  console.error("❌ Request failed:", err.message);
});

req.end();
