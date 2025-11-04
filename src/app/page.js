import React, { useEffect, useState } from "react";
import { getIndianNews } from "./libs/newsApi"; // adjust path as needed
import NewsCard from "./components/NewsCard";
import AdSpace from "./components/AdSpace";

function Page() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const data = await getIndianNews();
        setNews(data || []);
      } catch (error) {
        console.error("Error fetching news:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  if (loading) {
    return <p>Loading news...</p>;
  }

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-2 col-span-3 space-y-4">
        {news.length > 0 ? (
          news.map((item, index) => (
            <NewsCard
              key={item.link ?? item.id ?? item.title ?? index}
              news={item}
            />
          ))
        ) : (
          <p>No news found.</p>
        )}
      </div>

      <aside className="space-y-4">
        <AdSpace size="medium" />
        <AdSpace size="large" />
      </aside>
    </div>
  );
}

export default Page;
