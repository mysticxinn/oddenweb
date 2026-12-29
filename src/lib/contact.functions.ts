import { notifyOwner } from "@lovable.dev/email-js";
import { createServerFn } from "@tanstack/react-start";

import { contactSchema } from "./contact.schema";

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((d) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    const { name, company, siteType, message, trap } = data;
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("contact_submissions")
      .insert({ id, name, company, site_type: siteType, message });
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
          `Tipo de site: ${siteType}`,
          "",
          message,
          "",
          "A pessoa foi direcionada para continuar a conversa no seu WhatsApp.",
        ].join("\n"),
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true };
  });
