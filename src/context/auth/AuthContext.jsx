// src/context/auth/AuthContext.jsx
import { createContext, useContext, useState } from "react";
import { mockUser, initialMockOrders } from "../../utils/mockBooks";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [orders, setOrders] = useState(initialMockOrders);

    const isAuthenticated = Boolean(user);

    const login = (email) => {
        setUser({
            ...mockUser,
            email: email?.trim() || mockUser.email,
        });
    };

    const logout = () => {
        setUser(null);
    };

    const addOrder = (cartItems) => {
        const total = Number(
            cartItems.reduce((acc, item) => acc + item.price, 0).toFixed(2)
        );
        const newOrder = {
            id: `PED-${Math.floor(1006 + Math.random() * 8999)}`,
            date: new Date().toISOString().slice(0, 10),
            total,
            itemsCount: cartItems.length,
            items: cartItems.map((item) => item.title),
        };

        // Mantiene siempre los últimos 5 pedidos
        setOrders((prevOrders) => [newOrder, ...prevOrders].slice(0, 5));
    };

    return (
        <AuthContext.Provider
            value={{ user, isAuthenticated, orders, login, logout, addOrder }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuthContext() {
    return useContext(AuthContext);
}