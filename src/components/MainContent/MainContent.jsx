// src/components/MainContent/MainContent.jsx
import { Link } from "react-router-dom";
import { useBooks } from "../../hooks/useBooks";
import { useLanguage } from "../../context/language/LanguageContext";
import CartDrawer from "../CartDrawer/CartDrawer";

export default function MainContent() {
    const { filteredBooks, searchTerm, setSearchTerm } = useBooks();
    const { t } = useLanguage();

    console.log("[Render] MainContent -> búsqueda:", `"${searchTerm}"`, "| resultados:", filteredBooks.length);

    return (
        <main style={{ padding: "24px", maxWidth: "1280px", margin: "0 auto" }}>
            <div style={{ marginBottom: "20px" }}>
                <h2>{t.bookCatalog}</h2>
                <input
                    type="search"
                    placeholder={t.searchPlaceholder}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    aria-label={t.searchLabel}  
                    style={{
                        width: "100%",
                        maxWidth: "420px",
                        padding: "10px",
                        color: "#111111",          // Color de la letra al escribir
                        backgroundColor: "#ffffff", // Fondo del input
                        border: "1px solid #ccc",
                        borderRadius: "6px", }}
                />
                <p style={{ fontSize: "0.85rem", color: "#666", marginTop: "6px" }}>
                    {t.resultsCount(filteredBooks.length)}
                </p>
            </div>

            <div style={{ display: "flex", gap: "24px", alignItems: "flex-start" }}>
                <div
                    style={{
                        flex: 1,
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
                        gap: "16px",
                    }}
                >
                    {filteredBooks.map((book) => (
                        <article
                            key={book.id}
                            style={{
                                border: "1px solid #e0e0e0",
                                borderRadius: "8px",
                                padding: "12px",
                                backgroundColor: "#fff",
                            }}
                        >
                            <Link to={`/libro/${book.id}`} style={{ textDecoration: "none", color: "inherit" }}>
                                <img
                                    src={book.cover}
                                    alt={book.title}
                                    style={{ width: "100%", height: "240px", objectFit: "cover", borderRadius: "4px" }}
                                />
                                <h3 style={{ fontSize: "1rem", margin: "10px 0 4px" }}>{book.title}</h3>
                                <p style={{ margin: "0 0 6px", fontSize: "0.9rem", color: "#555" }}>{book.author}</p>
                                <strong>${book.price.toFixed(2)}</strong>
                            </Link>
                        </article>
                    ))}
                </div>

                <CartDrawer />
            </div>
        </main>
    );
}