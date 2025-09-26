import React from "react";

export default function ThemeToggle({ theme, setTheme }) {
  return (
    <button
      className="theme-toggle"
      onClick={() => setTheme(theme === "green" ? "light" : "green")}
    >
      Toggle Theme
    </button>
  );
}
