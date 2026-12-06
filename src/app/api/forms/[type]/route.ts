import { NextResponse } from "next/server";
import { api } from "@/services";
import { schemaByType } from "@/lib/schemas";
import type { FormType } from "@/services/types";

export const dynamic = "force-dynamic";

// تحديد معدل بسيط في الذاكرة (يكفي لنسخة واحدة؛ استخدم Redis أو الخادم عند التوسع)
const hits = new Map<string, number[]>();
const WINDOW_MS = 60_000;
const MAX_HITS = 5;

function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_HITS;
}

async function verifyTurnstile(token: string | undefined, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // معطّل في التطوير
  if (!token) return false;
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret, response: token, remoteip: ip }),
    });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}

export async function POST(req: Request, ctx: { params: Promise<{ type: string }> }) {
  const { type } = await ctx.params;
  if (!(type in schemaByType)) {
    return NextResponse.json({ ok: false, code: "not_found" }, { status: 404 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) {
    return NextResponse.json({ ok: false, code: "rate_limited" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, code: "bad_request" }, { status: 400 });
  }

  // Honeypot: الروبوتات تملأ الحقل المخفي. نردّ بنجاح شكلي دون معالجة.
  if (typeof (body as { website?: unknown })?.website === "string" && (body as { website: string }).website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const parsed = schemaByType[type as FormType].safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, code: "validation", fields: parsed.error.flatten().fieldErrors },
      { status: 422 },
    );
  }

  const data = parsed.data as Record<string, unknown>;
  if (!(await verifyTurnstile(data.turnstileToken as string | undefined, ip))) {
    return NextResponse.json({ ok: false, code: "captcha" }, { status: 400 });
  }

  try {
    const result = await api.submitForm(type as FormType, data);
    return NextResponse.json(result, { status: result.ok ? 200 : 502 });
  } catch (err) {
    console.error("[form] submit failed", err);
    return NextResponse.json({ ok: false, code: "server" }, { status: 500 });
  }
}
