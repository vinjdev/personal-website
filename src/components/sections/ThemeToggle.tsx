import { useEffect, useState } from "react"
import { Sun, Moon } from "lucide-react"

export const ThemeToggle = () => {
    const [isDarkMode, setIsLightMode] = useState(
        () => document.documentElement.classList.contains("dark")
    )

    useEffect(() => {
        document.documentElement.classList.toggle("dark", isDarkMode)
        localStorage.setItem("theme", isDarkMode ? "dark" : "light")
    }, [isDarkMode]);

    return (
        <button
            onClick={() => setIsLightMode((d) => !d)}
            className="rounded-2xl border border-border bg-background px-3 py-1 hover:bg-border"
        >
            {isDarkMode ? (
                <Sun className="h-6 w-6 text-yellow-300" />
            ) : (
                <Moon className="h-6 w-6 text-blue-900" />
            )}
        </button >
    )
}
