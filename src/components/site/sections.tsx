import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  ClipboardList,
  Code2,
  LayoutTemplate,
  MousePointerClick,
  Palette,
  PenTool,
  Rocket,
  ShoppingBag,
  Smartphone,
  Store,
  Target,
  type LucideIcon,
} from "lucide-react";

const markAsset = { url: "/odden-web-mark.png" };
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { InstagramIcon, QuoteLink, Reveal, Section, SectionHeading } from "./shared";

type Item = { icon: LucideIcon; title: string; text: string };

function FeatureCard({ item, index }: { item: Item; index: number }) {
  const Icon = item.icon;
  return (
    <Reveal delay={index * 90} className="h-full">
      <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card/60 p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-primary-glow/50 hover:bg-card hover:shadow-card">
        <span
          aria-hidden="true"
          className="absolute -top-16 -right-16 size-40 rounded-full bg-primary-glow/0 blur-3xl transition-colors duration-500 group-hover:bg-primary-glow/25"
        />
        <span className="relative inline-flex size-12 items-center justify-center rounded-xl border border-border bg-foreground/5 text-foreground transition-colors duration-500 group-hover:border-primary-glow/60 group-hover:bg-primary group-hover:text-primary-foreground">
          <Icon className="size-5" strokeWidth={1.6} />
        </span>
        <h3 className="relative mt-6 font-display text-lg font-semibold tracking-tight">
          {item.title}
        </h3>
        <p className="relative mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
      </div>
    </Reveal>
  );
}

const pillars = [
  {
    title: "Personalizado",
    text: "Cada projeto parte da identidade e dos objetivos do seu negócio — nada de modelos genéricos.",
  },
  {
    title: "Moderno",
    text: "Visual atual, navegação fluida e tecnologia que mantém o site rápido em qualquer tela.",
  },
  {
    title: "Estratégico",
    text: "Estrutura e conteúdo pensados para conduzir o visitante até o contato com a sua empresa.",
  },
];

