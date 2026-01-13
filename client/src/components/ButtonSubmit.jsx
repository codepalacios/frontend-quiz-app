function ButtonSubmit({ type = "submit", isEnabled, onClick, label }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`w-full h-14 md:h-23 md:mt-2 xl:mt-4 rounded-xl md:rounded-3xl shadow-quiz 
        dark:shadow-quiz-dark text-lg md:text-[1.75rem] leading-none text-white hover:cursor-pointer 
        ${isEnabled ? "bg-custom-purple-600" : "bg-custom-purple-300"}`}
    >
      {label}
    </button>
  );
}

export default ButtonSubmit;
