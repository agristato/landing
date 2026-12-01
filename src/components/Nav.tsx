"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { LaudoCta } from "@/components/LaudoCta";

const LINKS = [
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#confianca", label: "Por que confiar" },
  { href: "#piloto", label: "Piloto" },
  { href: "#perguntas", label: "Perguntas" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-nav nav">
      <div className="wrap" style={{ height: "var(--nav)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
        <a href="#conteudo" className="skip-link">
          Pular para o conteúdo
        </a>
        <a href="#topo" className="inline-flex min-h-11 items-center gap-2.5" aria-label="Agristato, início">
          <Image src="/logo.svg" alt="" width={32} height={32} className="h-8 w-8" />
          <span className="font-logo text-xl font-bold tracking-tight text-forest-700" translate="no">
            Agristato
          </span>
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-6 lg:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="nav-link">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden md:block">
            <LaudoCta location="nav" />
          </div>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            aria-controls="menu-mobile"
          >
            {open ? <X aria-hidden className="h-5 w-5" strokeWidth={1.75} /> : <Menu aria-hidden className="h-5 w-5" strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      {open && (
        <div id="menu-mobile" className="lg:hidden" style={{ background: "var(--bg)", borderTop: "1px solid var(--line)", height: "calc(100svh - var(--nav))" }}>
          <nav aria-label="Menu" className="wrap" style={{ display: "grid", paddingTop: 16 }}>
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex min-h-14 items-center text-xl font-medium"
                style={{ borderBottom: "1px solid var(--line)" }}
              >
                {l.label}
              </a>
            ))}
            <div style={{ paddingTop: 24 }} onClick={() => setOpen(false)}>
              <LaudoCta location="nav" className="w-full" />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
