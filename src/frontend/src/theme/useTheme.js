import { useEffect, useState } from "react";
import { themes } from "./themes";

export function getCurrentTheme() {
  const saved =
    localStorage.getItem("app-theme") || "light";

  return themes[saved] || themes.light;
}

export function useTheme() {
  const [theme, setTheme] = useState(
    getCurrentTheme()
  );

  useEffect(() => {
    const updateTheme = () => {
      setTheme(getCurrentTheme());
    };

    window.addEventListener(
      "theme-changed",
      updateTheme
    );

    return () => {
      window.removeEventListener(
        "theme-changed",
        updateTheme
      );
    };
  }, []);

  return theme;
}