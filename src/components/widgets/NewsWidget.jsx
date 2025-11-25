import React, { useEffect, useState } from "react";

const API_KEY = "cb86bd217a544fe28ad3da05ebcad122";
const NEWS_URL = `https://newsapi.org/v2/top-headlines?country=us&apiKey=${API_KEY}`;

const NewsWidget = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load from localStorage first (fast)
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("news-widget"));
    if (saved) setNews(saved);
  }, []);

  // Fetch fresh news from API
  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await fetch(NEWS_URL);
        const data = await res.json();
        if (data.articles) {
          setNews(data.articles);
          localStorage.setItem("news-widget", JSON.stringify(data.articles));
        }
      } catch (err) {
        console.error("News API Error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  if (loading)
    return (
      <div className="p-4 bg-white dark:bg-gray-900 rounded shadow">
        Loading news...
      </div>
    );

  return (
    <div className="w-full h-full overflow-auto p-3 bg-white dark:bg-gray-900 rounded shadow">
      <h2 className="font-semibold text-lg mb-3">Latest News</h2>

      <div className="flex flex-col gap-3">
        {news.slice(0, 10).map((item, idx) => (
          <div key={idx} className="p-3 border rounded hover:bg-gray-100 dark:hover:bg-gray-800">
            <h3 className="font-semibold">{item.title}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {item.description || "No description available"}
            </p>
            <a
              href={item.url}
              target="_blank"
              className="text-blue-600 text-sm mt-2 inline-block"
            >
              Read more →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsWidget;
