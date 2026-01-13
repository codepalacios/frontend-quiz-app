import { Link } from "react-router-dom";
import { useQuiz } from "../context/QuizContext";

function NotFound() {
  const { resetQuiz } = useQuiz();

  return (
    <>
      <section className="flex flex-col gap-4 md:gap-8 items-center xl:mx-auto">
        <div className="flex flex-col gap-2 items-center text-[5.5rem] md:text-[9rem] leading-none">
          <h1>404</h1>
          <p className="text-lg md:text-[1.75rem] text-custom-grey-500 dark:text-custom-blue-300">
            Page not found
          </p>
        </div>
        <Link
          to="/"
          onClick={resetQuiz}
          className="flex justify-center items-center w-full max-w-81.75 md:max-w-121 xl:min-w-146 h-14 
            md:h-23 rounded-xl md:rounded-3xl bg-custom-purple-600 text-lg md:text-[1.75rem] 
            leading-none text-white shadow-quiz dark:shadow-quiz-dark hover:cursor-pointer"
        >
          Go back home
        </Link>
      </section>
    </>
  );
}

export default NotFound;
