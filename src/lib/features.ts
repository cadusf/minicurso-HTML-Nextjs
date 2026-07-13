export type Feature = {
  icon: string;
  title: string;
  description: string;
  wide?: boolean;
};

export const features: Feature[] = [
  {
    icon: "fa-dumbbell",
    title: "Treino intenso",
    description: "Rotinas criadas para acelerar seus resultados e elevar sua performance.",
  },
  {
    icon: "fa-fire",
    title: "Alta performance",
    description: "Métodos modernos para melhorar força, resistência e condicionamento físico.",
  },
  {
    icon: "fa-trophy",
    title: "Resultados reais",
    description: "Acompanhe sua evolução com foco em disciplina, constância e progresso.",
    wide: true,
  },
];