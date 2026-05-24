import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter } from "react-router-dom";
import EcommerceContextProvider from "./Store/Ecommerce-store.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <EcommerceContextProvider>
        <App />
      </EcommerceContextProvider>
    </BrowserRouter>
  </StrictMode>,
);
