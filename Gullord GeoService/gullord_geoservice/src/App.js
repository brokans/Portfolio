import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import "bootstrap/dist/css/bootstrap.min.css";
import "./styles/global.css";
import "./styles/hero.css";
import { Link, Route, Routes } from "react-router-dom";
import HomePage from './pages/HomePage';
import Services from "./pages/Services";
import NavBar from "./components/NavBar";
import Projects from "./pages/Projects";
import Contacts from "./pages/Contacts";
import About from "./pages/About";



function App() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.documentElement.lang = i18n.resolvedLanguage || "nb";
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", t("metadata.description"));
  }, [i18n.resolvedLanguage, t]);

  return (
    <div className="App">
      <NavBar />

      <Link to="/"></Link>
      <Link to="services"></Link>
      <Link to="projects"></Link>
      <Link to="contacts"></Link>
      <Link to="about"></Link>      

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<Services />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </div>
  );
}

export default App;
