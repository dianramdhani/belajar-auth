import { useArticles } from '@/hooks/use-articles';
import { ArticleList } from '@/components/articles/article-list';

export function HomePage() {
  const { articles, isLoading, isError } = useArticles({ limit: 10 });

  if (isLoading) {
    return (
      <div className="container py-8">
        <div className="flex items-center justify-center py-12">
          <p className="text-muted-foreground">Loading articles...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="container py-8">
        <div className="text-center py-12">
          <p className="text-destructive">Failed to load articles. Please try again later.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight mb-2">Latest News</h1>
        <p className="text-muted-foreground">
          Stay updated with the latest stories from our journalists
        </p>
      </div>
      <ArticleList articles={articles || []} />
    </div>
  );
}
