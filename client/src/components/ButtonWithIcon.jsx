import LOGO_MAP_BY_ID from "./../config/logoMap";

function ButtonWithIcon({
  as: Component = "button",
  quizId,
  quizTitle,
  ...rest
}) {
  return (
    <Component
      className="flex gap-4 md:gap-8 items-center p-4 xl:p-6 w-full rounded-xl md:rounded-3xl 
      bg-white dark:bg-custom-blue-850 font-medium text-lg md:text-[1.75rem] leading-none 
      text-custom-blue-900 dark:text-white shadow-quiz"
      {...rest}
    >
      <figure
        className={`flex justify-center items-center w-10 md:w-14 h-10 md:h-14 
          rounded-md md:rounded-xl xl:rounded-lg ${LOGO_MAP_BY_ID[quizId].bgClass}`}
      >
        <img
          src={LOGO_MAP_BY_ID[quizId].icon}
          alt={quizTitle}
          className="w-7 md:w-10 h-7 md:h-10"
        />
      </figure>
      {quizTitle}
    </Component>
  );
}

export default ButtonWithIcon;
