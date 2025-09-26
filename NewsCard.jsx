import React from "react";

export default function NewsCard({ article }) {
  return (
    <div className="news-card">
      <img src={article.urlToImage || "/bg.jpg"} alt={article.title} />
      <h3>{article.title}</h3>
      <p>{article.description}</p>
      <a href={article.url} target="_blank">Read More</a>
    </div>
  );
}
