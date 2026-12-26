import { describe, expect, it } from "vitest";

import { contactSchema } from "@/lib/contact.schema";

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
});
