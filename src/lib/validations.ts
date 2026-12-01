import { z } from "zod";

export const CARGOS = ["Agrônomo(a)", "Gestor(a) ou diretor(a)", "Consultor(a)", "Outro"] as const;
export const AREAS = ["Até 2.000 ha", "2.000 a 10.000 ha", "Acima de 10.000 ha"] as const;

const phoneDigits = (v: string) => v.replace(/\D/g, "");

export const pilotSchema = z.object({
  nome: z.string().trim().min(2, "Escreva seu nome").max(120, "Nome longo demais"),
  empresa: z.string().trim().min(2, "Escreva o nome da empresa").max(160, "Nome longo demais"),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(254, "E-mail longo demais")
    .email("Escreva um e-mail válido, por exemplo nome@empresa.com.br"),
  whatsapp: z
    .string()
    .trim()
    .refine((v) => {
      const n = phoneDigits(v).length;
      return n >= 10 && n <= 13;
    }, "Escreva o WhatsApp com DDD, por exemplo 11 91234-5678"),
  cargo: z.string().max(60).optional(),
  area: z.string().max(40).optional(),
  // honeypot: pessoas não preenchem, robôs sim
  website: z.string().max(0).optional(),
});

export type PilotFormData = z.infer<typeof pilotSchema>;

export function normalizePhone(v: string): string {
  const d = phoneDigits(v);
  return d.length <= 11 ? `55${d}` : d;
}
