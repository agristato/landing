import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase-server";
import { normalizePhone, pilotSchema } from "@/lib/validations";

// Limite simples por IP (melhor esforço: vale por instância do servidor).
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;

function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_HITS;
}

function cleanRef(v: unknown): string | null {
  if (typeof v !== "string") return null;
  const s = v.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 40);
  return s || null;
}

async function notifyTeam(lead: Record<string, string | null>) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_NOTIFY_EMAIL;
  if (!key || !to) return; // sem aviso automático: conferir a tabela todo dia útil
  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.LEAD_FROM_EMAIL ?? "Agristato <onboarding@resend.dev>",
        to: to.split(",").map((s) => s.trim()),
        subject: `Novo lead do piloto: ${lead.empresa}`,
        text: Object.entries(lead)
          .map(([k, v]) => `${k}: ${v ?? "-"}`)
          .join("\n"),
      }),
    });
  } catch (e) {
    console.error("Falha ao avisar o time do lead:", e);
  }
}

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (limited(ip)) {
    return NextResponse.json({ error: "Muitas tentativas. Tente de novo em alguns minutos." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Requisição inválida" }, { status: 400 });
  }

  // honeypot preenchido: responde como sucesso e não grava
  if (typeof (body as { website?: unknown })?.website === "string" && (body as { website: string }).website) {
    return NextResponse.json({ ok: true });
  }

  const parsed = pilotSchema.safeParse(body);
  if (!parsed.success) {
    const fields = Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0] ?? "form"), i.message]));
    return NextResponse.json({ error: "Confira os campos", fields }, { status: 400 });
  }

  const d = parsed.data;
  const lead = {
    nome: d.nome,
    empresa: d.empresa,
    email: d.email,
    whatsapp: normalizePhone(d.whatsapp),
    cargo: d.cargo || null,
    area_faixa: d.area || null,
    ref: cleanRef((body as { ref?: unknown }).ref),
  };

  try {
    const { error } = await getSupabaseAdmin().from("pilot_leads").insert([lead]);
    if (error) throw error;
  } catch (error) {
    console.error("Erro ao gravar lead:", error);
    return NextResponse.json(
      { error: "Não foi possível enviar agora. Fale com a gente pelo WhatsApp." },
      { status: 500 },
    );
  }

  void notifyTeam(lead);
  return NextResponse.json({ ok: true }, { status: 201 });
}
