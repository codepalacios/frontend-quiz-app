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
      <section className="flex flex-col gap-4 items-center">
        <p className="text-xl leading-none">Could not load {type}</p>
        <button
          onClick={handleRetry}
          className="w-full max-w-[20.4375rem] h-14 md:h-23 rounded-xl md:rounded-3xl bg-custom-purple-600 
            text-lg md:text-[1.75rem] leading-none text-white shadow-quiz dark:shadow-quiz-dark hover:cursor-pointer"
        >
          Try again
        </button>
      </section>
    </>
  );
}

export default ErrorHandler;
