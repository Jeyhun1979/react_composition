import type { ReactNode } from "react";

/** Одиночная новость с иконкой, текстом и ссылкой */
export interface NewsItemProps {
  icon?: ReactNode;
  title: string;
  href?: string;
}

export default function NewsItem({ icon, title, href }: NewsItemProps) {
  return (
    <article className="news-item">
      {icon && <span className="news-icon">{icon}</span>}
      {href ? <a href={href}>{title}</a> : <span>{title}</span>}
    </article>
  );
}
