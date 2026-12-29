import { z } from "zod";

export const siteTypes = [
  "Site institucional",
  "Landing page",
  "Site comercial",
  "Loja virtual",
  "Ainda não sei",
] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Informe seu nome.").max(120),
  company: z.string().trim().max(160),
  siteType: z.string().trim().min(1, "Escolha o tipo de site.").max(60),
  message: z.string().trim().min(5, "Conte um pouco sobre o projeto.").max(2000),
  /** Hidden field a person leaves empty. */
  trap: z.string().max(200).default(""),
});

export type ContactInput = z.infer<typeof contactSchema>;

/** Text that arrives in the owner's WhatsApp when a visitor submits the form. */
export function contactWhatsappMessage(data: ContactInput): string {
  return [
    "Olá! Vim pelo site da Odden Web e gostaria de um orçamento.",
    "",
    `Nome: ${data.name}`,
    ...(data.company ? [`Empresa: ${data.company}`] : []),
    `Tipo de site: ${data.siteType}`,
    `Mensagem: ${data.message}`,
  ].join("\n");
}
