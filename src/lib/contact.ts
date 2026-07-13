export const contactChannels = [
  {
    icon: "fa-envelope",
    label: "Email",
    value: "ola@titan.fit",
    href: "mailto:ola@titan.fit",
    description: "Resposta em até 24h úteis",
  },
  {
    icon: "fa-comments",
    label: "Discord",
    value: "Comunidade TITAN",
    href: "#",
    description: "Suporte em tempo real da turma",
  },
  {
    icon: "fa-calendar-check",
    label: "Agendar call",
    value: "30 min grátis",
    href: "#",
    description: "Para planos Pro e Elite",
  },
] as const;

export const officeHours = {
  weekdays: "Seg–Sex, 9h–18h (BRT)",
  status: "Atendimento ao vivo",
  timezone: "America/Sao_Paulo",
} as const;

export const subjectOptions = [
  { value: "geral", label: "Dúvida geral" },
  { value: "pro", label: "Plano Pro" },
  { value: "elite", label: "Elite / vendas" },
  { value: "suporte", label: "Suporte técnico" },
  { value: "palestra", label: "Palestra ou parceria" },
] as const;