export function About() {
  return (
    <Section id="sobre">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading eyebrow="Sobre" title="Um estúdio dedicado a criar sites que representam bem a sua marca." />
          <Reveal delay={120}>
            <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">
              A ODDEN WEB é um estúdio especializado em criação de sites personalizados, modernos e
              estratégicos. Unimos design e desenvolvimento para entregar páginas que comunicam
              profissionalismo, geram confiança e ajudam o seu negócio a ser encontrado e escolhido.
            </p>
          </Reveal>
        </div>
        <ul className="grid gap-4">
          {pillars.map((pillar, index) => (
            <li key={pillar.title}>
              <Reveal delay={index * 100}>
                <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-5 rounded-2xl border border-border bg-card/60 p-6 transition-colors duration-500 hover:border-primary-glow/50">
                  <span className="font-display text-sm font-semibold tracking-[0.2em] text-primary-glow">
                    0{index + 1}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-semibold">{pillar.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {pillar.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

type Service = Item & {
  desktop: string;
  mobile: string;
  /** Projeto real do portfólio usado como exemplo. Sem ele, o mockup é um exemplo ilustrativo. */
  project?: { slug: string; name: string };
};

const services: Service[] = [
  {
    icon: Building2,
    title: "Sites institucionais",
    text: "Apresentam sua empresa com clareza e credibilidade, reunindo história, serviços e formas de contato em um só lugar.",
    desktop: "/projetos/restaura-gurias/desktop-1.webp",
    mobile: "/projetos/restaura-gurias/mobile-1.webp",
    project: { slug: "restaura-gurias", name: "Restaura Gurias" },
  },
  {
    icon: MousePointerClick,
    title: "Landing pages",
    text: "Páginas objetivas, focadas em uma única oferta ou campanha, para transformar visitas em pedidos de contato.",
    desktop: "/servicos/landing-page-desktop.webp",
    mobile: "/servicos/landing-page-mobile.webp",
  },
  {
    icon: Store,
    title: "Sites comerciais",
    text: "Destacam seus produtos e serviços e facilitam o caminho do cliente até o orçamento ou o atendimento.",
    desktop: "/projetos/zeus-pet-spa/desktop-1.webp",
    mobile: "/projetos/zeus-pet-spa/mobile-1.webp",
    project: { slug: "zeus-pet-spa", name: "Zeus Pet Spa" },
  },
  {
    icon: ShoppingBag,
    title: "Lojas virtuais",
    text: "Sua vitrine aberta todos os dias, com uma experiência de compra simples e organizada para o seu cliente.",
    desktop: "/servicos/loja-virtual-desktop.webp",
    mobile: "/servicos/loja-virtual-mobile.webp",
  },
];

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const Icon = service.icon;
  return (
    <Reveal delay={index * 90} className="h-full">
      <article className="group/card relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card/60 p-7 transition-colors duration-500 hover:border-primary-glow/50">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-60 mask-b-from-60% mask-b-to-100% opacity-35 transition-opacity duration-500 group-hover/card:opacity-60"
        >
          <div className="absolute top-7 left-7 w-[17rem] overflow-hidden rounded-lg border border-foreground/30 bg-background">
            <div className="flex gap-1 border-b border-foreground/20 bg-muted px-2 py-1.5">
              <span className="size-1 rounded-full bg-foreground/50" />
              <span className="size-1 rounded-full bg-foreground/50" />
              <span className="size-1 rounded-full bg-foreground/50" />
            </div>
            <img
              src={service.desktop}
              alt=""
              width={1440}
              height={900}
              loading="lazy"
              className="aspect-[16/10] w-full object-cover object-top"
            />
          </div>
          <div className="absolute top-20 right-5 w-[4.75rem] overflow-hidden rounded-xl border-2 border-foreground/40 bg-background">
            <img
              src={service.mobile}
              alt=""
              width={585}
              height={1266}
              loading="lazy"
              className="aspect-[9/18] w-full object-cover object-top"
            />
          </div>
        </div>
        <span className="relative mt-40 inline-flex size-12 items-center justify-center rounded-xl border border-border bg-card text-foreground">
          <Icon className="size-5" strokeWidth={1.6} />
        </span>
        <h3 className="relative mt-6 font-display text-lg font-semibold tracking-tight">
          {service.title}
        </h3>
        <p className="relative mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
          {service.text}
        </p>
        {service.project ? (
          <Link
            to="/projetos/$slug"
            params={{ slug: service.project.slug }}
            aria-label={`Ver exemplo: ${service.project.name}`}
            className="relative mt-5 inline-flex items-center gap-1.5 self-start rounded-sm py-1 text-sm font-medium text-foreground/80 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            Ver exemplo
            <ArrowUpRight className="size-4" />
          </Link>
        ) : (
          <p className="relative mt-5 py-1 text-sm text-muted-foreground">Exemplo ilustrativo</p>
        )}
      </article>
    </Reveal>
  );
}

export function Services() {
  return (
    <Section id="servicos" className="bg-surface">
      <SectionHeading
        eyebrow="Serviços"
        title="O formato certo para o momento do seu negócio."
        description="Do primeiro site à loja online, desenvolvemos a solução que melhor atende ao seu objetivo."
      />
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service, index) => (
          <ServiceCard key={service.title} service={service} index={index} />
        ))}
      </div>
    </Section>
  );
}

const differentials: Item[] = [
  {
    icon: Palette,
    title: "Design personalizado",
    text: "Layout criado a partir da identidade da sua marca, para que o site seja reconhecido como seu.",
  },
  {
    icon: Smartphone,
    title: "Responsividade",
    text: "Funciona e fica bonito em celulares, tablets e computadores, sem cortes ou elementos sobrepostos.",
  },
  {
    icon: LayoutTemplate,
    title: "Experiência intuitiva",
    text: "Navegação simples e conteúdo organizado para que o visitante encontre rápido o que procura.",
  },
  {
    icon: Target,
    title: "Foco em conversão",
    text: "Chamadas e botões posicionados para incentivar o contato e o pedido de orçamento.",
  },
];

export function Differentials() {
  return (
    <Section id="diferenciais">
      <SectionHeading
        eyebrow="Diferenciais"
        title="Detalhes que fazem o seu site trabalhar por você."
        align="center"
      />
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {differentials.map((item, index) => (
          <FeatureCard key={item.title} item={item} index={index} />
        ))}
      </div>
    </Section>
  );
}

const steps: Item[] = [
  {
    icon: ClipboardList,
    title: "Planejamento",
    text: "Entendemos o seu negócio, o público e os objetivos do site para definir a estrutura ideal.",
  },
  {
    icon: PenTool,
    title: "Design",
    text: "Criamos o visual das páginas com base na sua identidade e apresentamos para a sua aprovação.",
  },
  {
    icon: Code2,
    title: "Desenvolvimento",
    text: "Transformamos o design aprovado em um site rápido, responsivo e pronto para ser usado.",
  },
  {
    icon: Rocket,
    title: "Publicação",
    text: "Colocamos o site no ar no seu endereço, revisado e funcionando em todos os dispositivos.",
  },
];

export function Process() {
  return (
    <Section id="processo" className="bg-surface">
      <SectionHeading
        eyebrow="Processo"
        title="Do primeiro contato ao site no ar, em quatro etapas."
      />
      <ol className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        <span
          aria-hidden="true"
          className="absolute top-6 right-[12.5%] left-[12.5%] hidden h-px bg-linear-to-r from-transparent via-border to-transparent lg:block"
        />
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <li key={step.title}>
              <Reveal delay={index * 110}>
                <div className="group relative lg:text-center">
                  <span className="relative inline-flex size-12 items-center justify-center rounded-full border border-border bg-background text-foreground transition-all duration-500 group-hover:border-primary-glow group-hover:bg-primary group-hover:shadow-glow">
                    <Icon className="size-5" strokeWidth={1.6} />
                  </span>
                  <p className="mt-6 font-display text-xs font-semibold tracking-[0.26em] text-primary-glow">
                    ETAPA 0{index + 1}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}

export function CallToAction() {
  return (
    <section className="px-5 py-20 sm:px-8 sm:py-28">
      <Reveal className="mx-auto w-full max-w-6xl">
        <div className="relative isolate overflow-hidden rounded-[2rem] border border-border bg-brand px-6 py-16 text-center shadow-card sm:px-12 sm:py-24">
          <img
            src={markAsset.url}
            alt=""
            aria-hidden="true"
            width={352}
            height={499}
            loading="lazy"
            className="pointer-events-none absolute -right-10 -bottom-16 -z-10 h-80 w-auto opacity-10 sm:h-[26rem]"
          />
          <p className="font-display text-xs font-semibold uppercase tracking-[0.28em] text-primary-glow">
            Vamos tirar seu projeto do papel?
          </p>
          <h2 className="mx-auto mt-5 max-w-3xl font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-balance sm:text-5xl">
            SEU PRÓXIMO CLIENTE PODE ESTAR A UM CLIQUE DE DISTÂNCIA.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-muted-foreground sm:text-lg">
            Chame a Odden Web no Instagram, conte sobre o seu negócio e receba uma proposta feita para o seu projeto.
          </p>
          <QuoteLink className="mt-10">
            <InstagramIcon className="size-4" />
            Solicitar meu orçamento
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </QuoteLink>
        </div>
      </Reveal>
    </section>
  );
}

const faqs = [
  {
    q: "Quanto custa um site?",
    a: "O valor depende do tipo de site, da quantidade de páginas e das funcionalidades necessárias. Por isso, cada orçamento é feito sob medida: conte o que você precisa e enviamos uma proposta para o seu projeto.",
  },
  {
    q: "Qual é o prazo de entrega?",
    a: "O prazo varia de acordo com o tamanho e a complexidade do projeto. Ele é definido e combinado com você na etapa de planejamento, antes do início do trabalho.",
  },
  {
    q: "Preciso ter um domínio?",
    a: "O domínio é o endereço do seu site na internet, como suaempresa.com.br. Se você já tem um, publicamos o site nele. Se ainda não tem, orientamos você na escolha e no registro.",
  },
  {
    q: "O site funciona bem em celulares?",
    a: "Sim. Todos os sites são desenvolvidos de forma responsiva, adaptando-se a celulares, tablets e computadores.",
  },
  {
    q: "Como funciona a manutenção depois da publicação?",
    a: "Atualizações e ajustes após a publicação são combinados conforme a necessidade de cada cliente. Fale com a gente para entender a melhor opção para o seu site.",
  },
];

export function Faq() {
  return (
    <Section id="faq">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <SectionHeading
          eyebrow="FAQ"
          title="Dúvidas frequentes."
          description="Não encontrou o que procurava? Envie sua pergunta pelo formulário de contato."
        />
        <Reveal delay={120}>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq) => (
              <AccordionItem key={faq.q} value={faq.q} className="border-border">
                <AccordionTrigger className="py-5 text-left font-display text-base font-semibold hover:no-underline sm:text-lg">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-base leading-relaxed text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </Section>
  );
}
