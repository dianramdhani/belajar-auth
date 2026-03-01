import { useParams, Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ArticleList } from '@/components/articles/article-list';
import { useArticles } from '@/hooks/use-articles';

export function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const { articles, isLoading } = useArticles({ category: slug });

  return (
    <div className="container py-8">
      <div className="mb-8">
        <Button variant="ghost" asChild className="mb-4">
          <Link to="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
        </Button>
        <h1 className="text-4xl font-bold tracking-tight capitalize">
          {slug?.replace(/-/g, ' ')}
        </h1>
        <p className="text-muted-foreground">
          Browse all articles in this category
        </p>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <p className="text-muted-foreground">Loading articles...</p>
        </div>
      ) : (
        <ArticleList articles={articles || []} />
      )}
    </div>
  );
}
