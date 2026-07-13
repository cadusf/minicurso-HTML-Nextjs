export type Plano = {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number | null;
  features: string[];
  missing?: string[];
  cta: string;
  ctaHref: string;
  highlighted?: boolean;
  icon: string;
};

export const plans: Plano[] = [
  {
    id: "starter",
    name: "Starter",
    description: "Ideal para começar sua jornada fitness",
    monthlyPrice: 29.99,
    features: [
      "1 treino personalizado",
      "Acesso à comunidade",
      "App TITAN",
      "Suporte da comunidade",
      "Avaliação inicial",
      "Grupo de estudos",
    ],
    cta: "Começar agora",
    ctaHref: "#",
    icon: "fa-dumbbell",
  },
  {
    id: "pro",
    name: "Pro",
    description: "Para quem quer evolução consistente",
    monthlyPrice: 99.99,
    features: [
      "Treinos ilimitados",
      "Acompanhamento semanal",
      "App TITAN Pro",
      "Suporte prioritário",
      "Avaliação mensal",
      "Grupo VIP no WhatsApp",
    ],
    cta: "Quero evoluir",
    ctaHref: "#",
    highlighted: true,
    icon: "fa-fire",
  },
  {
    id: "elite",
    name: "Elite",
    description: "Performance máxima para atletas",
    monthlyPrice: null,
    features: [
      "Treinos ilimitados",
      "Acompanhamento diário",
      "App TITAN Elite",
      "Suporte dedicado 24/7",
      "Avaliação com bioimpedância",
      "Consultoria nutricional",
      "Kit TITAN exclusivo",
      "SLA de performance",
    ],
    cta: "Falar com especialista",
    ctaHref: "#",
    icon: "fa-trophy",
  },
];

export const comparisonRows = [
  { feature: "Treinos personalizados", starter: "1", pro: "Ilimitados", elite: "Ilimitados" },
  { feature: "Acompanhamento", starter: "Comunitário", pro: "Semanal", elite: "Diário" },
  { feature: "App TITAN", starter: true, pro: true, elite: true },
  { feature: "Avaliação física", starter: false, pro: true, elite: true },
  { feature: "Nutricionista", starter: false, pro: false, elite: true },
  { feature: "SLA de performance", starter: false, pro: false, elite: true },
] as const;

export const pricingFaqs = [
  {
    question: "Posso mudar de plano a qualquer momento?",
    answer:
      "Sim. Upgrades entram em vigor imediatamente; downgrades aplicam-se no próximo ciclo de faturação.",
  },
  {
    question: "O plano Starter é realmente acessível?",
    answer:
      "Sim — é o ponto de partida perfeito para começar sua jornada fitness com a TITAN.",
  },
  {
    question: "Há desconto para atletas ou estudantes?",
    answer:
      "Oferecemos 50% no plano Pro para estudantes com email .edu e atletas amadores. Entre em contato para ativar.",
  },
  {
    question: "Como funciona o faturamento anual?",
    answer:
      "Pague 10 meses e use 12 — equivalente a ~17% de desconto em relação ao mensal.",
  },
] as const;