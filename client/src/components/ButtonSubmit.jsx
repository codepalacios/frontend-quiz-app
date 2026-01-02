function ButtonSubmit({ type = "submit", isEnabled, onClick, label }) {
  return (
    <button
      type={type}
      disabled={!isEnabled}
      onClick={onClick}
      className={`w-full h-14 md:h-23 rounded-xl md:rounded-3xl shadow-quiz 
      font-medium text-lg md:text-[1.75rem] leading-none text-white 
      hover:cursor-pointer ${
        isEnabled ? "bg-custom-purple-600" : "bg-custom-purple-600/50"
      }`}
    >
      {label}
    </button>
  );
}

export default ButtonSubmit;
