import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { useLanguage } from "../../context/language/LanguageContext";

export default function Home() {
    const { isAuthenticated } = useAuth();
    const { t } = useLanguage();

    return (
        <main style={{ maxWidth: "800px", margin: "48px auto", padding: "0 24px", textAlign: "center" }}>
            <h1 style={{ fontSize: "2.2rem", marginBottom: "16px" }}>{t.homeTitle}</h1>
            <p style={{ fontSize: "1.1rem", color: "#555", marginBottom: "32px" }}>
                {t.homeSubtitle}
            </p>
            <div style={{ display: "flex", gap: "16px", justifyContent: "center" }}>
                <Link
                    to="/libros"
                    style={{
                        padding: "12px 24px",
                        backgroundColor: "#222",
                        color: "#fff",
                        textDecoration: "none",
                        borderRadius: "6px",
                        fontWeight: "600",
                    }}
                >
                    {t.homeExplore}
                </Link>
                {!isAuthenticated && (
                    <Link
                        to="/login"
                        style={{
                            padding: "12px 24px",
                            border: "1px solid #222",
                            color: "#222",
                            textDecoration: "none",
                            borderRadius: "6px",
                            fontWeight: "600",
                        }}
                    >
                        {t.navLogin}
                    </Link>
                )}
            </div>
        </main>
    );
}