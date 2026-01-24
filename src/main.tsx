import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

import { BrowserRouter } from "react-router-dom";
import CategoriesContextProvider from "./contexts/CategoriesContext/CategoriesContext.tsx";
import LoadingContextProvider from "./contexts/LoadingContext/LoadingContext.tsx";
import AppDataLoader from "./components/pages/AppDataLoader/AppDataLoader.tsx";
import BooksContextProvider from "./contexts/BooksContext/BooksContext.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      {/* context [start] */}
      <LoadingContextProvider>
        <BooksContextProvider>
          <CategoriesContextProvider>
            <AppDataLoader>
              <App />
            </AppDataLoader>
          </CategoriesContextProvider>
        </BooksContextProvider>
      </LoadingContextProvider>
      {/* context [end] */}
    </BrowserRouter>
  </StrictMode>
);
