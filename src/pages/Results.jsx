import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import { useQuiz } from "../context/QuizContext";
import {
  analyzeSkinType,
  generateRoutine,
  getSkincareAdvice,
} from "../data/skinAnalysisLogic.js";
import Button from "../components/Button";
import Card from "../components/Card";
import styles from "../styles/Results.module.css";

const Results = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { answers, skinAnalysis, setSkinAnalysisData } = useQuiz();

  // Redirecionar se não autenticado
  if (!isAuthenticated) {
    navigate("/login");
    return null;
  }

  // Gerar análise de pele se não existir
  useEffect(() => {
    if (!skinAnalysis && answers.skinType) {
      const analysis = analyzeSkinType(answers);
      const routine = generateRoutine(analysis);
      const advice = getSkincareAdvice(analysis);

      setSkinAnalysisData({
        analysis,
        routine,
        advice,
      });
    }
  }, [answers, skinAnalysis, setSkinAnalysisData]);

  if (!skinAnalysis || !answers.skinType) {
    return (
      <div className={styles.results}>
        <div className={styles.container}>
          <p>Carregando resultados...</p>
        </div>
      </div>
    );
  }

  const { analysis, routine, advice } = skinAnalysis;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const skinTypeEmoji = {
    oleosa: "🔆",
    seca: "🏜️",
    mista: "⚖️",
    normal: "✨",
    sensivel: "🌸",
  };

  return (
    <div className={styles.results}>
      <motion.div
        className={styles.container}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.section className={styles.header} variants={itemVariants}>
          <h1>Sua Análise de Pele</h1>
          <p>Aqui está sua rotina de cuidados personalizada</p>
        </motion.section>

        {/* Skin Type */}
        <motion.section
          className={styles.skinTypeSection}
          variants={itemVariants}
        >
          <Card>
            <div className={styles.skinTypeCard}>
              <span className={styles.emoji}>
                {skinTypeEmoji[analysis.skinType] || "✨"}
              </span>
              <h2>Tipo de Pele: {analysis.skinType.toUpperCase()}</h2>
              <div className={styles.concerns}>
                {analysis.concerns.length > 0 ? (
                  <>
                    <p>Suas principais preocupações:</p>
                    <div className={styles.concernsList}>
                      {analysis.concerns.map((concern, idx) => (
                        <span key={idx} className={styles.concernBadge}>
                          {concern === "acne" && "💥 Acne"}
                          {concern === "manchas" && "⚫ Manchas"}
                        </span>
                      ))}
                    </div>
                  </>
                ) : (
                  <p>Sua pele parece estar bem equilibrada! ✨</p>
                )}
              </div>
            </div>
          </Card>
        </motion.section>

        {/* Morning Routine */}
        <motion.section
          className={styles.routineSection}
          variants={itemVariants}
        >
          <h2 className={styles.routineTitle}>☀️ Rotina Matinal</h2>
          <div className={styles.stepsGrid}>
            <Card hoverable className={styles.step}>
              <div className={styles.stepNumber}>1</div>
              <h3>Limpeza</h3>
              <p>{routine.morning.cleanser}</p>
              <div className={styles.stepTip}>
                💡 Passe delicadamente com movimentos circulares
              </div>
            </Card>

            <Card hoverable className={styles.step}>
              <div className={styles.stepNumber}>2</div>
              <h3>Tratamento</h3>
              <p>{routine.morning.treatment}</p>
              <div className={styles.stepTip}>
                💡 Aguarde 2 minutos antes do próximo produto
              </div>
            </Card>

            <Card hoverable className={styles.step}>
              <div className={styles.stepNumber}>3</div>
              <h3>Hidratação</h3>
              <p>{routine.morning.hydration}</p>
              <div className={styles.stepTip}>
                💡 Use de dia 5 para a pele absorver bem
              </div>
            </Card>

            <Card hoverable className={styles.step}>
              <div className={styles.stepNumber}>4</div>
              <h3>Proteção Solar</h3>
              <p>{routine.morning.sunscreen}</p>
              <div className={styles.stepTip}>
                💡 ESSENCIAL! Reaplicar a cada 2 horas
              </div>
            </Card>
          </div>

          <div className={styles.tipsBox}>
            <h4>Dicas para melhorar:</h4>
            <ul>
              {routine.morning.tips.map((tip, idx) => (
                <li key={idx}>{tip}</li>
              ))}
            </ul>
          </div>
        </motion.section>

        {/* Night Routine */}
        <motion.section
          className={styles.routineSection}
          variants={itemVariants}
        >
          <h2 className={styles.routineTitle}>🌙 Rotina Noturna</h2>
          <div className={styles.stepsGrid}>
            <Card hoverable className={styles.step}>
              <div className={styles.stepNumber}>1</div>
              <h3>Limpeza</h3>
              <p>{routine.night.cleanser}</p>
              <div className={styles.stepTip}>
                💡 Use mais tempo para dissolver maquiagem
              </div>
            </Card>

            <Card hoverable className={styles.step}>
              <div className={styles.stepNumber}>2</div>
              <h3>Tratamento</h3>
              <p>{routine.night.treatment}</p>
              <div className={styles.stepTip}>
                💡 Mais potente durante o sono da pele
              </div>
            </Card>

            <Card hoverable className={styles.step}>
              <div className={styles.stepNumber}>3</div>
              <h3>Hidratação Noturna</h3>
              <p>{routine.night.hydration}</p>
              <div className={styles.stepTip}>
                💡 Deixe um tempo para absorver antes de dormir
              </div>
            </Card>
          </div>

          <div className={styles.tipsBox}>
            <h4>Dicas para melhorar:</h4>
            <ul>
              {routine.night.tips.map((tip, idx) => (
                <li key={idx}>{tip}</li>
              ))}
            </ul>
          </div>
        </motion.section>

        {/* General Advice */}
        <motion.section
          className={styles.adviceSection}
          variants={itemVariants}
        >
          <h2>Conselhos Gerais para Sua Pele</h2>

          <div className={styles.adviceGrid}>
            <Card className={styles.adviceCard}>
              <h3>Tipo de Pele: {analysis.skinType}</h3>
              <ul>
                {advice.skinTypeAdvice.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </Card>

            {advice.concernAdvice.length > 0 && (
              <Card className={styles.adviceCard}>
                <h3>Manejo de Preocupações</h3>
                <ul>
                  {advice.concernAdvice.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </Card>
            )}
          </div>
        </motion.section>

        {/* Recommendations */}
        <motion.section
          className={styles.recommendationsSection}
          variants={itemVariants}
        >
          <Card className={styles.recommendationCard}>
            <h3>Recomendações Importantes</h3>
            <p>
              <strong>Frequência:</strong> {routine.recommendations.frequency}
            </p>
            <p>
              <strong>Dica Extra:</strong> {routine.recommendations.additional}
            </p>
            <p>
              <strong>Atenção:</strong> {routine.recommendations.warning}
            </p>
          </Card>
        </motion.section>

        {/* Actions */}
        <motion.section className={styles.actions} variants={itemVariants}>
          <Button
            variant="primary"
            size="large"
            onClick={() => navigate("/quiz")}
          >
            Refazer Questionário
          </Button>
          <Button
            variant="secondary"
            size="large"
            onClick={() => navigate("/")}
          >
            Voltar para Home
          </Button>
        </motion.section>
      </motion.div>
    </div>
  );
};

export default Results;
