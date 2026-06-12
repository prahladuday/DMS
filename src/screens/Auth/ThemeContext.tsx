import React, { createContext, useState, useContext } from 'react';

const lightTheme = {
  mode: 'light',
  colors: {
    primary: '#0D89C8',
    secondary: '#34cbb7',
    cardbg: '#ffffff',
    white: '#000000',
    lightWhite: '#333333',
    placeholder: '#555',
    border: '#ccc',
    label: '#000000',
    shadow: 'rgba(0, 0, 0, 0.1)',
    buttonBorder: '#ccc',
  },
  fonts: {
    size: { title: 20, text: 16, label: 14 },
    weight: { bold: '600', regular: 'normal' },
  },
  spacing: {
    padding: 20,
    marginBottom: 25,
    inputPadding: 12,
    borderRadius: 12,
    cardRadius: 20,
  },
  images: {
    background: require('../assets/img/Pattern-bg/10.png'),
  },
};

const darkTheme = {
  mode: 'dark',
  colors: {
    primary: '#0D89C8',
    secondary: '#34cbb7',
    cardbg: 'rgba(255, 255, 255, 0.2)',
    white: '#ffffff',
    lightWhite: 'rgba(255, 255, 255, 0.83)',
    placeholder: 'rgba(255, 255, 255, 0.71)',
    border: 'rgba(255, 255, 255, 0.32)',
    label: 'rgba(255,255,255,0.85)',
    shadow: 'rgba(0, 0, 0, 0.15)',
    buttonBorder: 'rgba(0, 105, 158, 0.42)',
  },
  fonts: {
    size: { title: 20, text: 16, label: 14 },
    weight: { bold: '600', regular: 'normal' },
  },
  spacing: {
    padding: 20,
    marginBottom: 25,
    inputPadding: 12,
    borderRadius: 12,
    cardRadius: 20,
  },
  images: {
    background: require('../assets/img/Pattern-bg/13.png'),
  },
};

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(darkTheme);

  const toggleTheme = () => {
    setTheme((prev) => (prev.mode === 'dark' ? lightTheme : darkTheme));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
