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
import {Role, UserContext} from "./UserContext";


interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
}

export enum Theme {
  WHITE = 'white',
  GREY = 'grey'
}

export const ThemeContext = React.createContext<ThemeContextValue>({
    theme: Theme.WHITE,
    toggleTheme: () => {
      throw new Error("Context not provided")
    },
  })
;


export default function ThemeButton() {
  const {theme, toggleTheme} = useContext(ThemeContext);
  const {user} = useContext(UserContext);

  return (
    <div style={{position: 'absolute', left: '0', display: "flex", gap: '10px'}}>
      {user.role !== Role.ADMIN && <p>Admins only:</p>}
      <button onClick={toggleTheme} aria-disabled={user.role !== Role.ADMIN} disabled={user.role !== Role.ADMIN}>
        {theme === Theme.WHITE ? Theme.GREY : Theme.WHITE}
      </button>
    </div>)

}