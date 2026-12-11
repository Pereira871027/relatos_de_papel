// src/App.jsx
import { Navigate, Route, Routes } from "react-router-dom";
import Menu from "./components/Menu/Menu";
import Home from "./components/Home/Home";
import Login from "./components/Login/Login";
import MainContent from "./components/MainContent/MainContent";
import ProductDetail from "./components/ProductDetail/ProductDetail";
import PrivateRoute from "./components/PrivateRoute/PrivateRoute";
import Checkout from "./components/Checkout/Checkout";
import Profile from "./components/Profile/Profile";
import Footer from "./components/Footer/Footer";

export default function App() {
    const location = useLocation();

    console.log("[Render] App -> ruta actual:", location.pathname);

    return (
        <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
            <Menu />

            <div style={{ flex: 1 }}>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/libros" element={<MainContent />} />
                    <Route path="/libro/:id" element={<ProductDetail />} />
                    <Route
                        path="/checkout"
                        element={
                            <PrivateRoute>
                                <Checkout />
                            </PrivateRoute>
                        }
                    />
                    <Route
                        path="/perfil"
                        element={
                            <PrivateRoute>
                                <Profile />
                            </PrivateRoute>
                        }
                    />
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </div>

            <Footer />
        </div>
    );
}