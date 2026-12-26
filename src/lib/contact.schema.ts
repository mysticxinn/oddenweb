import { z } from "zod";

export const siteTypes = [
  "Site institucional",
  "Landing page",
  "Site comercial",
  "Loja virtual",
  "Ainda não sei",
] as const;

export const contactPreferences = ["whatsapp", "email"] as const;

/** Digits of a Brazilian number with area code (DDD), without the optional +55. */
export function whatsappDigits(value: string): string {
  const digits = value.replace(/\D/g, "");
  return digits.length > 11 && digits.startsWith("55") ? digits.slice(2) : digits;
}

export const contactSchema = z
  .object({
    name: z.string().trim().min(2, "Informe seu nome.").max(120),
    company: z.string().trim().max(160),
    whatsapp: z
      .string()
      .trim()
      .max(30)
      .refine((v) => /^[1-9]\d{9,10}$/.test(whatsappDigits(v)), "Informe seu WhatsApp com DDD."),
    contactPreference: z.enum(contactPreferences, "Escolha como prefere ser contatado."),
    email: z.string().trim().max(255).default(""),
    siteType: z.string().trim().min(1, "Escolha o tipo de site.").max(60),
    message: z.string().trim().min(5, "Conte um pouco sobre o projeto.").max(2000),
    /** Hidden field a person leaves empty. */
    trap: z.string().max(200).default(""),
  })
  .superRefine((data, ctx) => {
    const emailOk = z.email().safeParse(data.email).success;
    if (data.contactPreference === "email" && !emailOk) {
      ctx.addIssue({ code: "custom", path: ["email"], message: "Informe um e-mail válido." });
    } else if (data.email && !emailOk) {
      ctx.addIssue({ code: "custom", path: ["email"], message: "Informe um e-mail válido." });
    }
  });

export type ContactInput = z.infer<typeof contactSchema>;
