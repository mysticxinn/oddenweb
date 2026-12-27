import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";

import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { ProjectGallery } from "@/components/site/project-gallery";
import {
  ctaClass,
  CtaLink,
  InstagramIcon,
  QuoteLink,
  Reveal,
  SectionHeading,
} from "@/components/site/shared";
import { getProject } from "@/lib/projects";

export const Route = createFileRoute("/projetos/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    const project = loaderData?.project;
    if (!project) {
      return {
        meta: [{ title: "Projeto — Odden Web" }, { name: "robots", content: "noindex" }],
      };
    }
    const title = `${project.name} — Projeto Odden Web`;
    return {
      meta: [
        { title },
        { name: "description", content: project.summary },
        { property: "og:title", content: title },
        { property: "og:description", content: project.summary },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProjectPage,
  notFoundComponent: ProjectMessage,
  errorComponent: ProjectError,
});

function ProjectMessage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-5 text-center text-foreground">
      <h1 className="font-display text-3xl font-bold">Projeto não encontrado</h1>
      <p className="mt-3 text-muted-foreground">Este projeto não existe ou foi removido.</p>
      <Link to="/" hash="portfolio" className={ctaClass("solid", "mt-8")}>
        Ver portfólio
      </Link>
    </div>
  );
}

function ProjectError({ error }: ErrorComponentProps) {
  console.error(error);
  return <ProjectMessage />;
}

function ProjectPage() {
  const { project } = Route.useLoaderData();
  const cover = project.desktop[0];

  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <SiteHeader />
      <main>
        <section className="bg-hero px-5 pt-28 pb-16 sm:px-8 sm:pt-36 sm:pb-20">
          <div className="mx-auto w-full max-w-6xl">
            <Reveal>
              <Link
                to="/"
                hash="portfolio"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <ArrowLeft className="size-4" />
                Portfólio
              </Link>
              <p className="mt-8 font-display text-xs font-semibold uppercase tracking-[0.28em] text-primary-glow">
                {project.segment} · {project.type}
              </p>
              <h1 className="mt-4 font-display text-4xl font-extrabold uppercase leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl">
                {project.name}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {project.summary}
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                <CtaLink href={project.url} target="_blank" rel="noopener noreferrer">
                  Visitar site
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </CtaLink>
                <QuoteLink project={project.name} variant="outline">
                  <InstagramIcon className="size-4" />
                  Quero um projeto assim
                </QuoteLink>
              </div>
            </Reveal>

            {cover ? (
              <Reveal delay={150} className="mt-14">
                <div className="overflow-hidden rounded-2xl border border-border bg-background shadow-card">
                  <div className="flex items-center gap-1.5 border-b border-border bg-muted px-4 py-2.5">
                    <span className="size-2 rounded-full bg-foreground/25" />
                    <span className="size-2 rounded-full bg-foreground/25" />
                    <span className="size-2 rounded-full bg-foreground/25" />
                  </div>
                  <img
                    src={cover.src}
                    alt={`Página inicial do site ${project.name}`}
                    width={cover.width}
                    height={cover.height}
                    fetchPriority="high"
                    className="block h-auto w-full"
                  />
                </div>
              </Reveal>
            ) : null}
          </div>
        </section>

        <section className="px-5 py-16 sm:px-8 sm:py-24">
          <div className="mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                Sobre o projeto
              </h2>
              <p className="mt-5 leading-relaxed text-muted-foreground">{project.description}</p>
              <h3 className="mt-9 font-display text-sm font-semibold uppercase tracking-[0.24em] text-primary-glow">
                Objetivo
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{project.objective}</p>
            </Reveal>
            <Reveal delay={120}>
              <div className="rounded-3xl border border-border bg-card/60 p-6 sm:p-8">
                <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                  Principais funcionalidades
                </h2>
                <ul className="mt-6 grid gap-4">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-sm leading-relaxed text-muted-foreground"
                    >
                      <span className="mt-0.5 inline-flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                        <Check className="size-3" strokeWidth={3} />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="bg-surface px-5 py-16 sm:px-8 sm:py-24">
          <div className="mx-auto w-full max-w-6xl">
            <SectionHeading
              eyebrow="Galeria"
              title="O projeto em cada tela."
              description="Toque em uma imagem para ampliar e navegar entre as capturas."
            />
            <div className="mt-12">
              <ProjectGallery
                name={project.name}
                desktop={project.desktop}
                mobile={project.mobile}
              />
            </div>
          </div>
        </section>

        <section className="px-5 py-16 sm:px-8 sm:py-24">
          <Reveal className="mx-auto w-full max-w-6xl">
            <div className="overflow-hidden rounded-[2rem] border border-border bg-brand px-6 py-14 text-center shadow-card sm:px-12 sm:py-20">
              <h2 className="mx-auto max-w-3xl font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-balance sm:text-5xl">
                Vamos tirar seu projeto do papel?
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-muted-foreground sm:text-lg">
                Chame a Odden Web no Instagram e peça o orçamento de um site como o da{" "}
                {project.name}.
              </p>
              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
                <QuoteLink project={project.name}>
                  <InstagramIcon className="size-4" />
                  Solicitar orçamento
                </QuoteLink>
                <CtaLink
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                >
                  Visitar site publicado
                  <ArrowUpRight className="size-4" />
                </CtaLink>
              </div>
            </div>
          </Reveal>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
