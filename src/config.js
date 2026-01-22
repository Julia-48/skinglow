/**
 * Arquivo de Configuração - SkinGlow
 * Centralize customizações aqui para facilitar manutenção
 */

// ==========================================
// 🎨 CORES CUSTOMIZÁVEIS
// ==========================================
export const COLORS = {
  primary: "#ff957d",        // Coral/Pêssego
  primaryDark: "#ff6b47",    // Coral mais escuro
  secondary: "#ff4444",      // Vermelho
  accent: "#e84c3d",         // Vermelho escuro
  lightPink: "#ffe6db",      // Coral claro
  nude: "#ffb8a3",           // Coral suave
  softGreen: "#fff0ec",      // Bege muito claro
  softPurple: "#ffe0d5",     // Coral bem claro
  
  // Neutros
  white: "#ffffff",
  grayLight: "#f9f8f7",
  grayMedium: "#e0e0e0",
  grayDark: "#666666",
  text: "#333333",
  
  // Status
  success: "#81c784",
  error: "#ff6b47",
  warning: "#ffb74d",
  info: "#64b5f6",
};

// ==========================================
// 📏 ESPAÇAMENTO
// ==========================================
export const SPACING = {
  xs: "0.25rem",
  sm: "0.5rem",
  md: "1rem",
  lg: "1.5rem",
  xl: "2rem",
  xxl: "3rem",
};

// ==========================================
// 🔤 TIPOGRAFIA
// ==========================================
export const TYPOGRAPHY = {
  family: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto'",
  sizes: {
    sm: "0.875rem",
    base: "1rem",
    lg: "1.125rem",
    xl: "1.5rem",
    xxl: "2rem",
    xxxl: "2.5rem",
  },
  weights: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
};

// ==========================================
// 🎯 MENSAGENS PERSONALIZÁVEIS
// ==========================================
export const MESSAGES = {
  // Home
  home: {
    title: "SkinGlow",
    subtitle: "Sua jornada para uma pele mais saudável e radiante começa aqui.",
    cta: "Começar Agora",
    features: "Por que escolher SkinGlow?",
  },

  // Auth
  auth: {
    login: {
      title: "Bem-vinda de volta!",
      subtitle: "Entre para acessar sua rotina de skincare personalizada",
      submit: "Entrar",
    },
    signup: {
      title: "Crie sua conta",
      subtitle: "Comece sua jornada para uma pele mais saudável",
      submit: "Criar Conta",
    },
    validation: {
      invalidEmail: "E-mail inválido",
      passwordTooShort: "Senha deve ter no mínimo 6 caracteres",
      passwordMismatch: "As senhas não correspondem",
    },
  },

  // Quiz
  quiz: {
    tip: "💡 Responda com honestidade para receber recomendações mais precisas",
    previous: "Anterior",
    next: "Próximo",
    finish: "Ver Resultado",
  },

  // Results
  results: {
    title: "Sua Análise de Pele",
    subtitle: "Aqui está sua rotina de cuidados personalizada",
    morning: "☀️ Rotina Matinal",
    night: "🌙 Rotina Noturna",
    advice: "Conselhos Gerais para Sua Pele",
    recommendations: "Recomendações Importantes",
    retake: "Refazer Questionário",
    backHome: "Voltar para Home",
  },
};

// ==========================================
// 📋 PERGUNTAS DO QUIZ (CENTRALIZADAS)
// ==========================================
export const QUIZ_CONFIG = {
  totalSteps: 6,
  skinTypes: [
    { value: "oleosa", label: "Oleosa", emoji: "🔆" },
    { value: "seca", label: "Seca", emoji: "🏜️" },
    { value: "mista", label: "Mista", emoji: "⚖️" },
    { value: "normal", label: "Normal", emoji: "✨" },
    { value: "sensivel", label: "Sensível", emoji: "🌸" },
  ],
  ageGroups: [
    { value: "18-25", label: "18-25 anos" },
    { value: "26-35", label: "26-35 anos" },
    { value: "36-45", label: "36-45 anos" },
    { value: "46+", label: "46+ anos" },
  ],
};

