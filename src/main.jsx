// src/main.jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider, useTheme} from "./context/theme/ThemeContext.jsx";
import { LanguageProvider } from "./context/language/LanguageContext.jsx";
import { AuthProvider } from "./context/auth/AuthContext";
import { StoreProvider } from "./context/global/StoreContext";
import App from "./App.jsx";
import "./style.css";
import { ThemeProvider } from "./context/theme/ThemeContext.jsx";

function RootShell() {
    const { colors } = useTheme();

    return (
        <div
            style={{
                minHeight: "100vh",
                display: "flex",
                flexDirection: "column",
                backgroundColor: colors.pageBg,
                color: colors.pageText,
                transition: "background-color 0.2s ease, color 0.2s ease",
            }}
        >
            <App />
        </div>
    );
}

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <BrowserRouter>
            <ThemeProvider>
                <LanguageProvider>
                    <AuthProvider>
                        <StoreProvider>
                            <RootShell />
                        </StoreProvider>
                    </AuthProvider>
                </LanguageProvider>
            </ThemeProvider>
        </BrowserRouter>
    </StrictMode>
);