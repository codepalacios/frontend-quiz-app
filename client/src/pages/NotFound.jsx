import { Link } from "react-router-dom";
import { useQuiz } from "../context/QuizContext";

function NotFound() {
  const { resetQuiz } = useQuiz();

  return (
    <>
      <h1>404</h1>
      <p>Page not found</p>
      <Link to="/" onClick={resetQuiz}>
        Go back home
      </Link>
    </>
  );
}

export default NotFound;
