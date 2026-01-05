function ButtonOption({ optionId, option, checked, onChange, hasSubmitted }) {
  return (
    <label
      className="flex gap-4 md:gap-8 items-center p-4 xl:p-6 rounded-xl md:rounded-3xl font-medium text-lg md:text-[1.75rem] 
      leading-none text-custom-blue-900 dark:text-white dark:bg-custom-blue-850 shadow-quiz"
    >
      <input
        type="radio"
        name="answers"
        value={option}
        checked={checked}
        onChange={onChange}
        disabled={hasSubmitted}
      />
      <div
        className="flex justify-center items-center w-10 md:w-14 h-10 md:h-14 rounded-md md:rounded-xl xl:rounded-lg 
      bg-custom-grey-50 text-custom-grey-500"
      >
        {optionId}
      </div>
      {option}
    </label>
  );
}

export default ButtonOption;
