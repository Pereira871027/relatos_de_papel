// src/components/Menu/Menu.jsx
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { useCart } from "../../hooks/useCart";

export default function Menu() {
    const { isAuthenticated, user, logout } = useAuth();
    const { totalItems } = useCart();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <header
            style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "12px 24px",
                borderBottom: "1px solid #ddd",
                backgroundColor: "#faf7f2",
            }}
        >
            <Link
                to="/"
                style={{ fontWeight: "bold", fontSize: "1.2rem", textDecoration: "none", color: "#222" }}
            >
                Relatos de Papel
            </Link>

            <nav style={{ display: "flex", gap: "16px", alignItems: "center" }}>
                <Link to="/">Inicio</Link>
                <Link to="/libros">Catálogo</Link>
                <Link to="/checkout">Checkout ({totalItems})</Link>

                {isAuthenticated ? (
                    <>
                        <Link to="/perfil">Perfil ({user?.name})</Link>
                        <button type="button" onClick={handleLogout}>
                            Cerrar sesión
                        </button>
                    </>
                ) : (
                    <Link to="/login">Iniciar sesión</Link>
                )}
            </nav>
        </header>
    );
}