import { BrowserRouter } from "react-router-dom";
import { AppRoutes } from "./router";
import { I18nextProvider } from "react-i18next";
import i18n from "./i18n";
import { LangProvider } from "@/pages/portfolio/lang";
import { ThemeProvider } from "@/pages/portfolio/theme";


function App() {
  return (
    <I18nextProvider i18n={i18n}>
      <LangProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <ThemeProvider>
            <AppRoutes />
          </ThemeProvider>
        </BrowserRouter>
      </LangProvider>
    </I18nextProvider>
  );
}

export default App;
