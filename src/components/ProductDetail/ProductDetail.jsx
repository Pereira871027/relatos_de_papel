// src/components/ProductDetail/ProductDetail.jsx
import { Link, useParams } from "react-router-dom";
import { useBooks } from "../../hooks/useBooks";
import { useLanguage } from "../../context/language/LanguageContext";
import { useCart } from "../../hooks/useCart";
import CartDrawer from "../CartDrawer/CartDrawer";

export default function ProductDetail() {
    const { id } = useParams();
    const { t } = useLanguage();
    const { getBookById } = useBooks();
    const { addToCart } = useCart();

    const book = getBookById(id);

    if (!book) {
        return (
            <section style={{ padding: "32px 24px" }}>
                <h2>{t.bookNotFound}</h2>
                <Link to="/libros">{t.backToCatalog}</Link>
            </section>
        );
    }

    return (
        <section style={{ padding: "24px", maxWidth: "1200px", margin: "0 auto" }}>
            <Link to="/libros">← {t.backToCatalog}</Link>

            <div style={{ display: "flex", gap: "24px", marginTop: "20px", alignItems: "flex-start" }}>
                <div
                    style={{
                        flex: 1,
                        display: "flex",
                        gap: "24px",
                        border: "1px solid #ddd",
                        borderRadius: "8px",
                        padding: "20px",
                        backgroundColor: "#fff",
                    }}
                >
                    <img
                        src={book.cover}
                        alt={book.title}
                        style={{ width: "220px", height: "310px", objectFit: "cover", borderRadius: "6px" }}
                    />
                    <div>
                        <span style={{ fontSize: "0.85rem", color: "#666" }}>{book.code} · {book.category}</span>
                        <h2 style={{ marginTop: "6px" }}>{book.title}</h2>
                        <p><strong>Autor:</strong> {book.author}</p>
                        <p>{book.synopsis}</p>
                        <p style={{ fontSize: "1.25rem" }}><strong>Precio: ${book.price.toFixed(2)}</strong></p>

                        <button
                            type="button"
                            onClick={() => addToCart(book)}
                            style={{
                                padding: "10px 18px",
                                cursor: "pointer",
                                backgroundColor: "#1b5e20",
                                color: "#fff",
                                border: "none",
                                borderRadius: "6px",
                            }}
                        >
                            Añadir al carrito
                        </button>
                    </div>
                </div>

                <CartDrawer />
            </div>
        </section>
    );
}