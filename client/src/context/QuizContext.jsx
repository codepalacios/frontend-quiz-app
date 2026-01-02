import { createContext, useContext, useEffect, useState } from "react";
import { getQuizzes, getQuiz } from "./../api/quizzes";

const QuizContext = createContext();

export const QuizProvider = ({ children }) => {
  const [quizzes, setQuizzes] = useState(null);
  const [isLoadingQuizzes, setIsLoadingQuizzes] = useState(true);
  const [errorQuizzes, setErrorQuizzes] = useState(null);
  const [quiz, setQuiz] = useState(null);
  const [isLoadingQuiz, setIsLoadingQuiz] = useState(true);
  const [errorQuiz, setErrorQuiz] = useState(null);

  useEffect(() => {
    loadQuizzes();
  }, []);

  const loadQuizzes = async () => {
    try {
      setErrorQuizzes(null);
      setIsLoadingQuizzes(true);
      const data = await getQuizzes();
      setQuizzes(data);
    } catch (error) {
      setErrorQuizzes(error.message);
    } finally {
      setIsLoadingQuizzes(false);
    }
  };

  const loadQuiz = async (quizId) => {
    setQuiz(null);
    try {
      setErrorQuiz(null);
      setIsLoadingQuiz(true);
      const data = await getQuiz(quizId);
      setQuiz(data);
    } catch (error) {
      setErrorQuiz(error.message);
    } finally {
      setIsLoadingQuiz(false);
    }
  };

  const resetQuiz = () => {
    // Resets quiz state and reloads quizzes to ensure Home has data
    setQuizzes(null);
    setIsLoadingQuizzes(true);
    setErrorQuizzes(null);
    setQuiz(null);
    setIsLoadingQuiz(true);
    setErrorQuiz(null);
    loadQuizzes();
  };

  const value = {
    quizzes,
    isLoadingQuizzes,
    errorQuizzes,
    loadQuizzes,
    quiz,
    isLoadingQuiz,
    errorQuiz,
    loadQuiz,
    resetQuiz,
  };

  return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>;
};

export const useQuiz = () => useContext(QuizContext);
