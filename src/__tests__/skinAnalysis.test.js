/**
 * Exemplos de testes para SkinGlow
 * Para usar esses testes, instale vitest: npm install -D vitest
 * Execute com: npm test
 */

import { describe, it, expect } from "vitest";
import {
  analyzeSkinType,
  generateRoutine,
  getSkincareAdvice,
} from "../data/skinAnalysisLogic";

describe("Skin Analysis Logic", () => {
  describe("analyzeSkinType", () => {
    it("deve analisar corretamente um tipo de pele oleosa com acne", () => {
      const answers = {
        skinType: "oleosa",
        acne: "sim",
        darkSpots: "nao",
        sensitivity: "nao",
        currentRoutine: "basica",
        ageGroup: "20-30",
      };

      const result = analyzeSkinType(answers);

      expect(result.skinType).toBe("oleosa");
      expect(result.concerns).toContain("acne");
      expect(result.sensibilityLevel).toBe("baixa");
    });

    it("deve identificar pele sensível corretamente", () => {
      const answers = {
        skinType: "sensivel",
        acne: "nao",
        darkSpots: "nao",
        sensitivity: "sim",
        currentRoutine: "basica",
        ageGroup: "26-35",
      };

      const result = analyzeSkinType(answers);

      expect(result.sensibilityLevel).toBe("alta");
    });

    it("deve listar múltiplas preocupações", () => {
      const answers = {
        skinType: "mista",
        acne: "sim",
        darkSpots: "sim",
        sensitivity: "um-pouco",
        currentRoutine: "intermediaria",
        ageGroup: "36-45",
      };

      const result = analyzeSkinType(answers);

      expect(result.concerns.length).toBeGreaterThan(0);
      expect(result.concerns).toContain("acne");
      expect(result.concerns).toContain("manchas");
    });
  });

  describe("generateRoutine", () => {
    it("deve gerar uma rotina com etapas de manhã e noite", () => {
      const skinProfile = {
        skinType: "oleosa",
        concerns: ["acne"],
        sensibilityLevel: "baixa",
        ageGroup: "20-30",
        currentRoutine: "basica",
      };

      const routine = generateRoutine(skinProfile);

      expect(routine.morning).toBeDefined();
      expect(routine.night).toBeDefined();
      expect(routine.morning.cleanser).toBeDefined();
      expect(routine.morning.treatment).toBeDefined();
      expect(routine.morning.hydration).toBeDefined();
      expect(routine.morning.sunscreen).toBeDefined();
    });

    it("deve incluir recomendações gerais", () => {
      const skinProfile = {
        skinType: "seca",
        concerns: [],
        sensibilityLevel: "alta",
        ageGroup: "46+",
        currentRoutine: "completa",
      };

      const routine = generateRoutine(skinProfile);

      expect(routine.recommendations).toBeDefined();
      expect(routine.recommendations.frequency).toBeDefined();
      expect(routine.recommendations.additional).toBeDefined();
      expect(routine.recommendations.warning).toBeDefined();
    });
  });

  describe("getSkincareAdvice", () => {
    it("deve fornecer conselhos específicos para pele oleosa", () => {
      const skinProfile = {
        skinType: "oleosa",
        concerns: [],
        sensibilityLevel: "baixa",
      };

      const advice = getSkincareAdvice(skinProfile);

      expect(advice.skinTypeAdvice).toBeDefined();
      expect(Array.isArray(advice.skinTypeAdvice)).toBe(true);
      expect(advice.skinTypeAdvice.length).toBeGreaterThan(0);
    });

    it("deve incluir conselhos para preocupações identificadas", () => {
      const skinProfile = {
        skinType: "mista",
        concerns: ["acne", "manchas"],
        sensibilityLevel: "um-pouco",
      };

      const advice = getSkincareAdvice(skinProfile);

      expect(advice.concernAdvice).toBeDefined();
      expect(advice.concernAdvice.length).toBeGreaterThan(0);
    });
  });
});

describe("Validation Functions", () => {
  describe("Email Validation", () => {
    it("deve validar emails corretos", () => {
      const validEmails = [
        "usuario@email.com",
        "teste.usuario@domain.co.uk",
        "nome+teste@example.com",
      ];

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      validEmails.forEach((email) => {
        expect(emailRegex.test(email)).toBe(true);
      });
    });

    it("deve rejeitar emails inválidos", () => {
      const invalidEmails = [
        "usuario@",
        "@email.com",
        "usuario.email",
        "usuario@.com",
      ];

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      invalidEmails.forEach((email) => {
        expect(emailRegex.test(email)).toBe(false);
      });
    });
  });
});
