import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "@radix-ui/themes/styles.css";
import "./index.css";
import { Theme } from "@radix-ui/themes";
import { BrowserRouter, Route, Routes } from "react-router";
import "./i18n";
import { HomePage } from "./features/home/pages/HomePage.tsx";

// todo add import aliases

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Theme>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<div>Hello</div>} />
        </Routes>
      </BrowserRouter>
    </Theme>
  </StrictMode>,
);
