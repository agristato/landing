"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { offer } from "@/content/site";
import { setReferrer, trackLead } from "@/lib/analytics";
import { AREAS, CARGOS, pilotSchema, type PilotFormData } from "@/lib/validations";

export function PilotForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<PilotFormData>({ resolver: zodResolver(pilotSchema) });

  const onSubmit = async (data: PilotFormData) => {
    setStatus("sending");
    setServerError("");
    const ref = new URLSearchParams(window.location.search).get("ref")?.slice(0, 40) ?? undefined;
    setReferrer(ref);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, ref }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (json.fields) {
          for (const [name, message] of Object.entries(json.fields)) {
            setError(name as keyof PilotFormData, { message: String(message) }, { shouldFocus: true });
          }
        }
        setServerError(json.error ?? "Não foi possível enviar agora.");
        setStatus("error");
        return;
      }
      trackLead(data.area || undefined, ref);
      setStatus("sent");
    } catch {
      setServerError("Sem conexão. Tente de novo ou fale com a gente pelo WhatsApp.");
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div role="status" className="card" style={{ padding: 28, background: "rgba(255,255,255,0.08)", borderColor: "rgba(255,255,255,0.2)", boxShadow: "none" }}>
        <h3 className="t-h3">Recebemos.</h3>
        <p className="t-body mt-2" style={{ color: "#d5e2d9" }}>
          Nosso time vai te chamar no WhatsApp em até {offer.responseDays} dia útil para combinar o envio do laudo.
        </p>
      </div>
    );
  }

  const err = (name: keyof PilotFormData) =>
    errors[name] ? (
      <p id={`${name}-erro`} className="field-error" role="alert">
        {errors[name]?.message as string}
      </p>
    ) : null;
  const a11y = (name: keyof PilotFormData) => ({
    "aria-invalid": errors[name] ? (true as const) : undefined,
    "aria-describedby": errors[name] ? `${name}-erro` : undefined,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-4">
      <div className="field">
        <label htmlFor="nome">Nome</label>
        <input id="nome" className="input" autoComplete="name" placeholder="Seu nome completo…" {...a11y("nome")} {...register("nome")} />
        {err("nome")}
      </div>
      <div className="field">
        <label htmlFor="empresa">Empresa</label>
        <input id="empresa" className="input" autoComplete="organization" placeholder="Nome da empresa ou consultoria…" {...a11y("empresa")} {...register("empresa")} />
        {err("empresa")}
      </div>
      <div className="field">
        <label htmlFor="email">E-mail</label>
        <input
          id="email"
          className="input"
          type="email"
          inputMode="email"
          autoComplete="email"
          spellCheck={false}
          placeholder="nome@empresa.com.br…"
          {...a11y("email")}
          {...register("email")}
        />
        {err("email")}
      </div>
      <div className="field">
        <label htmlFor="whatsapp">WhatsApp</label>
        <input
          id="whatsapp"
          className="input"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          spellCheck={false}
          placeholder="11 91234-5678…"
          {...a11y("whatsapp")}
          {...register("whatsapp")}
        />
        {err("whatsapp")}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-x-6">
        <div className="field">
          <label htmlFor="cargo">Cargo <span className="hint">(opcional)</span></label>
          <select id="cargo" className="input" autoComplete="organization-title" defaultValue="" {...register("cargo")}>
            <option value="">Selecione…</option>
            {CARGOS.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="area">Área planejada por safra <span className="hint">(opcional)</span></label>
          <select id="area" className="input" autoComplete="off" defaultValue="" {...register("area")}>
            <option value="">Selecione…</option>
            {AREAS.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      {/* honeypot: fora da tela e do teclado */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", height: 0, overflow: "hidden" }}>
        <label htmlFor="website">Site</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      {serverError && <p className="field-error" role="alert">{serverError}</p>}

      <button type="submit" className="btn btn--primary" disabled={status === "sending"} aria-live="polite">
        {status === "sending" ? "Enviando…" : "Quero enviar um laudo"}
      </button>
      <p className="t-small" style={{ color: "#a9c0b0" }}>
        Ao enviar, você concorda com a nossa{" "}
        <Link href="/privacy-policy" className="underline">Política de Privacidade</Link>.
      </p>
    </form>
  );
}
