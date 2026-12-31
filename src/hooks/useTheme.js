import { useEffect, useState } from "react";

const STORAGE_KEY = "bashista-theme";
const THEME_COLORS = { dark: "#000000", light: "#f7f7f5" };
const listeners = new Set();

function isTheme(value) {
  return value === "light" || value === "dark";
}

function readStoredTheme() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return isTheme(stored) ? stored : null;
  } catch {
    return null;
  }
}

function readSystemTheme() {
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

function readDocumentTheme() {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;

  const meta = document.head.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", THEME_COLORS[theme]);
}

function notify() {
  const theme = readDocumentTheme();
  listeners.forEach((listener) => listener(theme));
}

/**
 * Light and dark theme state. The first paint is set by the inline script in
 * index.html: a saved choice first, then the system colour scheme. Toggling
 * saves the choice, and every toggle on the page stays in step.
 */
export default function useTheme() {
  const [theme, setTheme] = useState(readDocumentTheme);

  useEffect(() => {
    const handleTheme = (nextTheme) => setTheme(nextTheme);
    listeners.add(handleTheme);

    const scheme = window.matchMedia("(prefers-color-scheme: light)");
    const handleSystemChange = () => {
      if (readStoredTheme()) return;
      applyTheme(readSystemTheme());
      notify();
    };

    const handleStorage = (event) => {
      if (event.key !== STORAGE_KEY && event.key !== null) return;
      applyTheme(isTheme(event.newValue) ? event.newValue : readSystemTheme());
      notify();
    };

    scheme.addEventListener("change", handleSystemChange);
    window.addEventListener("storage", handleStorage);

    return () => {
      listeners.delete(handleTheme);
      scheme.removeEventListener("change", handleSystemChange);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  const toggleTheme = () => {
    const nextTheme = readDocumentTheme() === "dark" ? "light" : "dark";
    try {
      window.localStorage.setItem(STORAGE_KEY, nextTheme);
    } catch {
      /* When storage is unavailable the choice still applies for this visit. */
    }
    applyTheme(nextTheme);
    notify();
  };

  return { theme, toggleTheme };
}
