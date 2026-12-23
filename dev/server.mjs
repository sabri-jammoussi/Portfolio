// Local preview: the static site plus /api/contact, as on Vercel. Run with: npm run dev
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { POST } from "../api/contact.js";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const PORT = Number(process.env.PORT || 4321);
const TYPES = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jfif": "image/jpeg",
  ".pdf": "application/pdf", ".mp4": "video/mp4", ".woff": "font/woff", ".woff2": "font/woff2",
};

const contact = async (req, res) => {
  if (req.method !== "POST") return res.writeHead(405).end();
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const answer = await POST(new Request(`http://localhost:${PORT}${req.url}`, {
    method: "POST", headers: req.headers, body: Buffer.concat(chunks),
  }));
  res.writeHead(answer.status, { "Content-Type": "application/json" }).end(await answer.text());
};

const file = async (path, res) => {
  // Only the page and its assets: .env and the source files must never be served.
  const relative = normalize(path === "/" ? "index.html" : path.slice(1));
  if (relative !== "index.html" && !relative.startsWith(`assets${sep}`)) return res.writeHead(404).end("Not found");
  try {
    const content = await readFile(join(ROOT, relative));
    const type = TYPES[extname(relative).toLowerCase()] || "application/octet-stream";
    res.writeHead(200, { "Content-Type": type, "Cache-Control": "no-cache" }).end(content);
  } catch { res.writeHead(404).end("Not found"); }
};

createServer(async (req, res) => {
  try {
    const path = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    await (path === "/api/contact" ? contact(req, res) : file(path, res));
  } catch (err) {
    console.error(err);
    if (!res.headersSent) res.writeHead(500);
    res.end();
  }
}).listen(PORT, "localhost", () => console.log(`http://localhost:${PORT}`));
