import { Moon, Sun } from "@phosphor-icons/react";
import useTheme from "../hooks/useTheme.js";

/**
 * Round icon button that switches between the dark and light themes. The icon
 * and label show the theme the click will apply; the choice is remembered.
 */
export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const nextTheme = theme === "dark" ? "light" : "dark";
  const label = nextTheme === "light" ? "Switch to light theme" : "Switch to dark theme";

  return (
    <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label={label} title={label}>
      {nextTheme === "light" ? (
        <Sun size={18} weight="bold" aria-hidden="true" />
      ) : (
        <Moon size={18} weight="bold" aria-hidden="true" />
      )}
    </button>
  );
}
