import React, { createContext, useContext, useState, useEffect } from "react";
import { ConfigProvider, theme } from "antd";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const toggleTheme = () => setDarkMode((prev) => !prev);

  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme }}>
      <ConfigProvider
        theme={{
          algorithm: darkMode ? theme.darkAlgorithm : theme.defaultAlgorithm,
          token: {
            // Unify brand color across all Antd components
            colorPrimary: '#7c3aed',
            fontFamily: '"Outfit", sans-serif',
            // Force core background colors to match our exact variables
            colorBgBase: darkMode ? '#0f0f14' : '#ffffff',
            colorBgContainer: darkMode ? '#1a1728' : '#ffffff',
            colorBgElevated: darkMode ? '#211e35' : '#ffffff',
            colorBorder: darkMode ? 'rgba(124, 58, 237, 0.18)' : '#e4daff',
            colorTextBase: darkMode ? '#f0eeff' : '#1e0a3c',
          },
          components: {
            Modal: {
              contentBg: darkMode ? '#1a1728' : '#ffffff',
              headerBg: darkMode ? '#1a1728' : '#ffffff',
            },
            Input: {
              colorBgContainer: darkMode ? '#1e1b2e' : '#f9f7ff',
            },
            Select: {
              colorBgContainer: darkMode ? '#1e1b2e' : '#f9f7ff',
              colorBgElevated: darkMode ? '#211e35' : '#ffffff',
            }
          }
        }}
      >
        {children}
      </ConfigProvider>
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
