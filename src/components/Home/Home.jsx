// src/components/Home/Home.jsx
import { Link } from "react-router-dom";
import { useLanguage } from "../../context/language/LanguageContext";


export default function Home() {
    const { t } = useLanguage();

    return (
        <section style={{ padding: "48px 24px", maxWidth: "800px", margin: "0 auto" }}>
            <h1>{t.homeWelcome}</h1>
            <p>
                Explora nuestro catálogo de 500 títulos entre ficción contemporánea,
                realismo mágico, ensayo, misterio urbano y ciencia ficción.
            </p>
            <div style={{ display: "flex", gap: "12px", marginTop: "24px" }}>
                <Link
                    to="/libros"
                    style={{
                        padding: "10px 18px",
                        backgroundColor: "#222",
                        color: "black",
                        textDecoration: "none",
                        borderRadius: "6px",
                    }}
                >
                    Explorar libros
                </Link>
                <Link
                    to="/login"
                    style={{
                        padding: "10px 18px",
                        border: "1px solid #222",
                        color: "#black",
                        textDecoration: "none",
                        borderRadius: "6px",
                    }}
                >
                    Iniciar sesión
                </Link>
            </div>
        </section>
    );
}