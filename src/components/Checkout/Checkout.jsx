// src/components/Checkout/Checkout.jsx
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { useCart } from "../../hooks/useCart";
import { useLanguage } from "../../context/language/LanguageContext";

export default function Checkout() {
    const { cart, totalPrice, clearCart } = useCart();
    const { addOrder } = useAuth();
    const { t } = useLanguage();
    const navigate = useNavigate();

    const handleConfirmPayment = () => {
        if (cart.length === 0) return;

        addOrder(cart);

        // 1. Alerta de pedido realizado
        window.alert(t.paymentSuccess);         
        // 2. Vaciar el carrito
        clearCart();
        // 3. Redirigir a la vista de página principal
        navigate("/libros");
    };

    return (
        <section style={{ padding: "32px 24px", maxWidth: "700px", margin: "0 auto" }}>
            <h2>{t.checkoutTitle}</h2>
            <p>{t.checkoutDescription}</p>

            {cart.length === 0 ? (
                <p>{t.checkoutEmpty}</p>
            ) : (
                <>
                    <ul style={{ paddingLeft: "20px" }}>
                        {cart.map((item) => (
                            <li key={item.cartItemId} style={{ marginBottom: "8px" }}>
                                {item.title} — <strong>${item.price.toFixed(2)}</strong>
                            </li>
                        ))}
                    </ul>

                    <p style={{ fontSize: "1.2rem" }}>
                        <strong>{t.checkoutTotal}: ${totalPrice.toFixed(2)}</strong>
                    </p>

                    <button
                        type="button"
                        onClick={handleConfirmPayment}
                        style={{
                            padding: "12px 20px",
                            cursor: "pointer",
                            backgroundColor: "#222",
                            color: "#fff",
                            border: "none",
                            borderRadius: "6px",
                        }}
                    >
                        Confirmar pago
                    </button>
                </>
            )}
        </section>
    );
}
