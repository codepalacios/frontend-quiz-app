import { useMatch, useParams, useLocation } from "react-router-dom";
import { useQuiz } from "./../context/QuizContext";
import Logo from "./Logo";
import ThemeButton from "./ThemeButton";

function Header() {
  const isQuizRoute = useMatch("/quiz/:id");
  const isResultsRoute = useMatch("/results");

  const { id } = useParams();
  const { state } = useLocation();

  const { quizzes, quiz } = useQuiz();

  const quizId = id ?? state?.quizId;

  const activeQuiz =
    quiz || quizzes?.find((q) => String(q.id) === String(quizId));

  const shouldShowLogo = isQuizRoute || isResultsRoute;

  return (
    <header className="flex justify-between">
      {shouldShowLogo && activeQuiz && (
        <Logo quizId={activeQuiz.id} quizTitle={activeQuiz.title} />
      )}
      <ThemeButton />
    </header>
  );
}

export default Header;
