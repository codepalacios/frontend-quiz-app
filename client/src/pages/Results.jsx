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
      <section>
        <p>
          Quiz completed <span>You scored...</span>
        </p>
      </section>
      <section>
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
