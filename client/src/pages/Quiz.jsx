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
  const [progress, setProgress] = useState(0);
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
    setProgress((prev) => prev + 10);
    setIsLastQuestion(currentIndex === quiz.questions.length - 1);
  };

  if (isLoadingQuiz) {
    return (
      <p className="xl:mx-auto text-center text-lg md:text-[1.75rem] animate-pulse">
        Loading quiz...
      </p>
    );
  }

  if (errorQuiz) {
    if (errorQuiz === "Invalid quiz") {
      return (
        <>
          <section className="flex flex-col gap-4 md:gap-8 items-center xl:mx-auto">
            <p className="text-lg md:text-[1.75rem] leading-none">
              This quiz does not exist.
            </p>
            <button
              onClick={() => navigate("/", { replace: true })}
              className="w-full max-w-81.75 md:max-w-121 xl:min-w-146 h-14 md:h-23 rounded-xl 
                md:rounded-3xl bg-custom-purple-600 text-lg md:text-[1.75rem] leading-none 
                text-white shadow-quiz dark:shadow-quiz-dark hover:cursor-pointer"
            >
              Back to Home
            </button>
          </section>
        </>
      );
    }

    return <ErrorHandler type="quiz" quizId={id} />;
  }

  const currentQuestion = quiz.questions[currentIndex];
  const responseOptions = currentQuestion.options;

  return (
    <>
      <section
        className="flex flex-col gap-6 md:gap-10 xl:gap-0 xl:justify-between xl:max-w-116.25
          xl:h-118 md:mt-4 xl:mt-0 text-xl md:text-4xl leading-[120%]"
      >
        <div className="flex flex-col gap-4 md:gap-6">
          <p className="italic text-sm md:text-xl leading-normal text-custom-grey-500 dark:text-custom-blue-300">
            Question {currentIndex + 1} of {quiz.questions.length}
          </p>
          <p>{currentQuestion.question}</p>
        </div>
        <ProgressBar value={progress} />
      </section>
      <section className="flex flex-col gap-4 md:gap-8 xl:w-full xl:max-w-141">
        <form
          onSubmit={handleFormSubmit}
          className="flex flex-col gap-4 md:gap-6 xl:gap-4"
        >
          {responseOptions.map((option, index) => {
            const checked = selected === option;
            const isCorrectOption = option === currentQuestion.answer;
            return (
              <ButtonOption
                key={index}
                optionId={String.fromCharCode(65 + index)}
                option={option}
                checked={checked}
                isCorrect={isCorrectOption}
                onChange={() => {
                  setSelected(option);
                  setIsAnswerMissing(false);
                }}
                hasSubmitted={hasSubmitted}
              />
            );
          })}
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
