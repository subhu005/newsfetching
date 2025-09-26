import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import NewsCard from "./components/NewsCard";
import GraphSection from "./components/GraphSection";
import ThemeToggle from "./components/ThemeToggle";

function App() {
  const [theme, setTheme] = useState("green");
  const [news, setNews] = useState([]);
  const [search, setSearch] = useState("");

  // Example API - replace with your own news/jobs API
  const API_URL = `https://newsapi.org/v2/everything?q=${search || "jobs"}&apiKey=YOUR_API_KEY`;

  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => {
        setNews(data.articles || []);
      })
      .catch(err => console.error(err));
  }, [search]);

  return (
    <div className={theme === "green" ? "theme-green" : "theme-light"}>
      <Navbar />
      <div className="container">
        <ThemeToggle theme={theme} setTheme={setTheme} />
        <input
          type="text"
          placeholder="Search career interests..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-box"
        />

        <div className="news-grid">
          {news.map((item, i) => (
            <NewsCard key={i} article={item} />
          ))}
        </div>

        <GraphSection news={news} />
      </div>
    </div>
  );
}

export default App;
