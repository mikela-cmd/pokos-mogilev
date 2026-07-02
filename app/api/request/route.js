import { NextResponse } from "next/server";
import crypto from "crypto";

const RATE_WINDOW_MS = 60_000;
const RATE_MAX = 3;

function getRateStore() {
  if (!globalThis.__grassRate) globalThis.__grassRate = new Map();
  return globalThis.__grassRate;
}

function getClientIp(req) {
  const xf = req.headers.get("x-forwarded-for");
  if (xf) return xf.split(",")[0].trim();
  const xr = req.headers.get("x-real-ip");
  if (xr) return xr.trim();
  return "unknown";
}

function normalizeText(s, maxLen) {
  const str = String(s || "").replace(/\s+/g, " ").trim();
  if (str.length > maxLen) return str.slice(0, maxLen);
  return str;
}

function normalizePhone(phone) {
  const p = String(phone || "").trim();
  if (!p) return null;
  const digits = p.replace(/\D/g, "");

  if (digits.startsWith("80") && digits.length === 11) return `+375${digits.slice(2)}`;
  if (digits.startsWith("375") && digits.length === 12) return `+375${digits.slice(3)}`;

  const cleaned = p.replace(/[^\d+]/g, "");
  if (cleaned.length < 7 || cleaned.length > 18) return null;
  return cleaned;
}

function rateLimitOk(ip) {
  const store = getRateStore();
  const now = Date.now();
  const prev = store.get(ip);
  const next = Array.isArray(prev) ? prev.filter((t) => now - t < RATE_WINDOW_MS) : [];
  if (next.length >= RATE_MAX) {
    store.set(ip, next);
    return false;
  }
  next.push(now);
  store.set(ip, next);
  return true;
}

function buildMessage({ name, phone, area, height }) {
  const id = crypto.randomBytes(4).toString("hex");
  const dt = new Date().toLocaleString("ru-RU");
  const lines = [`🌿 Новая заявка #${id}`, `Время: ${dt}`, `Имя: ${name}`, `Телефон: ${phone}`];
  if (area) lines.push(`Город/район: ${area}`);
  if (height) lines.push(`Высота травы: ${height}`);
  return lines.join("\n");
}

async function getChatIdsFromUpdates(token) {
  const res = await fetch(`https://api.telegram.org/bot${token}/getUpdates`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      limit: 100,
      allowed_updates: ["message", "channel_post"]
    })
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.ok || !Array.isArray(data?.result)) return [];

  const ids = [];
  for (const u of data.result) {
    const chatId = u?.message?.chat?.id ?? u?.channel_post?.chat?.id;
    if (chatId === undefined || chatId === null) continue;
    ids.push(String(chatId));
  }
  return ids;
}

async function sendToTelegram(text) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token) return { ok: false, error: "tg_not_configured" };

  const configuredChatIds = String(chatId || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const discovered = await getChatIdsFromUpdates(token);
  const all = new Set([...configuredChatIds, ...discovered]);
  const chatIds = Array.from(all).slice(0, 50);

  if (chatIds.length === 0) return { ok: false, error: "tg_no_recipients" };

  for (const id of chatIds) {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: id,
        text
      })
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data?.ok) return { ok: false, error: "tg_failed" };
  }

  return { ok: true };
}

export async function POST(req) {
  const ip = getClientIp(req);
  if (!rateLimitOk(ip)) return NextResponse.json({ error: "rate_limited" }, { status: 429 });

  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return NextResponse.json({ error: "bad_request" }, { status: 400 });

  const name = normalizeText(body.name, 60);
  const phone = normalizePhone(body.phone);
  const area = normalizeText(body.area, 60);
  const height = normalizeText(body.height, 40);

  if (!name) return NextResponse.json({ error: "missing_name" }, { status: 400 });
  if (!phone) return NextResponse.json({ error: "invalid_phone" }, { status: 400 });

  const message = buildMessage({ name, phone, area, height });
  const sent = await sendToTelegram(message);
  if (!sent.ok) return NextResponse.json({ error: sent.error }, { status: 500 });

  return NextResponse.json({ ok: true });
}
