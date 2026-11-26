// src/context/global/StoreContext.jsx
import { createContext, useContext, useState } from "react";
import { mockBooks } from "../../utils/mockBooks";

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
    const [books] = useState(mockBooks);
    const [searchTerm, setSearchTerm] = useState("");
    const [cart, setCart] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(true);

    // Agrega un libro al carrito (se usará únicamente desde la vista de detalle del libro)
    const addToCart = (book) => {
        setCart((prevCart) => [...prevCart, { ...book, cartItemId: `${book.id}-${Date.now()}-${Math.random()}` }]);
        setIsCartOpen(true);
    };

    const removeFromCart = (cartItemId) => {
        setCart((prevCart) => prevCart.filter((item) => item.cartItemId !== cartItemId));
    };

    const clearCart = () => {
        setCart([]);
    };

    const toggleCart = () => {
        setIsCartOpen((prev) => !prev);
    };

    return (
        <StoreContext.Provider
            value={{
                books,
                searchTerm,
                setSearchTerm,
                cart,
                isCartOpen,
                toggleCart,
                addToCart,
                removeFromCart,
                clearCart,
            }}
        >
            {children}
        </StoreContext.Provider>
    );
}

export function useStoreContext() {
    return useContext(StoreContext);
}