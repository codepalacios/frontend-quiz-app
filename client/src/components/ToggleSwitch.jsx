import { useTheme } from "../context/ThemeContext";

function ToggleSwitch() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  const handleToggle = () => {
    toggleTheme();
  };

  return (
    <button
      onClick={handleToggle}
      className="relative w-8 md:w-12 h-5 md:h-7 bg-custom-purple-600 rounded-full hover:cursor-pointer"
      aria-label="Toggle dark mode"
    >
      <span
        className={`
          absolute top-1 left-1 w-3 md:w-5 h-3 md:h-5 bg-white rounded-full transition-transform
          ${isDark ? "translate-x-3 md:translate-x-5" : "translate-x-0"}
        `}
      ></span>
    </button>
  );
}

export default ToggleSwitch;
