import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { useCart } from "../../hooks/useCart";
import { useLanguage } from "../../context/language/LanguageContext";
import { useTheme } from "../../context/theme/ThemeContext";

export default function Menu() {
    const { isAuthenticated, user, logout } = useAuth();
    const { totalItems } = useCart();
    const { lang, toggleLang, t } = useLanguage();
    const { isDark, toggleTheme, colors } = useTheme();
    const navigate = useNavigate();

    console.log(
        "[Render] Menu -> idioma:",
        lang,
        "| tema:",
        isDark ? "oscuro" : "claro",
        "| carrito:",
        totalItems,
        "| auth:",
        isAuthenticated
    );

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <header
            style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "12px 24px",
                borderBottom: `1px solid ${colors.borderColor}`,
                backgroundColor: colors.surfaceMutedBg,
            }}
        >
            <Link
                to="/"
                style={{
                    fontWeight: "bold",
                    fontSize: "1.2rem",
                    textDecoration: "none",
                    color: colors.pageText,
                }}
            >
                {t.brand}
            </Link>

            <nav style={{ display: "flex", gap: "16px", alignItems: "center" }}>
                <Link to="/" style={{ color: colors.pageText }}>{t.navHome}</Link>
                <Link to="/libros" style={{ color: colors.pageText }}>{t.navCatalog}</Link>
                <Link to="/checkout" style={{ color: colors.pageText }}>
                    {t.navCheckout} ({totalItems})
                </Link>

                {isAuthenticated ? (
                    <>
                        <Link to="/perfil" style={{ color: colors.pageText }}>
                            {t.navProfile} ({user?.name})
                        </Link>
                        <button
                            type="button"
                            onClick={handleLogout}
                            style={{
                                padding: "4px 10px",
                                borderRadius: "4px",
                                border: `1px solid ${colors.borderColor}`,
                                backgroundColor: colors.buttonSecondaryBg,
                                color: colors.buttonSecondaryText,
                                cursor: "pointer",
                            }}
                        >
                            {t.logout}
                        </button>
                    </>
                ) : (
                    <Link to="/login" style={{ color: colors.pageText }}>{t.navLogin}</Link>
                )}

                <button
                    type="button"
                    onClick={toggleTheme}
                    aria-label={t.themeSwitchLabel}
                    style={{
                        padding: "4px 10px",
                        borderRadius: "4px",
                        border: `1px solid ${colors.borderColor}`,
                        backgroundColor: colors.buttonSecondaryBg,
                        color: colors.buttonSecondaryText,
                        cursor: "pointer",
                        fontWeight: "600",
                    }}
                >
                    {isDark ? `☀ ${t.lightMode}` : `🌙 ${t.darkMode}`}
                </button>

                <button
                    type="button"
                    onClick={toggleLang}
                    aria-label={t.langSwitchLabel}
                    style={{
                        padding: "4px 10px",
                        borderRadius: "4px",
                        border: `1px solid ${colors.borderColor}`,
                        backgroundColor: colors.buttonSecondaryBg,
                        color: colors.buttonSecondaryText,
                        cursor: "pointer",
                        fontWeight: "600",
                    }}
                >
                    {lang === "es" ? "EN" : "ES"}
                </button>
            </nav>
        </header>
    );
}