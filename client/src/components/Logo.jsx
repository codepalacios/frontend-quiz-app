import logoMap from "./../config/logoMap";

function Logo({ quizId, quizTitle }) {
  return (
    <div className="flex gap-4 md:gap-6 max-w-[10.4375rem] md:max-w-[15.8125rem] items-center">
      <figure
        className={`flex justify-center items-center w-10 md:w-14 h-10 md:h-14 rounded-sm md:rounded-lg ${logoMap[quizId].bgClass}`}
      >
        <img
          src={logoMap[quizId].icon}
          alt={quizTitle}
          className="w-7 md:w-10 h-7 md:h-10"
        />
      </figure>
      <span className="font-medium text-lg md:text-[1.75rem] leading-none dark:text-white">
        {quizTitle}
      </span>
    </div>
  );
}

export default Logo;
