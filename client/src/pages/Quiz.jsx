import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useQuiz } from "./../context/QuizContext";
import ProgressBar from "./../components/ProgressBar";
import ButtonOption from "./../components/ButtonOption";
import ButtonSubmit from "./../components/ButtonSubmit";
import ErrorHandler from "../components/ErrorHandler";
import WrongAnswerNotification from "./../components/WrongAnswerNotification";

function Quiz() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { quiz, isLoadingQuiz, loadQuiz, errorQuiz } = useQuiz();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [isLastQuestion, setIsLastQuestion] = useState(false);
  const [isAnswerMissing, setIsAnswerMissing] = useState(false);

  useEffect(() => {
    loadQuiz(id);
  }, [id]);

  const handleFormSubmit = (e) => {
    e.preventDefault();

    // Second submit step: go to next question or results
    if (hasSubmitted) {
      if (isLastQuestion) {
        const totalQuestions = quiz.questions.length;
        navigate("/results", {
          state: {
            quizId: quiz.id,
            quizTitle: quiz.title,
            score,
            totalQuestions,
          },
          replace: true,
        });
        return;
      }

      setCurrentIndex((prev) => prev + 1);
      setSelected(null);
      setHasSubmitted(false);
      return;
    }

    // First submit step: validate answer selection
    if (!selected) {
      setIsAnswerMissing(true);
      return;
    }

    if (selected === currentQuestion.answer) {
      setScore((prev) => prev + 1);
    }

    setHasSubmitted(true);
    setIsLastQuestion(currentIndex === quiz.questions.length - 1);
  };

  if (isLoadingQuiz) return <p>Loading...</p>;
  if (errorQuiz) {
    if (errorQuiz === "Invalid quiz") {
      return (
        <>
          <p>This quiz does not exist.</p>
          <button onClick={() => navigate("/", { replace: true })}>
            Back to Home
          </button>
        </>
      );
    }

    return <ErrorHandler type="quiz" quizId={id} />;
  }

  const currentQuestion = quiz.questions[currentIndex];
  const responseOptions = currentQuestion.options;

  return (
    <>
      <section>
        <p>
          Question {currentIndex + 1} of {quiz.questions.length}
        </p>
        <p>{currentQuestion.question}</p>
        <ProgressBar value={currentIndex * 10} />
      </section>
      <section>
        <form onSubmit={handleFormSubmit}>
          {responseOptions.map((option, index) => (
            <ButtonOption
              key={index}
              optionId={String.fromCharCode(65 + index)}
              option={option}
              checked={selected === option}
              onChange={() => {
                setSelected(option);
                setIsAnswerMissing(false);
              }}
              hasSubmitted={hasSubmitted}
            />
          ))}
          <ButtonSubmit
            isEnabled={Boolean(selected)}
            label={
              isLastQuestion
                ? "View Results"
                : hasSubmitted
                ? "Next Question"
                : "Submit Answer"
            }
          />
        </form>
        {isAnswerMissing && <WrongAnswerNotification />}
      </section>
    </>
  );
}

export default Quiz;
