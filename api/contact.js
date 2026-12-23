// Contact form endpoint: POST /api/contact (Vercel Function).
// Sends the visitor's message to CONTACT_TO through SMTP. Settings: see .env.example.
import nodemailer from "nodemailer";

const LIMITS = { name: 100, email: 254, subject: 150, message: 5000 };
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

// Best effort only: each server instance keeps its own counters.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map();
const tooMany = (ip) => {
  const now = Date.now();
  for (const [key, hit] of hits) if (now - hit.start > WINDOW_MS) hits.delete(key);
  const hit = hits.get(ip) || { start: now, count: 0 };
  hit.count += 1;
  hits.set(ip, hit);
  return hit.count > MAX_PER_WINDOW;
};

const reply = (status, message) => Response.json({ success: status === 200, message }, { status });

export async function POST(request) {
  // JSON only: a browser will not send it from another site without a CORS approval we never give.
  if (!request.headers.get("content-type")?.includes("application/json")) return reply(415, "JSON expected");

  let data;
  try { data = await request.json(); } catch { return reply(400, "Invalid JSON"); }
  if (!data || typeof data !== "object") return reply(400, "Invalid JSON");

  // Honeypot ticked: answer as if it worked, send nothing.
  if (data.botcheck) return reply(200, "Sent");

  const fields = {};
  for (const [key, max] of Object.entries(LIMITS)) {
    const value = typeof data[key] === "string" ? data[key].trim() : "";
    if (!value || value.length > max) return reply(400, `Invalid field: ${key}`);
    // Line breaks belong in the message only, never in an email header.
    fields[key] = key === "message" ? value : value.replace(/[\r\n]+/g, " ");
  }
  if (!EMAIL.test(fields.email)) return reply(400, "Invalid field: email");

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (tooMany(ip)) return reply(429, "Too many messages, try again later");

  const { SMTP_USER, SMTP_PASS, SMTP_HOST = "smtp.gmail.com", SMTP_PORT = "465", CONTACT_TO = SMTP_USER } = process.env;
  if (!SMTP_USER || !SMTP_PASS) {
    console.error("Contact form: SMTP_USER or SMTP_PASS is not set");
    return reply(500, "Email is not configured");
  }

  const port = Number(SMTP_PORT);
  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    requireTLS: port !== 465, // never send the password in clear
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  try {
    await transport.sendMail({
      // The mailbox itself must be the sender; replying goes to the visitor.
      from: { name: `${fields.name} (portfolio)`, address: SMTP_USER },
      to: CONTACT_TO,
      replyTo: { name: fields.name, address: fields.email },
      subject: `[Portfolio] ${fields.subject}`,
      text: `${fields.message}\n\n--\n${fields.name}\n${fields.email}`,
      signal: AbortSignal.timeout(12000), // answer before the page gives up (15 s)
    });
    return reply(200, "Sent");
  } catch (err) {
    console.error("Contact form: sending failed:", err.code, err.responseCode || "", err.message);
    return reply(502, "Sending failed");
  }
}
