import { ImageResponse } from "next/og";

// Imagem de prévia provisória (fase 1): título + marca. Substituída na fase 2
// por uma arte com a moldura do produto. Conteúdo centrado para sobreviver
// ao recorte quase quadrado que o WhatsApp aplica.
export const alt = "Agristato: calagem e adubação por talhão";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 120px",
          background: "#0e2213",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", fontSize: 40, fontWeight: 700, color: "#f2c14e" }}>
          Agristato
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 76,
            fontWeight: 700,
            lineHeight: 1.08,
            letterSpacing: -2,
          }}
        >
          Calagem e adubação por talhão
        </div>
        <div style={{ display: "flex", marginTop: 28, fontSize: 34, color: "#c9d8cd" }}>
          Fórmulas do Boletim IAC 100, com cada passo à vista.
        </div>
      </div>
    ),
    size,
  );
}
