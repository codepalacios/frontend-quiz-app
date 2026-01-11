import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useQuiz } from "./../context/QuizContext";
import ButtonWithIcon from "../components/ButtonWithIcon";
import ErrorHandler from "./../components/ErrorHandler";

function Home() {
  const { quizzes, isLoadingQuizzes, errorQuizzes, resetQuiz } = useQuiz();

  useEffect(() => {
    resetQuiz(); // defensive restart
  }, []);

  if (isLoadingQuizzes)
    return <p className="text-center text-lg md:text-[1.75rem] animate-pulse">Loading quizzes...</p>;
  if (errorQuizzes) return <ErrorHandler type="quizzes" />;

  return (
    <>
      <section className="flex flex-col gap-4 text-[2.5rem] md:text-[4rem] leading-none">
        <h1 className="flex flex-col gap-2 wrap-break-word">
          <span className="font-light">Welcome to the</span> Frontend Quiz!
        </h1>
        <p className="italic text-sm md:text-xl leading-normal text-custom-grey-500 dark:text-custom-blue-300">
          Pick a subject to get started.
        </p>
      </section>
      <section className="flex flex-col gap-4 md:gap-6 md:mt-6">
        {quizzes?.map((quiz) => (
          <ButtonWithIcon
            key={quiz.id}
            as={Link}
            to={`/quiz/${quiz.id}`}
            quizId={quiz.id}
            quizTitle={quiz.title}
          />
        ))}
      </section>
    </>
  );
}

export default Home;
