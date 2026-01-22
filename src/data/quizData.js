// Perguntas do questionário em ordem de exibição

export const quizQuestions = [
  {
    id: 1,
    question: "Qual é o seu tipo de pele?",
    field: "skinType",
    type: "select",
    options: [
      { value: "oleosa", label: "Oleosa" },
      { value: "seca", label: "Seca" },
      { value: "mista", label: "Mista" },
      { value: "normal", label: "Normal" },
      { value: "sensivel", label: "Sensível" },
    ],
  },
  {
    id: 2,
    question: "Você tem problemas com acne ou espinhas?",
    field: "acne",
    type: "radio",
    options: [
      { value: "sim", label: "Sim" },
      { value: "nao", label: "Não" },
      { value: "ocasional", label: "Ocasionalmente" },
    ],
  },
  {
    id: 3,
    question: "Você tem manchas ou hiperpigmentação?",
    field: "darkSpots",
    type: "radio",
    options: [
      { value: "sim", label: "Sim" },
      { value: "nao", label: "Não" },
      { value: "poucas", label: "Algumas poucas" },
    ],
  },
  {
    id: 4,
    question: "Sua pele é sensível a produtos ou ingredientes?",
    field: "sensitivity",
    type: "radio",
    options: [
      { value: "sim", label: "Sim, muito sensível" },
      { value: "um-pouco", label: "Um pouco sensível" },
      { value: "nao", label: "Não" },
    ],
  },
  {
    id: 5,
    question: "Qual é a sua rotina de cuidados atual?",
    field: "currentRoutine",
    type: "select",
    options: [
      { value: "nenhuma", label: "Não tenho rotina" },
      { value: "basica", label: "Básica (limpeza e hidratação)" },
      { value: "intermediaria", label: "Intermediária (3-5 produtos)" },
      { value: "completa", label: "Completa (6+ produtos)" },
    ],
  },
  {
    id: 6,
    question: "Qual é a sua faixa etária?",
    field: "ageGroup",
    type: "select",
    options: [
      { value: "18-25", label: "18-25 anos" },
      { value: "26-35", label: "26-35 anos" },
      { value: "36-45", label: "36-45 anos" },
      { value: "46+", label: "46+ anos" },
    ],
  },
];

export const totalSteps = quizQuestions.length;
