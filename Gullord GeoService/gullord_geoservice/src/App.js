import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import "bootstrap/dist/css/bootstrap.min.css";
import "./styles/global.css";
import "./styles/hero.css";
import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import HomePage from './pages/HomePage';
import Services from "./pages/Services";
import NavBar from "./components/NavBar";
import Contacts from "./pages/Contacts";
import About from "./pages/About";
const seoPages = {
  "/": "home",
  "/services": "services",
  "/contacts": "contacts",
  "/about": "about",
};

function App() {
  const { t, i18n } = useTranslation();
  const { pathname } = useLocation();
  const path = pathname.toLowerCase().replace(/\/+$/, "") || "/";
  const page = seoPages[path];

  useEffect(() => {
    document.documentElement.lang = i18n.resolvedLanguage || "nb";
    if (!page) return;

    document.title = t(`metadata.${page}.title`);
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", t(`metadata.${page}.description`));

    const canonical = document.createElement("link");
    canonical.rel = "canonical";
    canonical.href = `https://gullordgeoservice.no${path}`;
    document.head.appendChild(canonical);
    return () => canonical.remove();
  }, [i18n.resolvedLanguage, page, path, t]);

  return (
    <div className="App">
      <NavBar />

      <Link to="/"></Link>
      <Link to="services"></Link>
      <Link to="contacts"></Link>
      <Link to="about"></Link>      

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<Services />} />
        <Route path="/projects" element={<Navigate to="/services" replace />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </div>
  );
}

export default App;
