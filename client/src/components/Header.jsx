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
    <header className="flex gap-1 items-center flex-wrap py-4 md:pt-10 xl:pt-20.75 px-6 md:px-16 md:pb-0">
      {shouldShowLogo && activeQuiz && (
        <Logo quizId={activeQuiz.id} quizTitle={activeQuiz.title} />
      )}
      <div className="flex ml-auto">
        <ThemeButton />
      </div>
    </header>
  );
}

export default Header;
