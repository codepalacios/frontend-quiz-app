import iconCorrect from "./../assets/images/icon-correct.svg";
import iconIncorrect from "./../assets/images/icon-incorrect.svg";

function ButtonOption({
  optionId,
  option,
  checked,
  isCorrect,
  onChange,
  hasSubmitted,
}) {
  const isCorrectSelection = hasSubmitted && checked && isCorrect;
  const isWrongSelection = hasSubmitted && checked && !isCorrect;
  const isCorrectUnselected = !checked && isCorrect;

  const showIcon =
    hasSubmitted &&
    (isCorrectSelection || isWrongSelection || isCorrectUnselected);

  return (
    <div>
      <input
        type="radio"
        name="answers"
        value={option}
        checked={checked}
        onChange={onChange}
        disabled={hasSubmitted}
        className="peer sr-only"
        id={optionId}
      />
      <label
        htmlFor={optionId}
        className={`flex gap-4 flex-wrap md:gap-8 items-center p-4 xl:p-6 rounded-xl md:rounded-3xl bg-white 
          dark:bg-custom-blue-850 text-lg md:text-[1.75rem] leading-none shadow-quiz dark:shadow-quiz-dark 
          peer-focus-visible:ring-3 peer-checked:ring-3 
          ${
            !hasSubmitted &&
            "peer-checked:ring-custom-purple-600 hover:cursor-pointer"
          }
          ${isCorrectSelection && "peer-checked:ring-custom-green-500"}
          ${isWrongSelection && "peer-checked:ring-custom-red-500"}
        `}
      >
        <div
          className={`flex justify-center items-center min-w-10 md:min-w-14 h-10 md:h-14 rounded-md 
            md:rounded-xl xl:rounded-lg bg-custom-grey-50 text-custom-grey-500 peer
            ${!hasSubmitted && checked && "bg-custom-purple-600 text-white"}  
            ${isCorrectSelection && "bg-custom-green-500! text-white"}
            ${isWrongSelection && "bg-custom-red-500 text-white"}
          `}
        >
          {optionId}
        </div>
        <p className="flex-1">{option}</p>
        {showIcon && (
          <figure className="w-full max-w-8 md:max-w-10 h-8 md:h-10 ml-auto">
            <img
              src={isWrongSelection ? iconIncorrect : iconCorrect}
              alt={isWrongSelection ? "wrong answer" : "correct answer"}
            />
          </figure>
        )}
      </label>
    </div>
  );
}

export default ButtonOption;
