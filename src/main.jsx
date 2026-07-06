import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { GadgetProvider } from "./context/GadgetContext.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <GadgetProvider>
        <App />
      </GadgetProvider>
    </BrowserRouter>
  </React.StrictMode>
);
