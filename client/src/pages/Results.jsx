import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import Score from "../components/Score";
import ButtonSubmit from "../components/ButtonSubmit";
import { useQuiz } from "../context/QuizContext";

function Results() {
  const { state } = useLocation();
  const navegate = useNavigate();
  const { resetQuiz } = useQuiz();

  useEffect(() => {
    if (!state) {
      navegate("/", { replace: true });
    }
  }, [state, navegate]);

  if (!state) return null;

  const { quizId, quizTitle, scored, totalQuestions } = state;

  const handlePlayAgain = () => {
    resetQuiz();
    navegate("/", { replace: true });
  };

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
          score={scored}
          totalQuestions={totalQuestions}
        />
        <ButtonSubmit
          type="button"
          disabled={true}
          onClick={handlePlayAgain}
          label="Play Again"
        />
      </section>
    </>
  );
}

export default Results;

