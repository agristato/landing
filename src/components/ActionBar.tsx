"use client";

import { useEffect, useState } from "react";
import { LaudoCta } from "@/components/LaudoCta";

// Barra de ação do celular: aparece depois que o botão do hero saiu da tela e
// some quando o formulário final está à vista (a barra não repete o que a
// tela já mostra).
export function ActionBar() {
  const [heroGone, setHeroGone] = useState(false);
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero-cta-m");
    const form = document.getElementById("enviar");
    const ios: IntersectionObserver[] = [];
    if (hero) {
      const io = new IntersectionObserver(([e]) => setHeroGone(!e.isIntersecting && e.boundingClientRect.top < 0));
      io.observe(hero);
      ios.push(io);
    }
    if (form) {
      const io = new IntersectionObserver(([e]) => setFormVisible(e.isIntersecting), { threshold: 0.15 });
      io.observe(form);
      ios.push(io);
    }
    return () => ios.forEach((io) => io.disconnect());
  }, []);

  const on = heroGone && !formVisible;
  return (
    <div className={`actionbar${on ? " is-on" : ""}`} aria-hidden={!on} inert={!on}>
      <LaudoCta location="barra" />
    </div>
  );
}
