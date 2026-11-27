// src/main.jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { LanguageProvider } from "./context/language/LanguageContext.jsx";
import { AuthProvider } from "./context/auth/AuthContext";
import { StoreProvider } from "./context/global/StoreContext";
import App from "./App.jsx";
import "./style.css";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <BrowserRouter>
            <LanguageProvider>
                <AuthProvider>
                    <StoreProvider>
                        <App />
                    </StoreProvider>
                </AuthProvider>
            </LanguageProvider>
        </BrowserRouter>
    </StrictMode>
);