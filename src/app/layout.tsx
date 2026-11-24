import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Sen } from "next/font/google";
import "./globals.css";
import { PostHogProvider } from "@/components/PostHogProvider";

// The exact font stack the product app itself loads (app/layout.tsx) —
// Sen for the brand wordmark and display type, Geist for body, Geist Mono
// for data. The landing page should look like it belongs to the product.
const sen = Sen({
  variable: "--font-sen",
  subsets: ["latin"],
  weight: ["700"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fbfdfc",
  colorScheme: "light",
};

const TITLE ="Agristato | Calagem e adubação por talhão";
const DESCRIPTION =
  "Recomendação de calagem e adubação por talhão, com fórmulas citadas e cada passo do cálculo à vista. Para consultorias e empresas que planejam a safra.";

export const metadata: Metadata = {
  // Defina NEXT_PUBLIC_SITE_URL em produção: sem isso a imagem de prévia
  // (WhatsApp, LinkedIn) aponta para localhost.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Agristato",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  icons: {
    icon: "/logo.svg",
    shortcut: "/logo.svg",
    apple: "/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${sen.variable} ${geistSans.variable} ${geistMono.variable} antialiased`}>
        <PostHogProvider>{children}</PostHogProvider>
      </body>
    </html>
  );
}