// ==========================================
// 🔐 CONFIGURAÇÕES DE AUTENTICAÇÃO
// ==========================================
export const AUTH_CONFIG = {
  minPasswordLength: 6,
  emailRegex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  mockLoginTime: 1000, // ms
};

// ==========================================
// 🎨 CONFIGURAÇÕES DE ANIMAÇÃO
// ==========================================
export const ANIMATION = {
  defaultTransition: {
    type: "spring",
    stiffness: 300,
    damping: 20,
  },
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.6 },
  },
  slideUp: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 },
  },
};

// ==========================================
// 📱 BREAKPOINTS
// ==========================================
export const BREAKPOINTS = {
  mobile: 480,
  tablet: 768,
  desktop: 1200,
  wide: 1400,
};

// ==========================================
// 🌐 API ENDPOINTS (para futuro backend)
// ==========================================
export const API_CONFIG = {
  baseURL: process.env.VITE_API_URL || "http://localhost:3001/api",
  endpoints: {
    auth: {
      login: "/auth/login",
      signup: "/auth/signup",
      logout: "/auth/logout",
    },
    quiz: {
      submit: "/quiz/analyze",
      history: "/quiz/history",
    },
    user: {
      profile: "/user/profile",
      update: "/user/update",
    },
  },
  timeout: 10000, // ms
};

// ==========================================
// 🏢 INFORMAÇÕES DA EMPRESA
// ==========================================
export const COMPANY_INFO = {
  name: "SkinGlow",
  tagline: "Sua rotina de skincare personalizada",
  version: "1.0.0",
  email: "contato@skinglow.com",
  social: {
    instagram: "https://instagram.com/skinglow",
    facebook: "https://facebook.com/skinglow",
    twitter: "https://twitter.com/skinglow",
  },
};

// ==========================================
// 🚀 FEATURE FLAGS
// ==========================================
export const FEATURES = {
  darkMode: false,           // Em desenvolvimento
  multiLanguage: false,      // Em desenvolvimento
  PWA: false,                // Em desenvolvimento
  analytics: true,           // Habilitado
  errorTracking: true,       // Habilitado
};

// ==========================================
// ⚙️ CONFIGURAÇÕES GERAIS
// ==========================================
export const APP_CONFIG = {
  appName: "SkinGlow",
  description: "Sua jornada para uma pele mais saudável e radiante",
  logo: "✨",
  favicon: "🌸",
  language: "pt-BR",
  timezone: "America/Sao_Paulo",
};

// ==========================================
// 🧪 DADOS DE TESTE
// ==========================================
export const TEST_DATA = {
  testUser: {
    email: "usuario@teste.com",
    password: "123456",
    name: "Usuário Teste",
  },
  skinProfiles: [
    {
      type: "oleosa",
      answers: {
        skinType: "oleosa",
        acne: "sim",
        darkSpots: "nao",
        sensitivity: "nao",
        currentRoutine: "basica",
        ageGroup: "20-30",
      },
    },
    {
      type: "seca",
      answers: {
        skinType: "seca",
        acne: "nao",
        darkSpots: "nao",
        sensitivity: "sim",
        currentRoutine: "basica",
        ageGroup: "26-35",
      },
    },
  ],
};

// ==========================================
// 💾 EXPORTAR TUDO
// ==========================================
export default {
  COLORS,
  SPACING,
  TYPOGRAPHY,
  MESSAGES,
  QUIZ_CONFIG,
  AUTH_CONFIG,
  ANIMATION,
  BREAKPOINTS,
  API_CONFIG,
  COMPANY_INFO,
  FEATURES,
  APP_CONFIG,
  TEST_DATA,
};
