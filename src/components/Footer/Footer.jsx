// src/components/Footer/Footer.jsx

import { useLanguage } from "../../context/language/LanguageContext"; 
export default function Footer() {
    const { t } = useLanguage();
    return (
        <footer
            style={{
                marginTop: "48px",
                padding: "20px 24px",
                borderTop: "1px solid #ddd",
                textAlign: "center",            
                fontSize: "0.9rem",
                color: "#666",
            }}
        >
            {t.footerText}
        </footer>
    );
}