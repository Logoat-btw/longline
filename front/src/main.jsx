import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { WaterlineProvider } from "./stores/WaterlineProvider.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <WaterlineProvider>
      <App />
    </WaterlineProvider>
  </StrictMode>
);
