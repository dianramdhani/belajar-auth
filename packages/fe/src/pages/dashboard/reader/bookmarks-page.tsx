import { Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ArticleList } from '@/components/articles/article-list';
import { useBookmarks } from '@/hooks/use-articles';

export function BookmarksPage() {
  const { bookmarks, isLoading } = useBookmarks();

  // Transform bookmarks to articles for ArticleList component
  const articles = bookmarks?.map((bookmark) => ({
    ...bookmark.article,
  }));

  return (
    <div className="container py-8">
      <div className="mb-8">
        <Button variant="ghost" asChild className="mb-4">
          <Link to="/dashboard/reader">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Link>
        </Button>
        <h1 className="text-4xl font-bold tracking-tight mb-2">Bookmarks</h1>
        <p className="text-muted-foreground">
          Your saved articles for later reading
        </p>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <p className="text-muted-foreground">Loading bookmarks...</p>
        </div>
      ) : (
        <ArticleList 
          articles={articles || []} 
          emptyMessage="You haven't bookmarked any articles yet."
        />
      )}
    </div>
  );
}
