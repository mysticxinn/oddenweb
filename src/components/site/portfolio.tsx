import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { projects } from "@/lib/projects";

import { Reveal, Section, SectionHeading } from "./shared";

export function Portfolio() {
  return (
    <Section id="portfolio" className="bg-surface">
      <SectionHeading
        eyebrow="Portfólio"
        title="Projetos que já estão no ar."
        description="Cada site é desenhado para o negócio que representa. Toque em um projeto para ver os detalhes."
      />
      <div className="mt-12 grid gap-8 sm:mt-16 lg:grid-cols-2 lg:gap-10">
        {projects.map((project, index) => {
          const cover = project.desktop[0];
          const phone = project.mobile[0];
          return (
            <Reveal key={project.slug} delay={index * 120} className="h-full">
              <Link
                to="/projetos/$slug"
                params={{ slug: project.slug }}
                aria-label={`Ver projeto ${project.name}`}
                className="group/card relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card/70 shadow-card transition-all duration-500 hover:-translate-y-2 hover:border-primary-glow/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                <div className="relative bg-brand px-5 pt-6 sm:px-8 sm:pt-8">
                  <div className="relative pr-[12%]">
                    <div className="overflow-hidden rounded-t-xl border border-b-0 border-border bg-background">
                      <div className="flex items-center gap-1.5 border-b border-border bg-muted px-3 py-2">
                        <span className="size-1.5 rounded-full bg-foreground/25 sm:size-2" />
                        <span className="size-1.5 rounded-full bg-foreground/25 sm:size-2" />
                        <span className="size-1.5 rounded-full bg-foreground/25 sm:size-2" />
                      </div>
                      <div className="aspect-[16/10] overflow-hidden">
                        {cover ? (
                          <img
                            src={cover.src}
                            alt={`Site ${project.name} em um computador`}
                            width={cover.width}
                            height={cover.height}
                            loading="lazy"
                            className="size-full object-cover object-top transition-transform duration-[1400ms] ease-out group-hover/card:scale-[1.05]"
                          />
                        ) : null}
                      </div>
                    </div>
                    {phone ? (
                      <div className="absolute right-0 -bottom-px w-[23%] translate-y-[14%] overflow-hidden rounded-t-[0.9rem] border-[3px] border-b-0 border-foreground/20 bg-background shadow-card transition-transform duration-700 ease-out group-hover/card:translate-y-[4%] sm:rounded-t-[1.3rem] sm:border-4 sm:border-b-0">
                        <img
                          src={phone.src}
                          alt={`Site ${project.name} em um celular`}
                          width={phone.width}
                          height={phone.height}
                          loading="lazy"
                          className="block aspect-[9/16] w-full object-cover object-top"
                        />
                      </div>
                    ) : null}
                  </div>
                </div>
                <div className="relative z-10 grid grow grid-cols-[minmax(0,1fr)_auto] items-end gap-5 border-t border-border bg-card p-6 sm:p-8">
                  <div className="min-w-0">
                    <p className="font-display text-xs font-semibold uppercase tracking-[0.26em] text-primary-glow">
                      {project.segment}
                    </p>
                    <h3 className="mt-3 font-display text-2xl font-bold uppercase leading-tight tracking-tight sm:text-3xl">
                      {project.name}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">{project.type}</p>
                  </div>
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-all duration-500 group-hover/card:border-foreground group-hover/card:bg-foreground group-hover/card:text-background">
                    <ArrowUpRight className="size-5 transition-transform duration-500 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
