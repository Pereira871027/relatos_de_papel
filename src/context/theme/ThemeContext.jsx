import { createContext, useContext, useState, useEffect } from "react";

const lightTheme = {
    pageBg: "#ffffff",
    pageText: "#111111",
    surfaceBg: "#ffffff",
    surfaceMutedBg: "#faf7f2",
    borderColor: "#e0e0e0",
    mutedText: "#555555",
    inputBg: "#ffffff",
    inputText: "#111111",
    buttonPrimaryBg: "#222222",
    buttonPrimaryText: "#ffffff",
    buttonSecondaryBg: "#ffffff",
    buttonSecondaryText: "#111111",
};

const darkTheme = {
    pageBg: "#121212",
    pageText: "#f3f4f6",
    surfaceBg: "#1e1e1e",
    surfaceMutedBg: "#1a1a1a",
    borderColor: "#333333",
    mutedText: "#b3b3b3",
    inputBg: "#262626",
    inputText: "#f3f4f6",
    buttonPrimaryBg: "#f3f4f6",
    buttonPrimaryText: "#121212",
    buttonSecondaryBg: "#1e1e1e",
    buttonSecondaryText: "#f3f4f6",
};

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
    const [theme, setTheme] = useState(() => {
        return localStorage.getItem("rdp_theme") || "light";
    });

    useEffect(() => {
        localStorage.setItem("rdp_theme", theme);
        document.documentElement.dataset.theme = theme;
    }, [theme]);

    const toggleTheme = () => {
        setTheme((prev) => (prev === "light" ? "dark" : "light"));
    };

    const colors = theme === "dark" ? darkTheme : lightTheme;

    return (
        <ThemeContext.Provider value={{ theme, isDark: theme === "dark", toggleTheme, colors }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const ctx = useContext(ThemeContext);
    if (!ctx) {
        throw new Error("useTheme must be used inside ThemeProvider");
    }
    return ctx;
}