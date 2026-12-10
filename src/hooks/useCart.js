// src/hooks/useCart.js
import { useStoreContext } from "../context/global/StoreContext";
import { useLanguage } from "../context/language/LanguageContext";

export function useCart() {
    const { t } = useLanguage();
    const {
        cart,
        isCartOpen,
        toggleCart,
        addToCart,
        removeFromCart,
        clearCart,
    } = useStoreContext();

    const totalPrice = Number(
        cart.reduce((sum, item) => sum + item.price, 0).toFixed(2)
    );

    return {
        cart,
        totalItems: cart.length,
        totalPrice,
        isCartOpen,
        toggleCart,
        addToCart,
        removeFromCart,
        clearCart,
    };
}