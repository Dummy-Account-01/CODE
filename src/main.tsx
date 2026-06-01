import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { Toaster } from "react-hot-toast";
import App from "./App";
import theme from "@/theme";
import "./index.css";
import { Provider } from 'react-redux';
import { store } from './store';

async function bootstrap() {
  // MSW setup
  if (import.meta.env.DEV && import.meta.env.VITE_USE_MOCKS === "true") {
    const { worker } = await import("@/mocks/browser");
    await worker.start({ onUnhandledRequest: "bypass" });
  }

  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <BrowserRouter>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <Provider store={store}>          
            <Toaster
              position="top-center"
              toastOptions={{
                duration: 4000,
                style: { fontSize: "0.9rem" },
              }}
            />
            <App />
          </Provider>
        </ThemeProvider>
      </BrowserRouter>
    </StrictMode>
  );
}

bootstrap();
