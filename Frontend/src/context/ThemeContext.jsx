import React, { createContext, useContext, useEffect } from "react";
import { ConfigProvider, theme } from "antd";

const ThemeContext = createContext({ darkMode: true });

export const ThemeProvider = ({ children }) => {
  useEffect(() => {
    document.documentElement.classList.add("dark");
    localStorage.setItem("theme", "dark");
  }, []);

  return (
    <ThemeContext.Provider value={{ darkMode: true }}>
      <ConfigProvider
        theme={{
          algorithm: theme.darkAlgorithm,
          token: {
            colorPrimary: '#7c3aed',
            fontFamily: '"Outfit", sans-serif',
            colorBgBase: '#0f0f14',
            colorBgContainer: '#1a1728',
            colorBgElevated: '#211e35',
            colorBorder: 'rgba(124, 58, 237, 0.18)',
            colorTextBase: '#f0eeff',
          },
          components: {
            Modal: {
              contentBg: '#1a1728',
              headerBg: '#1a1728',
            },
            Input: {
              colorBgContainer: '#1e1b2e',
            },
            Select: {
              colorBgContainer: '#1e1b2e',
              colorBgElevated: '#211e35',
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
