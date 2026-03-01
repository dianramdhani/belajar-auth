import { useEffect } from 'react';
import { useParams } from 'react-router';
import { Calendar, User, Eye, Clock } from 'lucide-react';
import { useArticle } from '@/hooks/use-articles';
import { useAuth } from '@/hooks/use-auth';
import { usePermissions } from '@/hooks/use-permissions';
import { useRecordReadingHistory } from '@/hooks/use-articles';
import { Button } from '@/components/ui/button';
import { BookmarkButton } from '@/components/articles/bookmark-button';

export function ArticlePage() {
  const { id } = useParams<{ id: string }>();
  const { article, isLoading, isError } = useArticle(id!);
  const { isAuthenticated } = useAuth();
  const { hasPermission } = usePermissions();
  const recordReadingHistory = useRecordReadingHistory();

  // Record reading history when article loads
  useEffect(() => {
    if (article && isAuthenticated) {
      recordReadingHistory(article.id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [article?.id, isAuthenticated]);

  if (isLoading) {
    return (
      <div className="container py-8">
        <div className="flex items-center justify-center py-12">
          <p className="text-muted-foreground">Loading article...</p>
        </div>
      </div>
    );
  }

  if (isError || !article) {
    return (
      <div className="container py-8">
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold mb-2">Article Not Found</h2>
          <p className="text-muted-foreground">
            The article you're looking for doesn't exist or has been removed.
          </p>
        </div>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const isAuthor = article.authorId === article.author.id;
  const canEdit = hasPermission('edit:any_article') || 
    (hasPermission('edit:own_article') && isAuthor);

  return (
    <article className="container py-8 max-w-3xl">
      <header className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
            {article.category.name}
          </span>
          {isAuthenticated && hasPermission('bookmark:article') && (
            <BookmarkButton articleId={article.id} isBookmarked={false} />
          )}
        </div>
        <h1 className="text-4xl font-bold tracking-tight mb-4">{article.title}</h1>
        <p className="text-xl text-muted-foreground mb-6">{article.excerpt}</p>
        
        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <User className="h-4 w-4" />
            {article.author.name}
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            {formatDate(article.publishedAt || article.createdAt)}
          </span>
          <span className="flex items-center gap-1">
            <Eye className="h-4 w-4" />
            {article.viewCount} views
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            {Math.ceil(article.content.length / 1000)} min read
          </span>
        </div>
      </header>

      <div className="prose prose-lg dark:prose-invert max-w-none">
        {article.content.split('\n').map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      {canEdit && (
        <div className="mt-8 pt-8 border-t">
          <Button asChild>
            <a href={`/dashboard/journalist/articles/${article.id}/edit`}>
              Edit Article
            </a>
          </Button>
        </div>
      )}
    </article>
  );
}
