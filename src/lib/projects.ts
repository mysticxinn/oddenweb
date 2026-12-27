/*
 * Portfólio da Odden Web.
 *
 * Para adicionar um projeto:
 * 1. Crie a pasta public/projetos/<slug>/ e coloque nela as capturas de tela, nomeadas
 *    desktop-1.webp, desktop-2.webp, ... e mobile-1.webp, mobile-2.webp, ...
 *    (desktop em 1440x900 e mobile em 585x1266, ou na mesma proporção).
 * 2. Copie um dos blocos da lista `projects` abaixo e troque os textos.
 * 3. Em `desktop` e `mobile`, escreva uma legenda para cada captura, na ordem dos arquivos.
 *
 * Para adicionar fotos a um projeto existente, salve o próximo arquivo numerado na pasta
 * e acrescente a legenda dele ao final da lista correspondente.
 */

export type ProjectShot = {
  src: string;
  caption: string;
  device: "desktop" | "mobile";
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  name: string;
  /** Ramo de atuação do cliente. */
  segment: string;
  /** Tipo de site entregue. */
  type: string;
  summary: string;
  description: string;
  objective: string;
  features: string[];
  url: string;
  desktop: ProjectShot[];
  mobile: ProjectShot[];
};

const sizes = {
  desktop: { width: 1440, height: 900 },
  mobile: { width: 585, height: 1266 },
} as const;

function shots(slug: string, device: "desktop" | "mobile", captions: string[]): ProjectShot[] {
  return captions.map((caption, index) => ({
    src: `/projetos/${slug}/${device}-${index + 1}.webp`,
    caption,
    device,
    ...sizes[device],
  }));
}

export const projects: Project[] = [
  {
    slug: "clbrum",
    name: "CLBRUM Climatização",
    segment: "Climatização",
    type: "Site comercial",
    summary:
      "Site para empresa de instalação, manutenção e higienização de ar-condicionado, com foco em pedidos de orçamento pelo WhatsApp.",
    description:
      "A CLBRUM atende casas e empresas com instalação, manutenção e higienização de ar-condicionado. O site apresenta cada serviço de forma direta, mostra fotos reais dos trabalhos e mantém o contato sempre a um toque de distância.",
    objective:
      "Apresentar os serviços com clareza e levar o visitante a pedir um orçamento pelo WhatsApp em qualquer ponto da página.",
    features: [
      "Botões de orçamento pelo WhatsApp em todas as seções",
      "Apresentação detalhada dos serviços de instalação, manutenção e higienização",
      "Blocos separados para atendimento residencial e comercial",
      "Galeria de trabalhos realizados com fotos reais",
      "Botão flutuante de WhatsApp e link para o Instagram",
      "Layout responsivo para celulares, tablets e computadores",
    ],
    url: "https://clbrum.lovable.app/",
    desktop: shots("clbrum", "desktop", [
      "Página inicial",
      "Serviços",
      "Atendimento residencial e comercial",
      "Trabalhos realizados",
      "Contato",
    ]),
    mobile: shots("clbrum", "mobile", [
      "Página inicial",
      "Serviços",
      "Atendimento",
      "Trabalhos realizados",
      "Contato",
    ]),
  },
  {
    slug: "restaura-gurias",
    name: "Restaura Gurias",
    segment: "Studio de beleza",
    type: "Site institucional",
    summary:
      "Site para studio de beleza em Canoas, RS, com apresentação dos serviços, galeria e agendamento pelo WhatsApp.",
    description:
      "O Restaura Gurias é um studio de beleza em Canoas, Rio Grande do Sul. O site traduz o cuidado do atendimento em um visual elegante, apresenta os serviços do studio e facilita o pedido de horário.",
    objective:
      "Apresentar o studio e seus serviços e facilitar a solicitação de horário e de orçamento pelo WhatsApp.",
    features: [
      "Formulário para solicitar horário ou orçamento, com serviço, data e horário de preferência",
      "Apresentação dos serviços com atalho para agendar cada um",
      "Galeria de resultados com ampliação das fotos",
      "Seção de dúvidas frequentes",
      "Botões de WhatsApp e link para o Instagram",
      "Layout responsivo para celulares, tablets e computadores",
    ],
    url: "https://restauragurias.lovable.app/",
    desktop: shots("restaura-gurias", "desktop", [
      "Página inicial",
      "Sobre o studio",
      "Serviços",
      "Agendamento",
      "Dúvidas frequentes",
    ]),
    mobile: shots("restaura-gurias", "mobile", [
      "Página inicial",
      "Sobre o studio",
      "Serviços",
      "Agendamento",
      "Dúvidas frequentes",
    ]),
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
