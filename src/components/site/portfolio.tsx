import { Link } from "@tanstack/react-router";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { projects } from "@/lib/projects";
import { cn } from "@/lib/utils";

import { ctaClass, Reveal, Section, SectionHeading } from "./shared";

const arrowButton =
  "inline-flex size-12 cursor-pointer items-center justify-center rounded-full border border-primary-glow/50 bg-card text-foreground transition-all duration-300 hover:border-foreground hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-95 sm:size-14";

export function Portfolio() {
  const [emblaRef, embla] = useEmblaCarousel({ loop: true, align: "center", duration: 32 });
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!embla) return;
    const onSelect = () => setSelected(embla.selectedScrollSnap());
    onSelect();
    embla.on("select", onSelect).on("reInit", onSelect);
    return () => {
      embla.off("select", onSelect).off("reInit", onSelect);
    };
  }, [embla]);

  const prev = useCallback(() => embla?.scrollPrev(), [embla]);
  const next = useCallback(() => embla?.scrollNext(), [embla]);

  return (
    <Section id="portfolio" className="bg-surface">
      <SectionHeading
        eyebrow="Portfólio"
        title="Projetos que já estão no ar."
        description="Cada site é desenhado para o negócio que representa. Use as setas para ver um projeto por vez."
      />
      <Reveal className="mt-12 sm:mt-16">
        <div
          role="region"
          aria-roledescription="carrossel"
          aria-label="Projetos do portfólio"
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") prev();
            if (event.key === "ArrowRight") next();
          }}
        >
          <div ref={emblaRef} className="overflow-hidden rounded-3xl">
            <div className="flex touch-pan-y">
              {projects.map((project, index) => {
                const cover = project.desktop[0];
                const phone = project.mobile[0];
                return (
                  <div
                    key={project.slug}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${index + 1} de ${projects.length}: ${project.name}`}
                    inert={index !== selected}
                    className="min-w-0 shrink-0 grow-0 basis-full px-px"
                  >
                    <article className="group/card grid overflow-hidden rounded-3xl border border-primary-glow/40 bg-card lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
                      <Link
                        to="/projetos/$slug"
                        params={{ slug: project.slug }}
                        aria-label={`Ver projeto ${project.name}`}
                        className="relative block overflow-hidden bg-brand px-5 pt-6 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-ring sm:px-10 sm:pt-10"
                      >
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
                                  draggable={false}
                                  className="size-full object-cover object-top transition-transform duration-[1400ms] ease-out group-hover/card:scale-[1.04]"
                                />
                              ) : null}
                            </div>
                          </div>
                          {phone ? (
                            <div className="absolute right-0 -bottom-px w-[23%] translate-y-[12%] overflow-hidden rounded-t-[0.9rem] border-[3px] border-b-0 border-foreground/20 bg-background shadow-card transition-transform duration-700 ease-out group-hover/card:translate-y-[4%] sm:rounded-t-[1.3rem] sm:border-4 sm:border-b-0">
                              <img
                                src={phone.src}
                                alt={`Site ${project.name} em um celular`}
                                width={phone.width}
                                height={phone.height}
                                loading="lazy"
                                draggable={false}
                                className="block aspect-[9/16] w-full object-cover object-top"
                              />
                            </div>
                          ) : null}
                        </div>
                      </Link>
                      <div className="relative z-10 flex flex-col justify-center border-t border-border bg-card p-6 sm:p-10 lg:border-t-0 lg:border-l">
                        <p className="font-display text-xs font-semibold uppercase tracking-[0.26em] text-primary-glow">
                          {project.segment}
                        </p>
                        <h3 className="mt-3 font-display text-2xl font-bold uppercase leading-tight tracking-tight text-balance sm:text-3xl">
                          {project.name}
                        </h3>
                        <p className="mt-2 text-sm text-muted-foreground">{project.type}</p>
                        <p className="mt-5 hidden text-sm leading-relaxed text-muted-foreground sm:block">
                          {project.summary}
                        </p>
                        <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col">
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={ctaClass("solid", "px-6")}
                          >
                            Acessar o site
                            <ArrowUpRight className="size-4" />
                          </a>
                          <Link
                            to="/projetos/$slug"
                            params={{ slug: project.slug }}
                            className={ctaClass("outline", "px-6")}
                          >
                            Ver detalhes
                          </Link>
                        </div>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              aria-label="Projeto anterior"
              className={arrowButton}
            >
              <ChevronLeft className="size-5" />
            </button>
            <p
              className="min-w-16 text-center font-display text-sm font-semibold tabular-nums"
              aria-live="polite"
            >
              {selected + 1} <span className="text-muted-foreground">/ {projects.length}</span>
            </p>
            <button
              type="button"
              onClick={next}
              aria-label="Próximo projeto"
              className={arrowButton}
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
          <div className="mt-5 flex items-center justify-center gap-1">
            {projects.map((project, index) => (
              <button
                key={project.slug}
                type="button"
                onClick={() => embla?.scrollTo(index)}
                aria-label={`Ir para o projeto ${project.name}`}
                aria-current={index === selected}
                className="group/dot flex size-6 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-ring"
              >
                <span
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    index === selected
                      ? "w-6 bg-primary-glow"
                      : "w-2 bg-foreground/25 group-hover/dot:bg-foreground/50",
                  )}
                />
              </button>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
