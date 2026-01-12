import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useQuiz } from "../context/QuizContext";
import Score from "../components/Score";
import ButtonSubmit from "../components/ButtonSubmit";

function Results() {
  const { state } = useLocation();
  const navegate = useNavigate();

  const { resetQuiz } = useQuiz();

  useEffect(() => {
    if (!state) {
      navegate("/", { replace: true });
    }
  }, [state, navegate]);

  const handlePlayAgain = () => {
    resetQuiz();
    navegate("/", { replace: true });
  };

  // Prevent render while redirecting if accessed without navigation state
  if (!state) return null;

  const { quizId, quizTitle, score, totalQuestions } = state;

  return (
    <>
      <section className="md:mt-4 xl:mt-0 text-[2.5rem] md:text-[4rem] leading-none wrap-break-word">
        <p className="flex flex-col gap-2">
          <span className="font-light">Quiz completed</span> You scored...
        </p>
      </section>
      <section className="flex flex-col gap-4 xl:w-full xl:max-w-141 md:mt-6 xl:mt-0">
        <Score
          quizId={quizId}
          quizTitle={quizTitle}
          score={score}
          totalQuestions={totalQuestions}
        />
        <ButtonSubmit
          type="button"
          isEnabled={true}
          onClick={handlePlayAgain}
          label="Play Again"
        />
      </section>
    </>
  );
}

export default Results;
