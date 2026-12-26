import { describe, expect, it } from "vitest";

import { contactSchema } from "@/lib/contact.schema";

const valid = {
  name: "Maria Silva",
  company: "",
  whatsapp: "(51) 99999-9999",
  contactPreference: "whatsapp",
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

  it("requires a WhatsApp number with area code", () => {
    expect(contactSchema.safeParse({ ...valid, whatsapp: "" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, whatsapp: "99999-9999" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, whatsapp: "+55 51 99999-9999" }).success).toBe(true);
  });

  it("offers only WhatsApp or e-mail as the preferred contact", () => {
    expect(contactSchema.safeParse({ ...valid, contactPreference: "telefone" }).success).toBe(false);
  });

  it("requires an e-mail address when e-mail is the preferred contact", () => {
    const byEmail = { ...valid, contactPreference: "email" };
    expect(contactSchema.safeParse(byEmail).success).toBe(false);
    expect(contactSchema.safeParse({ ...byEmail, email: "maria@loja.com.br" }).success).toBe(true);
  });
});
