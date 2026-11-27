// src/components/Login/Login.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../../context/language/LanguageContext";               
import { useAuth } from "../../hooks/useAuth";
import { mockUser } from "../../utils/mockBooks";

export default function Login() {
    const { t } = useLanguage();
    const [email, setEmail] = useState(mockUser.email);
    const [password, setPassword] = useState("123456");
    const [error, setError] = useState("");
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!email.trim() || !password.trim()) {
            setError("Ingresa tu correo y contraseña.");
            return;
        }
        setError("");
        login(email);
        navigate("/perfil");
    };

    return (
        <section style={{ padding: "40px 24px", maxWidth: "420px", margin: "0 auto" }}>
            <h2>Iniciar sesión</h2>
            <p style={{ fontSize: "0.9rem", color: "#555" }}>
                Acceso simulado para usuarios existentes de Relatos de Papel.
            </p>

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <div>
                    <label htmlFor="email">Correo electrónico</label>
                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        style={{ width: "100%", padding: "8px", marginTop: "4px" }}
                    />
                </div>

                <div>
                    <label htmlFor="password">Contraseña</label>
                    <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        style={{ width: "100%", padding: "8px", marginTop: "4px" }}
                    />
                </div>

                {error && <p style={{ color: "crimson", margin: 0 }}>{error}</p>}

                <button type="submit" style={{ padding: "10px", cursor: "pointer" }}>
                    Entrar al perfil
                </button>
            </form>
        </section>
    );
}