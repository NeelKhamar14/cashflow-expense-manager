import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./style.css";

// React mounts the application into the root element in client/index.html.
createRoot(document.getElementById("root")).render(<App />);
