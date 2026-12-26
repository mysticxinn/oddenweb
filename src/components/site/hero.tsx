import { ArrowDown, ArrowRight } from "lucide-react";

import markAsset from "@/assets/odden-web-mark.png.asset.json";

import { CtaLink, Reveal } from "./shared";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative isolate overflow-hidden bg-hero px-5 pt-28 pb-20 sm:px-8 sm:pt-40 sm:pb-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(to_right,var(--foreground)_1px,transparent_1px),linear-gradient(to_bottom,var(--foreground)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]"
      />
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-10">
        <div className="min-w-0">
          <Reveal>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-border bg-foreground/5 px-4 py-2 font-display text-[0.65rem] font-semibold uppercase tracking-[0.26em] text-muted-foreground backdrop-blur-sm sm:text-xs">
              <span className="size-1.5 rounded-full bg-primary-glow" />
              Estúdio de criação de sites
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-7 font-display text-[2.1rem] font-extrabold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl">
              SEU NEGÓCIO MERECE UMA PRESENÇA DIGITAL{" "}
              <span className="bg-linear-to-r from-foreground to-primary-glow bg-clip-text text-transparent">
                EXTRAORDINÁRIA.
              </span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Criamos sites profissionais que valorizam sua marca, conquistam clientes e
              transformam sua presença digital em oportunidades.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <CtaLink href="#contato">
                Solicitar orçamento
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </CtaLink>
              <CtaLink href="#portfolio" variant="outline">
                Ver projetos
                <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </CtaLink>
            </div>
          </Reveal>
        </div>

        <Reveal delay={250} className="hidden justify-self-center lg:block">
          <div className="relative flex aspect-square w-[22rem] items-center justify-center">
            <span
              aria-hidden="true"
              className="absolute inset-0 animate-ring rounded-full border border-foreground/15"
            />
            <span
              aria-hidden="true"
              className="absolute inset-10 animate-ring rounded-full border border-foreground/10 [animation-delay:-3.5s]"
            />
            <span
              aria-hidden="true"
              className="absolute inset-16 rounded-full bg-primary-glow/30 blur-3xl"
            />
            <img
              src={markAsset.url}
              alt="Símbolo da Odden Web"
              width={352}
              height={499}
              fetchPriority="high"
              className="relative h-60 w-auto animate-float drop-shadow-2xl"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
