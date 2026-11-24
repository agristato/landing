"use client";

import { useEffect } from "react";

// Carrega os momentos da skill (arquivos planos em /public/assets/moments)
// só depois da hidratação, para o script não mexer no DOM antes do React.
export function MomentsLoader() {
  useEffect(() => {
    (window as unknown as { __momentsManual?: boolean }).__momentsManual = true;
    let cancelled = false;
    (async () => {
      try {
        const url: string = "/assets/moments/moments.js";
        const m = (await import(/* webpackIgnore: true */ url)) as {
          mountAll: (root: Document) => Promise<unknown>;
        };
        if (!cancelled) await m.mountAll(document);
      } catch (e) {
        console.warn("momentos não carregaram:", e);
      }
    })();
    return () => { cancelled = true; };
  }, []);
  return null;
}
