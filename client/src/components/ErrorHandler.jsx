import { useQuiz } from "../context/QuizContext";

function ErrorHandler({ type, quizId }) {
  const { loadQuizzes, loadQuiz } = useQuiz();

  const handleRetry = () => {
    if (type === "quizzes") {
      loadQuizzes();
    }

    if (type === "quiz" && quizId) {
      loadQuiz(quizId);
    }
  };

  return (
    <>
      <p>Could not load {type}</p>
      <button onClick={handleRetry}>Try again</button>
    </>
  );
}

export default ErrorHandler;
