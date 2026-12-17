import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext({
  dark: true,
  toggleDark: () => {},
});

const getInitialTheme = () => {
  if (typeof window === "undefined") return true;
  try {
    const stored = localStorage.getItem("dark");
    if (stored !== null) {
      return JSON.parse(stored) === true;
    }
  } catch {
    // Ignore storage read errors and fall back to default dark theme.
  }
  return true;
};

export const ThemeProvider = ({ children }) => {
  const [dark, setDark] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem("dark", JSON.stringify(dark));
    } catch {
      // Ignore storage write errors.
    }
  }, [dark]);

  const toggleDark = () => setDark(prev => !prev);

  return (
    <ThemeContext.Provider value={{ dark, toggleDark }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);

export default ThemeContext;
