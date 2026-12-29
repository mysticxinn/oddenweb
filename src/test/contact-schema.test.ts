import { describe, expect, it } from "vitest";

import { contactSchema, contactWhatsappMessage } from "@/lib/contact.schema";
import { whatsappUrl } from "@/lib/site-config";

const valid = {
  name: "Maria Silva",
  company: "",
  siteType: "Landing page",
  message: "Preciso de um site para minha loja.",
};

describe("contact form rules", () => {
  it("accepts a request without a company name", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("requires name, site type and message", () => {
    expect(contactSchema.safeParse({ ...valid, name: " " }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, siteType: "" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, message: "" }).success).toBe(false);
  });

  it("sends every filled field to the owner's WhatsApp", () => {
    const data = contactSchema.parse({ ...valid, company: "Loja & Cia" });
    const url = new URL(whatsappUrl(contactWhatsappMessage(data)) ?? "");
    const text = url.searchParams.get("text");

    expect(url.origin + url.pathname).toBe("https://wa.me/5551995254411");
    for (const value of [data.name, data.company, data.siteType, data.message]) {
      expect(text).toContain(value);
    }
  });

  it("leaves the company line out when it is empty", () => {
    expect(contactWhatsappMessage(contactSchema.parse(valid))).not.toContain("Empresa:");
  });
});
