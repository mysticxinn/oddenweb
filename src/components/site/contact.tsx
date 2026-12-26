import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { submitContact } from "@/lib/contact.functions";
import { contactSchema, siteTypes } from "@/lib/contact.schema";
import { siteConfig, whatsappUrl } from "@/lib/site-config";

import {
  ctaClass,
  CtaLink,
  InstagramIcon,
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
  const [phone, setPhone] = useState("");
  const [preference, setPreference] = useState("whatsapp");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [trap, setTrap] = useState("");
  const [error, setError] = useState<string | null>(null);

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
      whatsapp: phone,
      contactPreference: preference,
      email: preference === "email" ? email : "",
      siteType,
      message,
      trap,
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Revise os campos do formulário.");
      return;
    }
    mutation.mutate({ data: parsed.data });
  }

  return (
    <Section id="contato" className="bg-surface">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Contato"
            title="Vamos conversar sobre o seu site?"
            description="Preencha o formulário com algumas informações sobre o seu projeto e entraremos em contato com uma proposta."
          />
          <Reveal delay={120}>
            <div className="mt-10 rounded-2xl border border-border bg-card/60 p-6">
              <p className="font-display text-sm font-semibold uppercase tracking-[0.2em]">
                Prefere o Instagram?
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Fale diretamente com a Odden Web pelo nosso perfil.
              </p>
              {siteConfig.instagramUrl ? (
                <CtaLink
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                  className="mt-5 w-full sm:w-auto"
                >
                  <InstagramIcon className="size-5" />
                  Chamar no Instagram
                </CtaLink>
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
                  className="mt-3 w-full sm:ml-3 sm:w-auto"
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
            {mutation.isSuccess ? (
              <div role="status" className="flex min-h-80 flex-col items-center justify-center text-center">
                <CheckCircle2 className="size-12 text-primary-glow" strokeWidth={1.4} />
                <h3 className="mt-6 font-display text-2xl font-bold">Mensagem enviada!</h3>
                <p className="mt-3 max-w-sm text-muted-foreground">
                  Recebemos o seu pedido de orçamento. Obrigado pelo contato com a Odden Web.
                </p>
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
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="grid content-start gap-2">
                    <Label htmlFor="contato-whatsapp">WhatsApp com DDD</Label>
                    <Input
                      id="contato-whatsapp"
                      name="whatsapp"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel-national"
                      required
                      maxLength={30}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(51) 99999-9999"
                      className={fieldClass}
                    />
                  </div>
                  <div className="grid content-start gap-2">
                    <Label id="contato-preferencia">Como prefere ser contatado?</Label>
                    <RadioGroup
                      aria-labelledby="contato-preferencia"
                      value={preference}
                      onValueChange={setPreference}
                      className="grid grid-cols-2 gap-3"
                    >
                      {(
                        [
                          ["whatsapp", "WhatsApp"],
                          ["email", "E-mail"],
                        ] as const
                      ).map(([value, label]) => (
                        <label
                          key={value}
                          className="flex h-12 cursor-pointer items-center gap-2.5 rounded-xl border border-input bg-background/60 px-4 text-sm transition-colors duration-300 hover:border-foreground/40 has-data-[state=checked]:border-primary-glow has-data-[state=checked]:bg-primary/30"
                        >
                          <RadioGroupItem
                            value={value}
                            className="shrink-0 border-foreground/50 shadow-none [&_svg]:size-2.5 [&_svg]:fill-primary-glow [&_svg]:text-primary-glow"
                          />
                          {label}
                        </label>
                      ))}
                    </RadioGroup>
                  </div>
                </div>
                {preference === "email" ? (
                  <div className="grid gap-2">
                    <Label htmlFor="contato-email">E-mail</Label>
                    <Input
                      id="contato-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      maxLength={255}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="voce@empresa.com.br"
                      className={fieldClass}
                    />
                  </div>
                ) : null}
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
