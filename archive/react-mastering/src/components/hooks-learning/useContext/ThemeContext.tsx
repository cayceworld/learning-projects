// Task: Theme Context
// Build a small app with a ThemeContext that shares a theme ("light" or "dark") across components.
//
// Requirements:
// 1. Create a ThemeContext with default value "light".
// 2. In App, store current theme in state (light/dark) and provide it via <ThemeContext.Provider>.
// 3. Add a button in App to toggle the theme.
// 4. Create a separate component <ThemedButton> that:
//    - Uses useContext(ThemeContext) to read the theme
//    - Renders text "Light Mode Button" or "Dark Mode Button" based on theme
// 5. <ThemedButton> should re-render automatically when the theme changes.
//
// Example usage:
// <App />
//
// Expected behavior:
// - Clicking the toggle button in App switches the theme
// - ThemedButton updates immediately without passing theme as prop

import React, {useContext} from "react";


interface ThemeContextValue {
  theme: string;
  toggleTheme: () => void;
}

export const ThemeContext = React.createContext<ThemeContextValue>({
    theme: 'light',
    toggleTheme: () => {
    },
  })
;


export default function ThemeButton() {
  const {theme, toggleTheme} = useContext(ThemeContext);

  return (
    <button onClick={toggleTheme} style={{position: 'absolute', left: '0'}}>
      {theme === 'white' ? 'grey' : 'white'}
    </button>
  )
}