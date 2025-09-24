import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const { t, i18n } = useTranslation();
  const [darkMode, setDarkMode] = useState(false);

  // Load saved theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setDarkMode(true);
      document.body.classList.add("dark-mode");
    }
  }, []);

  // Change theme
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.body.classList.add("dark-mode");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("dark-mode");
      localStorage.setItem("theme", "light");
    }
  };

  // Change language
  const changeLanguage = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const lang = e.target.value;
    i18n.changeLanguage(lang);
    localStorage.setItem("lang", lang);
  };

  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-links">
          <a href="#home">{t("menu.home")}</a>
          <a href="#learn">{t("menu.learn")}</a>
          <a href="#selfCheck">{t("menu.selfCheck")}</a>
          <a href="#community">{t("menu.community")}</a>
          <a href="#experts">{t("menu.experts")}</a>
        </div>

        <div style={{ display: "flex", alignItems: "center" }}>
          <div className="lang-switcher">
            <select value={i18n.language} onChange={changeLanguage}>
              <option value="en">English</option>
              <option value="hi">हिंदी (Hindi)</option>
              <option value="te">తెలుగు (Telugu)</option>
              <option value="ta">தமிழ் (Tamil)</option>
              <option value="kn">ಕನ್ನಡ (Kannada)</option>
              <option value="ml">മലയാളം (Malayalam)</option>
              <option value="gu">ગુજરાતી (Gujarati)</option>
              <option value="mr">मराठी (Marathi)</option>
              <option value="bn">বাংলা (Bengali)</option>
              <option value="ur">اردو (Urdu)</option>
            </select>
          </div>
          <button className="toggle-btn" onClick={toggleDarkMode}>
            {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>
      </nav>

      {/* Full Page Container */}
      <div className="page-container">
        <section className="page-content">
          <h1>{t("page.title")}</h1>
          <p>{t("page.subtitle")}</p>
        </section>
      </div>
    </div>
  );
}

export default App;
