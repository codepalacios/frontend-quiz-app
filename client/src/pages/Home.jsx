import { Link } from "react-router-dom";
import { useQuiz } from "./../context/QuizContext";
import ButtonWithIcon from "../components/ButtonWithIcon";
import ErrorHandler from "./../components/ErrorHandler";
import { useEffect } from "react";

function Home() {
  const { quizzes, loadingQuizzes, errorQuizzes, resetQuiz } = useQuiz();

  useEffect(() => {
    resetQuiz(); // defensive restart
  }, []);

  if (loadingQuizzes) return <p>Loading...</p>;
  if (errorQuizzes) return <ErrorHandler type="quizzes"/>;

  return (
    <>
      <section>
        <h1>
          Welcome to the <span>Frontend Quiz!</span>
        </h1>
        <p>Pick a subject to get started.</p>
      </section>
      <section>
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
