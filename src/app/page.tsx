import { getIndianNews } from "@/libs/newsApi";
import NewsCard from "@/components/NewsCard";
import AdSpace from "@/components/AdSpace";

export default async function HomePage() {
  const news = await getIndianNews("top");

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-2 col-span-3 space-y-4">
        {news.map((item: any) => (
          <NewsCard key={item.link} news={item} />
        ))}
      </div>

      <aside className="space-y-4">
        <AdSpace size="medium" />
        <AdSpace size="large" />
      </aside>
    </div>
  );
}
