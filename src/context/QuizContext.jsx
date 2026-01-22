import React, { createContext, useState, useContext } from "react";

const QuizContext = createContext();

export const QuizProvider = ({ children }) => {
  const [answers, setAnswers] = useState({
    skinType: "",
    acne: "",
    darkSpots: "",
    sensitivity: "",
    currentRoutine: "",
    ageGroup: "",
  });

  const [skinAnalysis, setSkinAnalysis] = useState(null);

  const updateAnswer = (field, value) => {
    setAnswers((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const resetAnswers = () => {
    setAnswers({
      skinType: "",
      acne: "",
      darkSpots: "",
      sensitivity: "",
      currentRoutine: "",
      ageGroup: "",
    });
    setSkinAnalysis(null);
  };

  const setSkinAnalysisData = (data) => {
    setSkinAnalysis(data);
  };

  return (
    <QuizContext.Provider
      value={{
        answers,
        updateAnswer,
        resetAnswers,
        skinAnalysis,
        setSkinAnalysisData,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
};

export const useQuiz = () => {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error("useQuiz deve ser usado dentro de QuizProvider");
  }
  return context;
};
