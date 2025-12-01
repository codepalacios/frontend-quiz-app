import themeMap from "./../config/themeMap";
import ToggleSwitch from "./ToggleSwitch";

function ThemeButton() {
  return (
    <div className="flex gap-2 md:gap-4 max-w-20 md:max-w-32 items-center">
      <img
        src={themeMap.dark.sun}
        alt="iconSun"
        className="w-4 md:w-6 h-4 md:h-6"
      />
      <ToggleSwitch />
      <img
        src={themeMap.dark.moon}
        alt="iconMoon"
        className="w-4 md:w-6 h-4 md:h-6"
      />
    </div>
  );
}

export default ThemeButton;
