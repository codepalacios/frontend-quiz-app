import Logo from "./Logo";

function Score({ quizId, quizTitle, score, totalQuestions }) {
  return (
    <div
      className="flex flex-col gap-4 md:gap-10 items-center px-4 md:px-6 py-8 md:py-12 rounded-xl 
        md:rounded-3xl bg-white dark:bg-custom-blue-850 shadow-quiz dark:shadow-quiz-dark"
    >
      <Logo quizId={quizId} quizTitle={quizTitle} />
      <div
        className="flex flex-col gap-4 items-center leading-none md:leading-normal dark:font-normal 
          text-lg md:text-2xl text-custom-grey-500 dark:text-custom-blue-300"
      >
        <span
          className="block text-[5.5rem] md:text-[9rem] md:leading-none 
            dark:font-medium text-custom-blue-900 dark:text-white"
        >
          {score}
        </span>
        out of {totalQuestions}
      </div>
    </div>
  );
}

export default Score;
