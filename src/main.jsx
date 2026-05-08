import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import Mycontext from "../context/MyContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Mycontext>
        <App />
      </Mycontext>
    </BrowserRouter>
  </StrictMode>,
);
