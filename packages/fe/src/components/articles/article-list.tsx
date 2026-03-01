import { ArticleCard } from './article-card';
import type { Article } from '@/types';

interface ArticleListProps {
  articles: Article[];
  emptyMessage?: string;
}

export function ArticleList({ articles, emptyMessage = 'No articles found.' }: ArticleListProps) {
  if (!articles || articles.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {articles.map((article) => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </div>
  );
}
