import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { submitContact } from "@/lib/contact.functions";
import { contactSchema, contactWhatsappMessage, siteTypes } from "@/lib/contact.schema";
import { siteConfig, whatsappUrl } from "@/lib/site-config";

import {
  ctaClass,
  CtaLink,
  InstagramIcon,
  QuoteLink,
  Reveal,
  Section,
  SectionHeading,
  WhatsAppIcon,
} from "./shared";

const fieldClass =
  "h-12 rounded-xl border-input bg-background/60 text-base text-foreground placeholder:text-muted-foreground/70 focus-visible:ring-ring";

export function Contact() {
  const whatsapp = whatsappUrl();
  const send = useServerFn(submitContact);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [siteType, setSiteType] = useState("");
  const [message, setMessage] = useState("");
  const [trap, setTrap] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  const mutation = useMutation({
    mutationFn: send,
    onError: () =>
      setError("Não foi possível enviar sua mensagem agora. Tente novamente em instantes."),
  });

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const parsed = contactSchema.safeParse({
      name,
      company,
      siteType,
      message,
      trap,
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Revise os campos do formulário.");
      return;
    }
    const url = whatsappUrl(contactWhatsappMessage(parsed.data));
    // Open during the click, before any await, or browsers block the new tab.
    const tab = url ? window.open(url, "_blank") : null;
    if (tab) tab.opener = null;
    setSentUrl(url);
    mutation.mutate(
      { data: parsed.data },
      {
        onSettled: () => {
          if (url && !tab) window.location.assign(url);
        },
      },
    );
  }

  return (
    <Section id="contato" className="bg-surface">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Contato"
            title="Vamos conversar sobre o seu site?"
            description="Fale com a gente pelo Instagram ou, se preferir, preencha o formulário e continue a conversa no WhatsApp."
          />
          <Reveal delay={120}>
            <div className="mt-10 rounded-2xl border border-border bg-card/60 p-6">
              <p className="font-display text-sm font-semibold uppercase tracking-[0.2em]">
                Vamos tirar seu projeto do papel?
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Chame a Odden Web no Instagram e peça seu orçamento em uma conversa direta.
              </p>
              {siteConfig.instagramDmUrl ? (
                <QuoteLink className="mt-5 w-full sm:mr-3 sm:w-auto">
                  <InstagramIcon className="size-5" />
                  Chamar no Instagram
                </QuoteLink>
              ) : (
                <>
                  <span
                    aria-disabled="true"
                    className={ctaClass(
                      "outline",
                      "mt-5 w-full cursor-not-allowed opacity-50 hover:translate-y-0 hover:border-border hover:bg-transparent sm:w-auto",
                    )}
                  >
                    <InstagramIcon className="size-5" />
                    Chamar no Instagram
                  </span>
                  <p className="mt-3 text-xs text-muted-foreground">
                    Atendimento pelo Instagram disponível em breve.
                  </p>
                </>
              )}
              {whatsapp ? (
                <CtaLink
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="whatsapp"
                  className="mt-3 w-full sm:w-auto"
                >
                  <WhatsAppIcon className="size-5" />
                  Chamar no WhatsApp
                </CtaLink>
              ) : null}
            </div>
          </Reveal>
        </div>

        <Reveal delay={150}>
          <div className="rounded-3xl border border-border bg-card/70 p-6 shadow-card sm:p-10">
            {sentUrl || mutation.isSuccess ? (
              <div role="status" className="flex min-h-80 flex-col items-center justify-center text-center">
                <CheckCircle2 className="size-12 text-primary-glow" strokeWidth={1.4} />
                <h3 className="mt-6 font-display text-2xl font-bold">
                  {sentUrl ? "Falta só um toque!" : "Mensagem enviada!"}
                </h3>
                <p className="mt-3 max-w-sm text-muted-foreground">
                  {sentUrl
                    ? "Sua mensagem já está pronta no WhatsApp. Toque em enviar por lá para falar com a Odden Web."
                    : "Recebemos o seu pedido de orçamento. Obrigado pelo contato com a Odden Web."}
                </p>
                {sentUrl ? (
                  <CtaLink
                    href={sentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="whatsapp"
                    className="mt-7"
                  >
                    <WhatsAppIcon className="size-5" />
                    Abrir o WhatsApp
                  </CtaLink>
                ) : null}
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="grid gap-5">
                <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
                  <label>
                    Site
                    <input
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={trap}
                      onChange={(e) => setTrap(e.target.value)}
                    />
                  </label>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <Label htmlFor="contato-nome">Nome</Label>
                    <Input
                      id="contato-nome"
                      name="name"
                      autoComplete="name"
                      maxLength={120}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Seu nome"
                      className={fieldClass}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="contato-empresa">Empresa</Label>
                    <Input
                      id="contato-empresa"
                      name="company"
                      autoComplete="organization"
                      maxLength={160}
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Nome da empresa"
                      className={fieldClass}
                    />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="contato-tipo">Tipo de site</Label>
                  <Select value={siteType} onValueChange={setSiteType}>
                    <SelectTrigger id="contato-tipo" className={`${fieldClass} w-full data-[size=default]:h-12`}>
                      <SelectValue placeholder="Selecione uma opção" />
                    </SelectTrigger>
                    <SelectContent>
                      {siteTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="contato-mensagem">Mensagem</Label>
                  <Textarea
                    id="contato-mensagem"
                    name="message"
                    rows={5}
                    maxLength={2000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Conte sobre o seu negócio e o que você precisa."
                    className={`${fieldClass} h-auto min-h-32 py-3`}
                  />
                </div>
                {error ? (
                  <p role="alert" className="text-sm text-destructive">
                    {error}
                  </p>
                ) : null}
                <button
                  type="submit"
                  disabled={mutation.isPending}
                  className={ctaClass("solid", "mt-2 w-full disabled:pointer-events-none disabled:opacity-70")}
                >
                  {mutation.isPending ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <Send className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  )}
                  {mutation.isPending ? "Enviando..." : "Enviar mensagem"}
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

export function FloatingWhatsApp() {
  const whatsapp = whatsappUrl();
  if (!whatsapp) return null;
  return (
    <a
      href={whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a Odden Web no WhatsApp"
      className="fixed right-5 bottom-5 z-40 inline-flex size-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-glow transition-transform duration-300 hover:scale-110"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
