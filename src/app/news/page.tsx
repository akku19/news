import { getIndianNews } from "@/libs/newsApi";
import NewsCard from "@/components/NewsCard";
import AdSpace from "@/components/AdSpace";

export default async function NewsListPage() {
  const news = await getIndianNews("politics");

  return (
    <div className="flex gap-6">
      <div className="grid md:grid-cols-3 gap-3 w-[70%]">
        {news.map((item: any) => (
          <NewsCard key={item.link} news={item} />
        ))}
      </div>
      <aside className="space-y-4 flex-1">
        <AdSpace size="medium" />
      </aside>
    </div>
  );
}
