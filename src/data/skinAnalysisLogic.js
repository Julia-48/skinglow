// Lógica para análise de tipo de pele e geração de rotina personalizada

export const analyzeSkinType = (answers) => {
  const {
    skinType,
    acne,
    darkSpots,
    sensitivity,
    currentRoutine,
    ageGroup,
  } = answers;

  // Categorias principais
  let primaryType = skinType || "mista";
  let concerns = [];
  let sensibilityLevel = sensitivity === "sim" ? "alta" : "baixa";

  // Adicionar preocupações
  if (acne === "sim") concerns.push("acne");
  if (darkSpots === "sim") concerns.push("manchas");

  return {
    skinType: primaryType,
    concerns,
    sensibilityLevel,
    ageGroup: ageGroup || "20-30",
    currentRoutine: currentRoutine || "básica",
  };
};

export const generateRoutine = (skinProfile) => {
  const { skinType, concerns, sensibilityLevel, ageGroup } = skinProfile;

  // Banco de dados de produtos
  const productDatabase = {
    morning: {
      cleanser: {
        normal:
          "Limpador suave em gel - Remove impurezas sem ressecar",
        oily:
          "Espuma limpadora - Controla oleosidade",
        dry: "Leite demaquilante - Hidrata enquanto limpa",
        sensitive:
          "Água micelar - Gentil e eficaz",
      },
      treatment: {
        acne: "Tônico com ácido salicílico - Reduz bactérias",
        "dark-spots":
          "Sérum com vitamina C - Clareia manchas",
        antiaging:
          "Sérum peptídeo - Firmeza e luminosidade",
        hydration: "Hidratante leve - Prepara a pele",
      },
      hydration: {
        light: "Gel hidratante - Absorção rápida",
        medium: "Hidratante fluido - Equilíbrio perfeito",
        heavy: "Creme hidratante - Nutrição profunda",
      },
      sunscreen:
        "Protetor solar FPS 50+ - Proteção essencial",
    },
    night: {
      cleanser: {
        normal:
          "Óleo limpador - Dissolve maquiagem e impurezas",
        oily: "Gel de limpeza profunda - Remove resíduos do dia",
        dry: "Leite demaquilante noturno - Restaurador",
        sensitive:
          "Água micelar noturna - Suave e eficaz",
      },
      treatment: {
        acne: "Máscara de argila - Purificante",
        "dark-spots":
          "Retinol suave - Regeneração celular",
        antiaging: "Creme anti-rugas - Ação intensiva",
        hydration: "Essência hidratante - Penetração profunda",
      },
      hydration: {
        light: "Gel hidratante noturno - Recuperação rápida",
        medium: "Hidratante cremoso - Repouso nutritivo",
        heavy:
          "Máscara noturna - Nutrição intensiva",
      },
    },
  };

  // Selecionar hidratação baseado no tipo
  let hydrationLevel = "medium";
  if (skinType === "seca") hydrationLevel = "heavy";
  if (skinType === "oleosa") hydrationLevel = "light";

  // Selecionar tratamentos
  let treatment = "hydration";
  if (concerns.includes("acne")) treatment = "acne";
  if (concerns.includes("manchas")) treatment = "dark-spots";
  if (ageGroup === "40+") treatment = "antiaging";

  return {
    morning: {
      cleanser:
        productDatabase.morning.cleanser[skinType] ||
        productDatabase.morning.cleanser.normal,
      treatment:
        productDatabase.morning.treatment[treatment] ||
        productDatabase.morning.treatment.hydration,
      hydration:
        productDatabase.morning.hydration[hydrationLevel],
      sunscreen: productDatabase.morning.sunscreen,
      tips: [
        "Aplique a limpeza com movimentos circulares",
        "Aguarde 2 minutos entre cada produto",
        "Finalize sempre com protetor solar",
      ],
    },
    night: {
      cleanser:
        productDatabase.night.cleanser[skinType] ||
        productDatabase.night.cleanser.normal,
      treatment:
        productDatabase.night.treatment[treatment] ||
        productDatabase.night.treatment.hydration,
      hydration:
        productDatabase.night.hydration[hydrationLevel],
      tips: [
        "Use a máscara 2-3 vezes por semana",
        "Deixe os produtos absorverem por 5 minutos",
        "Durma bem para melhor regeneração",
      ],
    },
    recommendations: {
      frequency: "Use consistentemente por 4 semanas para ver resultados",
      additional:
        "Aumente sua ingestão de água e use protetor solar diariamente",
      warning:
        sensibilityLevel === "alta"
          ? "Faça teste de alergia antes de novos produtos"
          : "Continue monitorando sua pele",
    },
  };
};

export const getSkincareAdvice = (skinProfile) => {
  const { skinType, concerns, sensibilityLevel } = skinProfile;

  const advice = {
    oily: [
      "Lave o rosto 2 vezes ao dia com água morna",
      "Use produtos oil-free e não-comedogênicos",
      "Aplique hidratante mesmo com pele oleosa",
      "Evite tocar o rosto durante o dia",
    ],
    dry: [
      "Limite lavagens a 1-2 vezes ao dia",
      "Use água morna, não quente",
      "Aplique hidratante imediatamente após lavar",
      "Considere usar umidificador de ar",
    ],
    mista: [
      "Adapte produtos para diferentes zonas",
      "Use tratamentos específicos onde necessário",
      "Mantenha rotina consistente",
      "Observe como sua pele reage aos produtos",
    ],
    sensitive: [
      "Introduza um produto novo por vez",
      "Evite fragrâncias e álcool",
      "Use protetor solar diariamente",
      "Consulte um dermatologista se irritação persistir",
    ],
  };

  const concernAdvice = {
    acne: "Busque produtos com ácido salicílico ou peróxido de benzoíla",
    manchas:
      "Use vitamina C de manhã e retinol à noite",
    aging: "Inclua retinol e peptídeos na rotina",
  };

  return {
    skinTypeAdvice: advice[skinType] || advice.mista,
    concernAdvice: concerns.map(
      (concern) => concernAdvice[concern] || ""
    ),
  };
};
