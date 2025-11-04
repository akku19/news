import { getIndianNews } from "@/libs/newsApi";
import AdSpace from "@/components/AdSpace";

export default async function SingleNewsPage({ params }: { params: { id: string } }) {
  const news = await getIndianNews("top");
  const item = news.find((n: any) => n.title.includes(params.id)) || news[0];

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <article className="md:col-span-2 space-y-4">
        <h1 className="text-2xl font-bold">{item.title}</h1>
        {item.image_url && <img src={item.image_url} alt={item.title} className="rounded-xl" />}
        <p className="text-gray-700 leading-relaxed">{item.description}</p>
      </article>

      <aside className="space-y-4">
        <AdSpace size="large" />
      </aside>
    </div>
  );
}
