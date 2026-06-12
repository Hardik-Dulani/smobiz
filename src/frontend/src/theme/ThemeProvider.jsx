import { createContext } from "react";
import { useTheme } from "./useTheme";

export const ThemeContext = createContext(null);

export default function ThemeProvider({ children }) {
  const theme = useTheme();

  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
}