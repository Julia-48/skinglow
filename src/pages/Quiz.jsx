import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import { useQuiz } from "../context/QuizContext";
import { quizQuestions, totalSteps } from "../data/quizData.js";
import Button from "../components/Button";
import ProgressBar from "../components/ProgressBar";
import styles from "../styles/Quiz.module.css";

const Quiz = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { answers, updateAnswer } = useQuiz();
  const [currentStep, setCurrentStep] = useState(1);

  // Redirecionar se não autenticado
  if (!isAuthenticated) {
    navigate("/login");
    return null;
  }

  const currentQuestion = quizQuestions[currentStep - 1];
  const isLastStep = currentStep === totalSteps;
  const isFirstStep = currentStep === 1;
  const isAnswered = answers[currentQuestion.field] !== "";

  const handleNext = () => {
    if (isAnswered && !isLastStep) {
      setCurrentStep(currentStep + 1);
      window.scrollTo(0, 0);
    }
  };

  const handlePrevious = () => {
    if (!isFirstStep) {
      setCurrentStep(currentStep - 1);
      window.scrollTo(0, 0);
    }
  };

  const handleFinish = () => {
    if (isAnswered) {
      navigate("/results");
    }
  };

  const handleOptionChange = (value) => {
    updateAnswer(currentQuestion.field, value);
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
    exit: {
      opacity: 0,
      y: -20,
      transition: { duration: 0.3 },
    },
  };

  return (
    <div className={styles.quiz}>
      <div className={styles.container}>
        <ProgressBar current={currentStep} total={totalSteps} />

        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={styles.questionContainer}
          >
            <h2 className={styles.question}>
              {currentQuestion.question}
            </h2>

            <div className={styles.optionsContainer}>
              {currentQuestion.type === "radio" && (
                <div className={styles.radioOptions}>
                  {currentQuestion.options.map((option) => (
                    <label
                      key={option.value}
                      className={`${styles.radioLabel} ${
                        answers[currentQuestion.field] === option.value
                          ? styles.selected
                          : ""
                      }`}
                    >
                      <input
                        type="radio"
                        name={currentQuestion.field}
                        value={option.value}
                        checked={
                          answers[currentQuestion.field] === option.value
                        }
                        onChange={(e) =>
                          handleOptionChange(e.target.value)
                        }
                      />
                      <span className={styles.radioCustom}></span>
                      <span className={styles.labelText}>
                        {option.label}
                      </span>
                    </label>
                  ))}
                </div>
              )}

              {currentQuestion.type === "select" && (
                <select
                  value={answers[currentQuestion.field]}
                  onChange={(e) => handleOptionChange(e.target.value)}
                  className={styles.select}
                >
                  <option value="">Selecione uma opção</option>
                  {currentQuestion.options.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className={styles.navigationButtons}>
          <Button
            variant="ghost"
            size="medium"
            onClick={handlePrevious}
            disabled={isFirstStep}
          >
            Anterior
          </Button>

          {isLastStep ? (
            <Button
              variant="primary"
              size="medium"
              onClick={handleFinish}
              disabled={!isAnswered}
            >
              Ver Resultado
            </Button>
          ) : (
            <Button
              variant="primary"
              size="medium"
              onClick={handleNext}
              disabled={!isAnswered}
            >
              Próximo
            </Button>
          )}
        </div>

        <div className={styles.tips}>
          <p className={styles.tipsText}>
            💡 Responda com honestidade para receber recomendações mais
            precisas
          </p>
        </div>
      </div>
    </div>
  );
};

export default Quiz;
