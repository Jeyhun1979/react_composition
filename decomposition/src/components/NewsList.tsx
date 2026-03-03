import NewsItem from "./NewsItem";
import type { NewsItemProps } from "./NewsItem";

/** Список новостей, рендерит несколько NewsItem */
export default function NewsList({ items }: { items: NewsItemProps[] }) {
  return (
    <section className="news-list">
      {items.map((item, idx) => (
        <NewsItem key={idx} {...item} />
      ))}
    </section>
  );
}
