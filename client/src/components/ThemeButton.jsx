import { useTheme } from "./../context/ThemeContext";
import ToggleSwitch from "./ToggleSwitch";
import THEME_MAP_BY_SLUG from "./../config/themeMap";

function ThemeButton() {
  const { theme } = useTheme();

  return (
    <div className="flex gap-2 md:gap-4 max-w-20 md:max-w-32 h-10 md:h-14 items-center">
      <img
        src={
          theme === "light"
            ? THEME_MAP_BY_SLUG.dark.sun
            : THEME_MAP_BY_SLUG.light.sun
        }
        alt="iconSun"
        className="w-4 md:w-6 h-4 md:h-6"
      />
      <ToggleSwitch />
      <img
        src={
          theme === "light"
            ? THEME_MAP_BY_SLUG.dark.moon
            : THEME_MAP_BY_SLUG.light.moon
        }
        alt="iconMoon"
        className="w-4 md:w-6 h-4 md:h-6"
      />
    </div>
  );
}

export default ThemeButton;
