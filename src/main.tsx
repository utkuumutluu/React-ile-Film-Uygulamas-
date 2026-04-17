import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx"; // Uygulamanın ana bileşenini içeri aktarıyoruz
import "./index.css"; // Tailwind ve global stilleri içeri aktarıyoruz

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <App />
    </StrictMode>,
);
