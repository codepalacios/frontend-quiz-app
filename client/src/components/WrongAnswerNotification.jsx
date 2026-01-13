import iconError from "./../assets/images/icon-error.svg";

function WrongAnswerNotification() {
  return (
    <div className="flex gap-2 justify-center items-center">
      <img
        src={iconError}
        alt="Answer required"
        className="w-8 md:w-10 h-8 md:h-10"
      />
      <p
        className="font-medium md:font-normal text-lg md:text-2xl leading-none 
          md:leading-normal text-custom-red-500 dark:text-white"
      >
        Please select an answer
      </p>
    </div>
  );
}

export default WrongAnswerNotification;
