export const siteConfig = {
  name: "Ordonez Advocacia de Trânsito",
  shortName: "Ordonez",
  domain: "www.ordonezadvocacia.com.br",
  url: "https://www.ordonezadvocacia.com.br",
  description:
    "Advocacia de trânsito com atuação em multas, pontos, suspensão e cassação da CNH, Lei Seca e processos administrativos.",
  whatsapp: "5562984522442",
  phone: "(62) 98452-2442",
  email: "guilherme_ordonez@hotmail.com",
  instagram: "https://www.instagram.com/advguilhermeordonez",
  address: "Edifício Terra Office - Av. C-4, Sala 1506 A - Jardim América, Goiânia - GO, 74265-280",
  businessHours: "Segunda a sexta, das 8h às 18h"
};

export function whatsappUrl(message = "Olá, gostaria de atendimento com a Ordonez Advocacia de Trânsito.") {
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const practiceAreas = [
  {
    title: "Recurso de multa",
    href: "/areas-de-atuacao/recurso-de-multa",
    description:
      "Análise de autuações, notificações, enquadramento legal, prazos e documentos do processo administrativo.",
    highlight: "Multas e autuações"
  },
  {
    title: "Suspensão da CNH",
    href: "/areas-de-atuacao/suspensao-da-cnh",
    description:
      "Orientação em processos de suspensão do direito de dirigir, com atenção à pontuação, infrações e notificações.",
    highlight: "Direito de dirigir"
  },
  {
    title: "Cassação da CNH",
    href: "/areas-de-atuacao/cassacao-da-cnh",
    description:
      "Atuação em processos de cassação, observando fundamentos, origem da penalidade, prazos e direito de defesa.",
    highlight: "Penalidade grave"
  },
  {
    title: "Lei Seca",
    href: "/areas-de-atuacao/lei-seca",
    description:
      "Análise técnica de autos, procedimentos, notificações e documentos relacionados à fiscalização da Lei Seca.",
    highlight: "Bafômetro e recusa"
  },
  {
    title: "Pontuação na CNH",
    href: "/contato",
    description:
      "Avaliação da situação do prontuário do condutor e dos riscos administrativos decorrentes do acúmulo de pontos.",
    highlight: "Análise preventiva"
  },
  {
    title: "Restrições administrativas",
    href: "/contato",
    description:
      "Orientação sobre restrições, bloqueios e medidas administrativas que possam afetar o exercício regular do direito de dirigir.",
    highlight: "Regularidade documental"
  }
];

export const brandAttributes = [
  "Determinação",
  "Dedicação",
  "Elegância",
  "Experiência",
  "Transparência",
  "Honestidade"
];

export const brandValues = [
  {
    title: "Confiança",
    description: "Atendimento conduzido com clareza, segurança e coerência em todas as etapas."
  },
  {
    title: "Competência",
    description: "Análise fundamentada dos documentos, prazos e procedimentos administrativos."
  },
  {
    title: "Transparência",
    description: "Comunicação objetiva sobre possibilidades, limites e caminhos juridicamente adequados."
  },
  {
    title: "Agilidade",
    description: "Resposta rápida, sem improviso: velocidade com critério técnico e responsabilidade."
  }
];

export const processSteps = [
  {
    step: "01",
    title: "Envio dos documentos",
    description: "O cliente encaminha notificações, auto de infração, CNH e demais documentos disponíveis."
  },
  {
    step: "02",
    title: "Análise técnica",
    description: "A equipe verifica prazos, enquadramento, regularidade do procedimento e fase do processo."
  },
  {
    step: "03",
    title: "Orientação estratégica",
    description: "O cliente recebe uma explicação clara sobre alternativas administrativas e próximos passos."
  },
  {
    step: "04",
    title: "Acompanhamento",
    description: "Quando contratado, o caso é acompanhado com atenção às etapas e comunicações do órgão de trânsito."
  }
];

export const articles = [
  {
    title: "CNH suspensa: o que observar antes de agir?",
    slug: "cnh-suspensa-o-que-observar",
    excerpt:
      "Notificação, prazo e regularidade do processo administrativo podem influenciar a estratégia de defesa."
  },
  {
    title: "Multa de trânsito: quando vale analisar o recurso?",
    slug: "multa-de-transito-quando-analisar-recurso",
    excerpt:
      "A análise técnica ajuda a identificar pontos relevantes no auto de infração e nas notificações recebidas."
  },
  {
    title: "Cassação e suspensão da CNH são a mesma coisa?",
    slug: "cassacao-e-suspensao-da-cnh",
    excerpt:
      "Apesar de ambas afetarem o direito de dirigir, são medidas diferentes e exigem cuidados específicos."
  },
  {
    title: "Lei Seca: por que o procedimento importa?",
    slug: "lei-seca-procedimento-importa",
    excerpt:
      "Autos, registros, notificações e prazos precisam ser avaliados antes de qualquer decisão do condutor."
  }
];
