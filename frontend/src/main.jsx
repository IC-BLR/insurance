// src/main.jsx
import React from "react";
import { createRoot } from "react-dom/client";

// IDP CSS imports
import "@idp-src/index.css";
import "@idp-src/App.css";
import "@idp-src/ntt-dashboard.css";

import App from "./App";
// import { ConfigProvider } from "./config/ConfigProvider";

const container = document.getElementById("root");
if (!container) throw new Error("No #root element found in index.html");

const root = createRoot(container);

root.render(
  <React.StrictMode>
    
      <App />
    
  </React.StrictMode>
);
