import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promises as fs } from "node:fs";
import { randomUUID } from "node:crypto";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const distDir = path.join(projectRoot, "dist");
const dataDir = process.env.DATA_DIR ? path.resolve(process.env.DATA_DIR) : path.join(__dirname, "data");
const messagesFile = path.join(dataDir, "messages.json");
const PORT = Number(process.env.PORT) || 4000;

const app = express();
app.disable("x-powered-by");
app.set("trust proxy", 1);

/* ---------- Security headers ---------- */
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  next();
});

app.use(express.json({ limit: "16kb" }));

/* ---------- Contact message validation ---------- */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function clean(value) {
  return typeof value === "string" ? value.trim().replace(/\r\n/g, "\n") : "";
}

function validateBrief(body) {
  const errors = {};
  const name = clean(body.name);
  const email = clean(body.email);
  const company = clean(body.company);
  const message = clean(body.message);

  if (name.length < 2) {
    errors.name = "Enter your name so I know who I am replying to.";
  } else if (name.length > 80) {
    errors.name = "Keep your name under 80 characters.";
  }

  if (email.length === 0) {
    errors.email = "Enter your email so I can reply.";
  } else if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    errors.email = "That email address does not look right. Check it for typos.";
  }

  if (company.length > 80) {
    errors.company = "Keep the company or team name under 80 characters.";
  }

  if (message.length < 20) {
    errors.message = "Tell me a little about the role or project, at least 20 characters.";
  } else if (message.length > 3000) {
    errors.message = "Keep the message under 3000 characters.";
  }

  return { errors, data: { name, email, company, message } };
}

/* ---------- Simple in memory rate limit: 5 messages per 15 minutes per IP ---------- */
const WINDOW_MS = 15 * 60 * 1000;
const MAX_BRIEFS = 5;
const attempts = new Map();

function allowBrief(ip) {
  const now = Date.now();
  const recent = (attempts.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_BRIEFS) {
    attempts.set(ip, recent);
    return false;
  }
  recent.push(now);
  attempts.set(ip, recent);
  return true;
}

const cleanupTimer = setInterval(() => {
  const now = Date.now();
  for (const [ip, times] of attempts) {
    const recent = times.filter((t) => now - t < WINDOW_MS);
    if (recent.length > 0) attempts.set(ip, recent);
    else attempts.delete(ip);
  }
}, WINDOW_MS);
cleanupTimer.unref?.();

/* ---------- Storage: append briefs to a JSON file ---------- */
let writeQueue = Promise.resolve();

function saveBrief(entry) {
  const task = writeQueue.catch(() => {}).then(async () => {
    await fs.mkdir(dataDir, { recursive: true });
    let list = [];
    try {
      const raw = await fs.readFile(messagesFile, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) list = parsed;
    } catch (err) {
      if (err.code !== "ENOENT") throw err;
    }
    list.push(entry);
    await fs.writeFile(messagesFile, JSON.stringify(list, null, 2), "utf8");
  });
  writeQueue = task;
  return task;
}

/* ---------- Optional email delivery via Resend ---------- */
async function emailBrief(entry) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) return { sent: false, reason: "not-configured" };

  const from = process.env.CONTACT_FROM_EMAIL || "Portfolio message <onboarding@resend.dev>";
  const text = [
    `Name: ${entry.name}`,
    `Email: ${entry.email}`,
    `Company or team: ${entry.company || "Not shared"}`,
    `Received: ${entry.receivedAt}`,
    "",
    entry.message,
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: entry.email,
        subject: `New portfolio message from ${entry.name}`,
        text,
      }),
    });
    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      console.error("[contact] Resend rejected the message:", response.status, detail.slice(0, 300));
      return { sent: false, reason: "provider-error" };
    }
    return { sent: true };
  } catch (err) {
    console.error("[contact] Resend request failed:", err.message);
    return { sent: false, reason: "network-error" };
  }
}

/* ---------- API routes ---------- */
app.get("/api/health", (req, res) => {
  res.json({ ok: true, service: "portfolio-contact-api", time: new Date().toISOString() });
});

app.post("/api/contact", async (req, res) => {
  const body = req.body && typeof req.body === "object" ? req.body : {};

  // Honeypot field: real visitors never see or fill this input.
  if (clean(body.website).length > 0) {
    return res.status(200).json({ ok: true });
  }

  const { errors, data } = validateBrief(body);
  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ ok: false, error: "Some fields need attention.", errors });
  }

  const ip = req.ip || req.socket.remoteAddress || "unknown";
  if (!allowBrief(ip)) {
    return res.status(429).json({
      ok: false,
      error: "Too many messages from this connection. Try again in about 15 minutes, or email bashistarana2013@gmail.com directly.",
    });
  }

  const entry = {
    id: randomUUID(),
    receivedAt: new Date().toISOString(),
    name: data.name,
    email: data.email,
    company: data.company,
    message: data.message,
  };

  try {
    await saveBrief(entry);
  } catch (err) {
    console.error("[contact] Could not save the message:", err);
    return res.status(500).json({
      ok: false,
      error: "Your message could not be saved. Email bashistarana2013@gmail.com directly and I will pick it up there.",
    });
  }

  const delivery = await emailBrief(entry);

  return res.status(201).json({ ok: true, emailQueued: delivery.sent });
});

// Unknown API routes return JSON instead of the single page app.
app.use("/api", (req, res) => {
  res.status(404).json({ ok: false, error: "API route not found." });
});

/* ---------- Static site (after `npm run build`) ---------- */
const hasDist = await fs
  .access(path.join(distDir, "index.html"))
  .then(() => true)
  .catch(() => false);

if (hasDist) {
  app.use(
    express.static(distDir, {
      index: false,
      setHeaders(res, filePath) {
        if (filePath.includes(`${path.sep}assets${path.sep}`)) {
          res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
        }
      },
    })
  );

  // Page routes render the app so React Router can show the right view or 404.
  // Requests for missing files (with a file extension) fall through to a real 404.
  app.use((req, res, next) => {
    if (req.method !== "GET" && req.method !== "HEAD") return next();
    if (path.extname(req.path)) return next();
    res.setHeader("Cache-Control", "no-cache");
    return res.sendFile(path.join(distDir, "index.html"));
  });
} else {
  app.get("/", (req, res) => {
    res
      .type("text/plain")
      .send(
        `Portfolio API is running on port ${PORT}.\nRun "npm run build" and restart to serve the site here, or run "npm run dev" and open http://localhost:5173.`
      );
  });
}

/* ---------- 404 and error handlers ---------- */
app.use((req, res) => {
  res.status(404).json({ ok: false, error: "Not found." });
});

app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  if (err?.type === "entity.parse.failed" || err instanceof SyntaxError) {
    return res.status(400).json({ ok: false, error: "Request body must be valid JSON." });
  }
  if (err?.type === "entity.too.large") {
    return res.status(413).json({ ok: false, error: "That message is too large. Keep the message under 3000 characters." });
  }
  console.error("[server] Unexpected error:", err);
  return res.status(500).json({ ok: false, error: "Unexpected server error. Try again in a moment." });
});

app.listen(PORT, () => {
  const mode = hasDist ? "site and API" : "API only (run npm run build to serve the site here)";
  console.log(`Portfolio server listening on http://localhost:${PORT} — ${mode}`);
});
