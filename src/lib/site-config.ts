// Contact channels shown across the site. Leave a value empty until it is known:
// the buttons that depend on it stay visible but inactive.
export const siteConfig = {
  /** Optional. The business has no WhatsApp today; when filled (digits only, with country and
   * area code, e.g. "5551999999999") the WhatsApp buttons appear. */
  whatsappNumber: "",
  whatsappMessage: "Olá! Gostaria de solicitar um orçamento de site com a Odden Web.",
  /** Full Instagram profile URL (e.g. "https://instagram.com/usuario"). */
  instagramUrl: "https://www.instagram.com/oddenweb2026/",
};

export function whatsappUrl(): string | null {
  const digits = siteConfig.whatsappNumber.replace(/\D/g, "");
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`;
}

export const navLinks = [
  { href: "#sobre", label: "Sobre" },
  { href: "#servicos", label: "Serviços" },
  { href: "#portfolio", label: "Portfólio" },
  { href: "#diferenciais", label: "Diferenciais" },
  { href: "#processo", label: "Processo" },
  { href: "#faq", label: "FAQ" },
  { href: "#contato", label: "Contato" },
] as const;
