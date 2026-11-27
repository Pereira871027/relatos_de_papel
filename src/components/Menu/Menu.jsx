// src/components/Menu/Menu.jsx
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { useCart } from "../../hooks/useCart";
import { useLanguage } from "../../context/language/LanguageContext";

export default function Menu() {
    const { isAuthenticated, user, logout } = useAuth();
    const { totalItems } = useCart();
    const { lang, toggleLang, t } = useLanguage();
    const navigate = useNavigate();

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
                borderBottom: "1px solid #ddd",
                backgroundColor: "#faf7f2",
            }}
        >
            <Link
                to="/"
                style={{ fontWeight: "bold", fontSize: "1.2rem", textDecoration: "none", color: "#222" }}
            >
                {t.brand}
            </Link>

            <nav style={{ display: "flex", gap: "16px", alignItems: "center" }}>
                <Link to="/">{t.navHome}</Link>
                <Link to="/libros">{t.navCatalog}</Link>
                <Link to="/checkout">
                    {t.navCheckout} ({totalItems})
                </Link>

                {isAuthenticated ? (
                    <>
                        <Link to="/perfil">
                            {t.navProfile} ({user?.name})
                        </Link>
                        <button type="button" onClick={handleLogout}>
                            {t.logout}
                        </button>
                    </>
                ) : (
                    <Link to="/login">{t.navLogin}</Link>
                )}

                <button
                    type="button"
                    onClick={toggleLang}
                    aria-label={t.langSwitchLabel}
                    style={{
                        padding: "4px 10px",
                        borderRadius: "4px",
                        border: "1px solid #333",
                        backgroundColor: "#ffffff",
                        color: "#111111",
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