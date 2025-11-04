import Link from "next/link";

export default function NewsCard({ news }: { news: any }) {
  const id = encodeURIComponent(news.title.replace(/\s+/g, "-"));
  const newsSource = news?.source_id?.toUpperCase() || "भारत"; // fallback if API doesn’t include region

  return (
    <Link
      href={`/news/${id}`}
      className="flex flex-col justify-between"
    >
      {/* {news.image_url && (
        <img
          src={news.image_url}
          alt={news.title}
          className="w-full h-48 object-cover"
        />
      )}

      <div className="p-4 space-y-2">
        <span className="inline-block bg-primary/10 text-primary text-xs font-medium px-2 py-1 rounded-full">
          {newsSource}
        </span>

        <h2 className="font-semibold text-lg leading-tight">{news.title}</h2>

        <p className="text-gray-600 text-sm line-clamp-3">
          {news.description}
        </p>
      </div> */}

      <div className="bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700 h-full">
        {news.image_url && (
          <img
            src={news.image_url}
            alt={news.title}
            className="w-full h-48 object-cover"
          />
        )}
        <div className="p-5">
          <span className="inline-block bg-gray/10 text-primary text-xs font-medium rounded-full mb-2">
            News Source: {newsSource}
          </span>
            <h5 className="mb-2 text-xl font-bold tracking-tight text-gray-900 dark:text-white">{news.title}</h5>
          <p className="mb-3 font-normal text-gray-700 dark:text-gray-400 line-clamp-3">{news.description}</p>
          <div
            className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
          >
              Read more
              <svg className="rtl:rotate-180 w-3.5 h-3.5 ms-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M1 5h12m0 0L9 1m4 4L9 9" />
              </svg>
          </div>
        </div>
      </div>

    </Link>


  );
}
