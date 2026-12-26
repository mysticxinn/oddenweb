import { notifyOwner } from "@lovable.dev/email-js";
import { createServerFn } from "@tanstack/react-start";

import { contactSchema, whatsappDigits } from "./contact.schema";

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((d) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    const { name, company, siteType, message, trap, email, contactPreference } = data;
    const whatsapp = whatsappDigits(data.whatsapp);
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("contact_submissions")
      .insert({
        id,
        name,
        company,
        site_type: siteType,
        message,
        whatsapp,
        email,
        contact_preference: contactPreference,
      });
    if (error) {
      console.error("contact submission insert failed", error.message);
      throw new Error("Não foi possível registrar a mensagem.");
    }
    // A filled hidden field means a bot: stored, not emailed.
    if (trap) return { ok: true };
    const result = await notifyOwner(
      {
        subject: "Novo pedido de orçamento pelo site",
        text: [
          `Nome: ${name}`,
          `Empresa: ${company || "—"}`,
          `WhatsApp: ${whatsapp} (https://wa.me/55${whatsapp})`,
          `E-mail: ${email || "—"}`,
          `Prefere contato por: ${contactPreference === "email" ? "E-mail" : "WhatsApp"}`,
          `Tipo de site: ${siteType}`,
          "",
          message,
        ].join("\n"),
        ...(email ? { replyTo: email } : {}),
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true };
  });
