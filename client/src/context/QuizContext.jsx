import { createContext, useContext, useEffect, useState } from "react";
import { getQuizzes, getQuiz } from "./../api/quizzes";

const QuizContext = createContext();

export const QuizProvider = ({ children }) => {
  const [quizzes, setQuizzes] = useState(null);
  const [quiz, setQuiz] = useState(null);
  const [loadingQuizzes, setLoadingQuizzes] = useState(true);
  const [loadingQuiz, setLoadingQuiz] = useState(true);
  const [errorQuizzes, setErrorQuizzes] = useState(null);
  const [errorQuiz, setErrorQuiz] = useState(null);

  const resetQuiz = () => {
    setQuizzes(null);
    setQuiz(null);
    setLoadingQuizzes(true);
    setLoadingQuiz(true);
    setErrorQuizzes(null);
    setErrorQuiz(null);
    loadQuizzes();
  }

  useEffect(() => {
    loadQuizzes();
  }, []);

  const loadQuizzes = async () => {
    try {
      setErrorQuizzes(null);
      setLoadingQuizzes(true);
      const data = await getQuizzes();
      setQuizzes(data);
    } catch (error) {
      setErrorQuizzes(error.message);
    } finally {
      setLoadingQuizzes(false);
    }
  };

  const loadQuiz = async (quizId) => {
    setQuiz(null);
    try {
      setErrorQuiz(null);
      setLoadingQuiz(true);
      const data = await getQuiz(quizId);
      setQuiz(data);
    } catch (error) {
      setErrorQuiz(error.message);
    } finally {
      setLoadingQuiz(false);
    }
  };

  const value = {
    quizzes,
    quiz,
    loadQuizzes,
    loadQuiz,
    loadingQuizzes,
    loadingQuiz,
    errorQuizzes,
    errorQuiz,
    resetQuiz,
  };

  return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>;
};

export const useQuiz = () => useContext(QuizContext);
