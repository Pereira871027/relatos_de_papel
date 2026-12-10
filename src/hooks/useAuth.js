// src/hooks/useAuth.js
import { useAuthContext } from "../context/auth/AuthContext";
import { useLanguage } from "../context/language/LanguageContext";

export function useAuth() {
    const { t } = useLanguage();
    return useAuthContext();
}