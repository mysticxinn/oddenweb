// Contact channels shown across the site. Leave a value empty until it is known:
// the buttons that depend on it stay visible but inactive.
export const siteConfig = {
  /** Optional. The business has no WhatsApp today; when filled (digits only, with country and
   * area code, e.g. "5551999999999") the WhatsApp buttons appear. */
  whatsappNumber: "",
  whatsappMessage: "Olá! Gostaria de solicitar um orçamento de site com a Odden Web.",
  /** Full Instagram profile URL (e.g. "https://instagram.com/usuario"). */
  instagramUrl: "https://www.instagram.com/oddenweb/",
  /** Opens a direct conversation with Odden Web on Instagram. Every quote button points here. */
  instagramDmUrl: "https://ig.me/m/oddenweb",
};

export function whatsappUrl(): string | null {
  const digits = siteConfig.whatsappNumber.replace(/\D/g, "");
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`;
}

/** Instagram cannot pre-fill a conversation, so quote buttons copy this text for the visitor to paste. */
export function quoteMessage(projectName?: string): string {
  return projectName
    ? `Olá! Vim pelo site da Odden Web e gostaria de um orçamento para um projeto semelhante ao ${projectName}.`
    : "Olá! Vim pelo site da Odden Web e gostaria de solicitar um orçamento para o meu site.";
}

export const navLinks = [
  { hash: "portfolio", label: "Portfólio" },
  { hash: "sobre", label: "Sobre" },
  { hash: "servicos", label: "Serviços" },
  { hash: "diferenciais", label: "Diferenciais" },
  { hash: "processo", label: "Processo" },
  { hash: "faq", label: "FAQ" },
  { hash: "contato", label: "Contato" },
] as const;
