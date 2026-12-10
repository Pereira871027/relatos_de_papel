// src/components/Profile/Profile.jsx
import { useAuth } from "../../hooks/useAuth";
import { useLanguage } from "../../context/language/LanguageContext";

export default function Profile() {
    const { t } = useLanguage();
    const { user, orders } = useAuth();
    const lastFiveOrders = orders.slice(0, 5);

    return (
        <section style={{ padding: "32px 24px", maxWidth: "800px", margin: "0 auto" }}>
            <h2>{t.userProfile}</h2>

            <div
                style={{
                    border: "1px solid #ddd",
                    borderRadius: "8px",
                    padding: "16px",
                    marginBottom: "24px",
                    backgroundColor: "#fff",
                }}
            >
                <p><strong>{t.name}:</strong> {user?.name}</p>
                <p><strong>{t.email}:</strong> {user?.email}</p>
                <p><strong>{t.role}:</strong> {user?.role}</p>
                <p><strong>{t.location}:</strong> {user?.city}</p>
            </div>

            <h3>{t.recentOrders}</h3>
            <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
                {lastFiveOrders.map((order) => (
                    <li
                        key={order.id}
                        style={{
                            border: "1px solid #e5e5e5",
                            borderRadius: "8px",
                            padding: "12px 16px",
                            backgroundColor: "#fafafa",
                        }}
                    >
                        <div>
                            <strong>{t.order} {order.id}</strong> — {t.date}: {order.date} — {t.total}:{" "}
                            <strong>${order.total.toFixed(2)}</strong> ({order.itemsCount} {t.bookCount})
                        </div>
                        <div style={{ fontSize: "0.9rem", color: "#555", marginTop: "4px" }}>
                            {t.titles}: {order.items.join(", ")}
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
}