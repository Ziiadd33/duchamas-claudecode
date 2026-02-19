import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// ❌ Eliminado todo lo que hacía scroll automático
// ❌ Eliminado forceTop
// ❌ Eliminado el listener global de clicks
// ❌ Eliminado el popstate scroll
// ❌ Ahora no interfiere con tu fade

createRoot(document.getElementById("root")!).render(<App />);
