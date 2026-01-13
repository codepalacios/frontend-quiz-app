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
      <section className="flex flex-col gap-4 md:gap-8 items-center xl:mx-auto">
        <p className="text-lg md:text-[1.75rem] leading-none">
          Could not load {type}
        </p>
        <button
          onClick={handleRetry}
          className="w-full max-w-81.75 md:max-w-121 xl:min-w-146 h-14 md:h-23 rounded-xl 
            md:rounded-3xl bg-custom-purple-600 text-lg md:text-[1.75rem] leading-none 
            text-white shadow-quiz dark:shadow-quiz-dark hover:cursor-pointer"
        >
          Try again
        </button>
      </section>
    </>
  );
}

export default ErrorHandler;
