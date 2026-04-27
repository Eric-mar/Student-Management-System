import { createContext, useContext, useEffect, useState, type ReactNode } from "react"

export type themeType = {
  theme: "light" | "dark"
  handleTheme: () => void
}

export const ThemeContext = createContext<themeType | null>(null)

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<"light" | "dark">("light")

  // ✅ 1. Load saved theme
  useEffect(() => {
    const saved = localStorage.getItem("theme") as "light" | "dark" | null
    if (saved) setTheme(saved)
  }, [])

  // ✅ 2. Apply theme globally (VERY IMPORTANT)
useEffect(() => {
  if (theme === "dark") {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }

  localStorage.setItem("theme", theme);
}, [theme]);

  const handleTheme = () => {
    setTheme(prev => (prev === "light" ? "dark" : "light"))
  }

  return (
    <ThemeContext.Provider value={{ theme, handleTheme }}>
      {/* ✅ 3. GLOBAL WRAPPER */}
      <div className="min-h-screen bg-white text-black dark:bg-gray-900 dark:text-white">
        {children}
      </div>
    </ThemeContext.Provider>
  )
}

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error("useTheme must be used inside ThemeProvider")
  }
  return context
}