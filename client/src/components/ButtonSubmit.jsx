function ButtonSubmit({ enable }) {
  return (
    <button
      type="submit"
      disable={!enable}
      className={`w-full h-14 md:h-23 rounded-xl md:rounded-3xl shadow-quiz 
      font-medium text-lg md:text-[1.75rem] leading-none text-white 
      hover:cursor-pointer ${
        enable ? "bg-custom-purple-600" : "bg-custom-purple-600/50"
      }`}
    >
      Submit Answer
    </button>
  );
}

export default ButtonSubmit;
