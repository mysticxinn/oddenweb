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
    url: "https://restauragurias.vercel.app/",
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
  {
    slug: "barbearia-do-centro",
    name: "Barbearia do Centro",
    segment: "Barbearia",
    type: "Site institucional",
    summary:
      "Site para barbearia no Centro de Canoas, RS, com serviços, galeria de cortes e agendamento pelo WhatsApp.",
    description:
      "A Barbearia do Centro atende no Centro de Canoas, Rio Grande do Sul, com corte de cabelo e barba. O site apresenta os serviços, mostra a galeria de cortes e deixa o agendamento a poucos toques, com a mensagem já pronta para o WhatsApp.",
    objective:
      "Apresentar a barbearia e levar o visitante a agendar um horário pelo WhatsApp já com o serviço escolhido.",
    features: [
      "Agendamento pelo WhatsApp com mensagem pronta para o serviço escolhido",
      "Lista de serviços com botão de agendar em cada um",
      "Galeria de cortes com ampliação das fotos",
      "Localização com mapa e horários de funcionamento",
      "Seção de dúvidas frequentes",
      "Layout responsivo para celulares, tablets e computadores",
    ],
    url: "https://barbearia-do-centro.mysticfelipe25092010.workers.dev",
    desktop: shots("barbearia-do-centro", "desktop", [
      "Página inicial",
      "Serviços",
      "Galeria de cortes",
      "Sobre a barbearia",
      "Agendamento",
    ]),
    mobile: shots("barbearia-do-centro", "mobile", [
      "Página inicial",
      "Serviços",
      "Galeria de cortes",
      "Sobre a barbearia",
      "Agendamento",
    ]),
  },
  {
    slug: "mr-rocha-barber",
    name: "Mr. Rocha Barbearia",
    segment: "Barbearia",
    type: "Site institucional",
    summary:
      "Site para barbearia em Canoas, RS, com apresentação dos serviços, galeria e agendamento pelo WhatsApp.",
    description:
      "A Mr. Rocha Barbearia fica em Canoas, Rio Grande do Sul. O site tem um visual escuro com detalhes dourados, apresenta os serviços de corte e barba de forma interativa e mantém o agendamento sempre à mão.",
    objective:
      "Transmitir a identidade da barbearia e facilitar o agendamento de horário pelo WhatsApp.",
    features: [
      "Botões de agendamento pelo WhatsApp em toda a página",
      "Escolha interativa entre os serviços de corte e barba",
      "Galeria com fotos do ambiente e dos trabalhos",
      "Seção de avaliações de clientes",
      "Endereço, horários, WhatsApp e Instagram reunidos no contato",
      "Layout responsivo para celulares, tablets e computadores",
    ],
    url: "https://mrrochabarber.vitorfellipebrum.workers.dev",
    desktop: shots("mr-rocha-barber", "desktop", [
      "Página inicial",
      "Serviços",
      "Experiência",
      "Galeria",
      "Contato",
    ]),
    mobile: shots("mr-rocha-barber", "mobile", [
      "Página inicial",
      "Serviços",
      "Experiência",
      "Galeria",
      "Contato",
    ]),
  },
  {
    slug: "zeus-pet-spa",
    name: "Zeus Pet Spa",
    segment: "Banho e tosa",
    type: "Site comercial",
    summary:
      "Site para banho e tosa em Canoas, RS, com serviços, vitrine de produtos e agendamento pelo WhatsApp.",
    description:
      "A Zeus Pet Spa oferece banho e tosa para cães e gatos em Canoas, Rio Grande do Sul. O site tem um visual claro e acolhedor, apresenta os serviços e os produtos da loja e leva o tutor direto para o WhatsApp.",
    objective:
      "Apresentar os serviços e produtos e facilitar o agendamento e a consulta de disponibilidade pelo WhatsApp.",
    features: [
      "Agendamento de horário pelo WhatsApp",
      "Apresentação dos serviços de banho, tosa, cuidados e higiene",
      "Vitrine de produtos por categoria, com consulta de disponibilidade pelo WhatsApp",
      "Galeria de fotos",
      "Contato com mapa, telefone e Instagram",
      "Layout responsivo para celulares, tablets e computadores",
    ],
    url: "https://zeuspetspa.mysticfelipe25092010.workers.dev",
    desktop: shots("zeus-pet-spa", "desktop", [
      "Página inicial",
      "Serviços",
      "Produtos",
      "Sobre",
      "Contato",
    ]),
    mobile: shots("zeus-pet-spa", "mobile", [
      "Página inicial",
      "Serviços",
      "Produtos",
      "Sobre",
      "Contato",
    ]),
  },
  {
    slug: "mundo-da-grama",
    name: "Mundo da Grama",
    segment: "Grama sintética",
    type: "Site comercial",
    summary:
      "Site para empresa de venda e instalação de grama sintética no RS, com galeria de projetos e pedido de orçamento pelo WhatsApp.",
    description:
      "A Mundo da Grama vende e instala grama sintética para casas e empresas no Rio Grande do Sul e em outras regiões. O site valoriza as fotos dos ambientes, apresenta as soluções residenciais e comerciais e explica cada etapa, do primeiro contato à instalação.",
    objective:
      "Apresentar as soluções e os projetos da empresa e levar o visitante a pedir um orçamento pelo WhatsApp.",
    features: [
      "Formulário de orçamento que monta a mensagem para o WhatsApp",
      "Soluções separadas para ambientes residenciais e comerciais",
      "Galeria de projetos com filtro por piscinas, jardins e espaço kids",
      "Explicação do atendimento em três etapas",
      "Botão flutuante de orçamento pelo WhatsApp",
      "Layout responsivo para celulares, tablets e computadores",
    ],
    url: "https://mundodagrama.vercel.app/",
    desktop: shots("mundo-da-grama", "desktop", [
      "Página inicial",
      "Soluções",
      "Projetos",
      "Diferenciais",
      "Orçamento",
    ]),
    mobile: shots("mundo-da-grama", "mobile", [
      "Página inicial",
      "Soluções",
      "Projetos",
      "Diferenciais",
      "Orçamento",
    ]),
  },
  {
    slug: "volu-audio",
    name: "Volu Áudio",
    segment: "Loja de áudio",
    type: "Loja virtual",
    summary:
      "Loja virtual demonstrativa de fones, caixas de som e hi-fi, com catálogo, carrinho, cálculo de frete e painel do lojista.",
    description:
      "A Volu Áudio é uma loja fictícia, criada como projeto demonstrativo de e-commerce. O site tem visual escuro com detalhes em azul elétrico e reproduz a compra do começo ao fim, da escolha do produto ao acompanhamento do pedido. Os produtos e pedidos são exemplos, e nenhuma compra é cobrada.",
    objective:
      "Demonstrar como uma loja virtual completa pode funcionar, tanto para quem compra quanto para quem administra os pedidos.",
    features: [
      "Catálogo com busca, categorias e filtros",
      "Página de produto com escolha de cor",
      "Carrinho com cupom de desconto e simulação de frete pelo CEP",
      "Fechamento de pedido demonstrativo com Pix, cartão ou boleto",
      "Acompanhamento de cada etapa do pedido",
      "Painel do lojista com pedidos e estoque",
      "Layout responsivo para celulares, tablets e computadores",
    ],
    url: "https://volu-nu.vercel.app/",
    desktop: shots("volu-audio", "desktop", [
      "Página inicial",
      "Catálogo de produtos",
      "Página do produto",
      "Carrinho",
      "Painel do lojista",
    ]),
    mobile: shots("volu-audio", "mobile", [
      "Página inicial",
      "Catálogo de produtos",
      "Página do produto",
      "Carrinho",
      "Painel do lojista",
    ]),
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
