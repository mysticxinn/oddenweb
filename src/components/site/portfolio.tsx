import { ArrowUpRight } from "lucide-react";

import clbrumDesk from "@/assets/clbrum-desk.webp.asset.json";
import clbrumPhone from "@/assets/clbrum-phone.webp.asset.json";
import restauraDesk from "@/assets/restauragurias-desk.webp.asset.json";
import restauraPhone from "@/assets/restauragurias-phone.webp.asset.json";
import { cn } from "@/lib/utils";

import { CtaLink, Reveal, Section, SectionHeading } from "./shared";

const projects = [
  {
    name: "CLBRUM Climatização",
    category: "Site comercial",
    description:
      "Site para empresa de instalação, manutenção e higienização de ar-condicionado, com foco em pedidos de orçamento pelo WhatsApp.",
    url: "https://clbrum.lovable.app/",
    desk: clbrumDesk.url,
    phone: clbrumPhone.url,
  },
  {
    name: "Restaura Gurias",
    category: "Site institucional",
    description:
      "Site para studio de beleza em Canoas, RS, com apresentação dos serviços, galeria e agendamento pelo WhatsApp.",
    url: "https://restauragurias.lovable.app/",
    desk: restauraDesk.url,
    phone: restauraPhone.url,
  },
] as const;

function Mockup({ desk, phone, name }: { desk: string; phone: string; name: string }) {
  return (
    <div className="relative pr-[9%] pb-[7%]">
      <div className="overflow-hidden rounded-xl border border-border bg-background shadow-card transition-transform duration-700 ease-out group-hover/card:-translate-y-1.5">
        <div className="flex items-center gap-1.5 border-b border-border bg-muted px-3 py-2 sm:px-4 sm:py-2.5">
          <span className="size-2 rounded-full bg-foreground/25" />
          <span className="size-2 rounded-full bg-foreground/25" />
          <span className="size-2 rounded-full bg-foreground/25" />
        </div>
        <div className="overflow-hidden">
          <img
            src={desk}
            alt={`Site ${name} em um computador`}
            width={1440}
            height={850}
            loading="lazy"
            className="block h-auto w-full transition-transform duration-[1200ms] ease-out group-hover/card:scale-[1.03]"
          />
        </div>
      </div>
      <div className="absolute right-0 bottom-0 w-[24%] overflow-hidden rounded-[0.9rem] border-[3px] border-foreground/20 bg-background shadow-card transition-transform duration-700 ease-out group-hover/card:-translate-y-3 sm:rounded-[1.4rem] sm:border-4">
        <img
          src={phone}
          alt={`Site ${name} em um celular`}
          width={585}
          height={1177}
          loading="lazy"
          className="block h-auto w-full"
        />
      </div>
    </div>
  );
}

export function Portfolio() {
  return (
    <Section id="portfolio" className="bg-surface">
      <SectionHeading
        eyebrow="Portfólio"
        title="Projetos que já estão no ar."
        description="Cada site é desenhado para o negócio que representa. Conheça dois projetos desenvolvidos pela Odden Web."
      />
      <div className="mt-14 grid gap-8 sm:mt-16 lg:gap-10">
        {projects.map((project, index) => (
          <Reveal key={project.name}>
            <article className="group/card grid items-center gap-8 rounded-3xl border border-border bg-card/60 p-5 transition-colors duration-500 hover:border-primary-glow/50 sm:p-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-12 lg:p-10">
              <div className={cn("min-w-0", index % 2 === 1 && "lg:order-2")}>
                <Mockup desk={project.desk} phone={project.phone} name={project.name} />
              </div>
              <div className="min-w-0">
                <p className="font-display text-xs font-semibold uppercase tracking-[0.26em] text-primary-glow">
                  {project.category}
                </p>
                <h3 className="mt-4 font-display text-2xl font-bold uppercase leading-tight tracking-tight sm:text-3xl">
                  {project.name}
                </h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">{project.description}</p>
                <CtaLink
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 w-full sm:w-auto"
                >
                  Visualizar projeto
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </CtaLink>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
