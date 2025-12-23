import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useQuiz } from "./../context/QuizContext";
import ProgressBar from "./../components/ProgressBar";
import ButtonOption from "./../components/ButtonOption";
import ButtonSubmit from "./../components/ButtonSubmit";
import ErrorHandler from "../components/ErrorHandler";

function Quiz() {
  const { id } = useParams();
  const { quiz, loadingQuiz, loadQuiz, errorQuiz } = useQuiz();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [scored, setScored] = useState(0);
  const [isSubmit, setIsSubmit] = useState(false);
  const [isLastQuestion, setIsLastQuestion] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    loadQuiz(id);
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selected === currentQuestion.answer) {
      setScored((prev) => prev + 1);
    }
    setIsSubmit(true);
    setIsLastQuestion(currentIndex === quiz.questions.length - 1);
  };

  const nextQuestion = () => {
    if (isLastQuestion) {
      const totalQuestions = quiz.questions.length;
      navigate("/results", {
        state: {
          quizId: quiz.id,
          quizTitle: quiz.title,
          scored,
          totalQuestions,
        },
        replace: true,
      });
      return;
    }

    setCurrentIndex((prev) => prev + 1);
    setSelected(null);
    setIsSubmit(false);
  };

  // Guard clause antes de cualquier dato ya por usar que no se sabe si ya esta por el render listo
  if (loadingQuiz) return <p>Loading...</p>;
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
        {/* <pre>{JSON.stringify(quiz, null, 2)}</pre> */}
        <form onSubmit={handleSubmit}>
          {responseOptions.map((option, index) => (
            <ButtonOption
              key={index}
              optionId={String.fromCharCode(65 + index)}
              option={option}
              checked={selected === option}
              onChange={() => setSelected(option)}
            />
          ))}
          <ButtonSubmit
            type={isSubmit ? "button" : "submit"}
            disabled={selected}
            onClick={isSubmit ? nextQuestion : undefined}
            label={
              isLastQuestion
                ? "View Results"
                : isSubmit
                ? "Next Question"
                : "Submit Answer"
            }
          />
        </form>
      </section>
    </>
  );
}

export default Quiz;
