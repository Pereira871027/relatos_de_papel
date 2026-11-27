import { createContext, useContext, useState, useEffect } from "react";

const translations = {
    es: {
        brand: "Relatos de Papel",
        lightmode: "Modo claro",
        darkmode: "Modo oscuro",
        isDark: "Modo oscuro",
        themeSwitchLabel: "Cambiar tema",
        order: "Pedido",
        navHome: "Inicio",
        navCatalog: "Catálogo",
        navCheckout: "Checkout",
        navLogin: "Iniciar sesión",
        simulatedAccess: "Acceso simulado para usuarios existentes de Relatos de Papel.",
        navProfile: "Perfil",
        logout: "Cerrar sesión",
        homeTitle: "Bienvenido a Relatos de Papel",
        homeSubtitle:
            "Explora nuestro catálogo de 500 títulos, consulta el detalle de cada obra y gestiona tu carrito o pedidos.",
        homeExplore: "Explorar libros",
        catalogTitle: "Catálogo de Libros",
        searchPlaceholder: "Buscar libro por título...",
        searchAria: "Buscar por título",
        resultsCount: (count) =>
            `Mostrando ${count} ${count === 1 ? "resultado" : "resultados"}`,
        backToCatalog: "← Volver al catálogo",
        name: "Nombre",
        email: "Correo electrónico",
        role: "Rol",
        location: "Ubicación",  
        bookCode: "Código",
        bookCategory: "Categoría",
        bookAuthor: "Autor",
        bookSynopsis: "Sinopsis",
        addToCart: "Añadir al carrito",
        cartTitle: "Carrito",
        hide: "Ocultar",
        show: "Mostrar",
        cartEmpty: "Tu carrito está vacío.",
        total: "Total",
        proceedCheckout: "Proceder al checkout",
        loginTitle: "Iniciar sesión",
        emailLabel: "Correo electrónico",
        passwordLabel: "Contraseña",
        password: "Contraseña",
        loginSubmit: "Entrar al perfil",
        profileTitle: "Perfil de usuario",
        recentOrders: "Últimos 5 pedidos realizados",
        checkoutTitle: "Finalizar compra",
        checkoutDescription: "Revisa el resumen de tus libros antes de confirmar el pago:",
        checkoutTotal: "Total a pagar",
        confirmPayment: "Confirmar pago",
        paymentSuccess: (total) =>
            `Pago confirmado por $${total}. Tu pedido ha sido registrado.`,
        footerText:
            "Relatos de Papel · Catálogo Front-end en React y React Router v6",
        langSwitchLabel: "Cambiar idioma",
    },
    en: {
        brand: "Relatos de Papel",
        navHome: "Home",
        navCatalog: "Catalog",
        darkmode: "Dark mode",
        lightmode: "Light mode",
        isDark: "Dark mode",
        themeSwitchLabel: "Switch theme",
        navCheckout: "Checkout",
        navLogin: "Sign in",
        navProfile: "Profile",
        logout: "Sign out",
        homeTitle: "Welcome to Relatos de Papel",
        homeSubtitle:
            "Browse our catalog of 500 titles, inspect each book's details, and manage your cart or orders.",
        homeExplore: "Explore books",
        catalogTitle: "Book Catalog",
        searchPlaceholder: "Search book by title...",
        searchAria: "Search by title",
        resultsCount: (count) =>
            `Showing ${count} ${count === 1 ? "result" : "results"}`,
        backToCatalog: "← Back to catalog",
        bookCode: "Code",
        name: "Name",
        email: "Email",
        location: "Location",
        role: "Role",
        bookCategory: "Category",
        bookAuthor: "Author",
        bookSynopsis: "Synopsis",
        addToCart: "Add to cart",
        cartTitle: "Cart",
        hide: "Hide",
        show: "Show",
        cartEmpty: "Your cart is empty.",
        total: "Total",
        proceedCheckout: "Proceed to checkout",
        loginTitle: "Sign in",
        emailLabel: "Email address",
        passwordLabel: "Password",
        password: "Password",
        checkoutDescription: "Review your book summary before confirming payment:",
        simulatedAccess: "Simulated access for existing users of Paper Stories.",
        loginSubmit: "Go to profile",   
        profileTitle: "User Profile",
        order: "Order", 
        date: "Date",
        titles: "Titles",
        bookCount: "book(s)",
        recentOrders: "Last 5 orders placed",
        checkoutTitle: "Checkout",
        confirmPayment: "Confirm payment",
        paymentSuccess: (total) =>
            `Payment confirmed for $${total}. Your order has been recorded.`,
        footerText:
            "Relatos de Papel · Front-end Catalog in React and React Router v6",
        langSwitchLabel: "Switch language",
    },
};

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
    const [lang, setLang] = useState(() => {
        return localStorage.getItem("rdp_lang") || "es";
    });

    useEffect(() => {
        localStorage.setItem("rdp_lang", lang);
        document.documentElement.lang = lang;
    }, [lang]);

    const toggleLang = () => {
        setLang((prev) => (prev === "es" ? "en" : "es"));
    };

    const t = translations[lang] || translations.es;

    return (
        <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const ctx = useContext(LanguageContext);
    if (!ctx) {
        throw new Error("useLanguage must be used inside LanguageProvider");
    }
    return ctx;
}