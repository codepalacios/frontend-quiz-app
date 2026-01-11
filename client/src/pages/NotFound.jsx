import { Link } from "react-router-dom";
import { useQuiz } from "../context/QuizContext";

function NotFound() {
  const { resetQuiz } = useQuiz();

  return (
    <>
      <section className="flex flex-col gap-4 items-center">
        <div className="flex flex-col gap-2 items-center text-[5.5rem] leading-none">
          <h1>404</h1>
          <p className="text-lg text-custom-grey-500 dark:text-custom-blue-300">
            Page not found
          </p>
        </div>
        <Link
          to="/"
          onClick={resetQuiz}
          className="flex justify-center items-center w-full max-w-[20.4375rem] h-14 
          md:h-23 rounded-xl md:rounded-3xl bg-custom-purple-600 text-lg md:text-[1.75rem] leading-none 
          text-white shadow-quiz dark:shadow-quiz-dark hover:cursor-pointer"
        >
          Go back home
        </Link>
      </section>
    </>
  );
}

export default NotFound;
