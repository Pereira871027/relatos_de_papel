// src/components/CartDrawer/CartDrawer.jsx
import { useNavigate } from "react-router-dom";
import { useCart } from "../../hooks/useCart";
import { useLanguage } from "../../context/language/LanguageContext";

export default function CartDrawer() {
    const { cart, totalItems, totalPrice, isCartOpen, toggleCart, removeFromCart } = useCart();
    const { t } = useLanguage();        
    const navigate = useNavigate();

    console.log("[Render] CartDrawer -> items:", totalItems, "| abierto:", isOpen);

    return (
        <aside
            style={{
                width: "300px",
                border: "1px solid #ccc",
                borderRadius: "8px",
                padding: "16px",
                backgroundColor: "#fff",
                height: "fit-content",
                position: "sticky",
                top: "16px",
            }}
        >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h3 style={{ margin: 0 }}>{t.cartTitle} ({totalItems})</h3>
                <button type="button" onClick={toggleCart}>
                    {isCartOpen ? t.hide : t.show}
                </button>
            </div>

            {isCartOpen && (
                <div style={{ marginTop: "12px" }}>
                    {cart.length === 0 ? (
                        <p style={{ color: "#666" }}>{t.cartEmpty}</p>
                    ) : (
                        <>
                            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                                {cart.map((item) => (
                                    <li
                                        key={item.cartItemId}
                                        style={{
                                            display: "flex",
                                            justifyContent: "space-between",
                                            alignItems: "center",
                                            padding: "8px 0",
                                            borderBottom: "1px solid #eee",
                                            gap: "8px",
                                        }}
                                    >
                                        <div>
                                            <strong style={{ fontSize: "0.9rem" }}>{item.title}</strong>
                                            <div style={{ fontSize: "0.85rem", color: "#444" }}>${item.price.toFixed(2)}</div>
                                        </div>
                                        <button type="button" onClick={() => removeFromCart(item.cartItemId)}>
                                            Quitar
                                        </button>
                                    </li>
                                ))}
                            </ul>

                            <div style={{ marginTop: "12px", fontWeight: "bold" }}>
                                Total: ${totalPrice.toFixed(2)}
                            </div>

                            <button
                                type="button"
                                onClick={() => navigate("/checkout")}
                                style={{
                                    marginTop: "12px",
                                    width: "100%",
                                    padding: "10px",
                                    cursor: "pointer",
                                    backgroundColor: "#222",
                                    color: "#fff",
                                    border: "none",
                                    borderRadius: "6px",
                                }}
                            >
                                Proceder al checkout
                            </button>
                        </>
                    )}
                </div>
            )}
        </aside>
    );
}