import { Link } from 'react-router';
import { PlusCircle, Pencil, Trash2, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useMyArticles } from '@/hooks/use-articles';
import { usePermissions } from '@/hooks/use-permissions';

export function MyArticlesPage() {
  const { articles, isLoading, mutate } = useMyArticles();
  const { hasPermission } = usePermissions();

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this article?')) return;
    
    try {
      // API call would go here
      await mutate(); // Refresh the list
    } catch (error) {
      console.error('Failed to delete article:', error);
    }
  };

  return (
    <div className="container py-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight mb-2">My Articles</h1>
          <p className="text-muted-foreground">
            Manage and track all your articles
          </p>
        </div>
        <Button asChild>
          <Link to="/dashboard/journalist/create">
            <PlusCircle className="mr-2 h-4 w-4" />
            New Article
          </Link>
        </Button>
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-muted-foreground">
          Loading your articles...
        </div>
      ) : articles && articles.length > 0 ? (
        <div className="grid gap-4">
          {articles.map((article) => (
            <Card key={article.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="text-lg">
                      <Link to={`/articles/${article.id}`} className="hover:text-primary">
                        {article.title}
                      </Link>
                    </CardTitle>
                    <CardDescription>
                      {article.category.name} • Published on {new Date(article.publishedAt || article.createdAt).toLocaleDateString()}
                    </CardDescription>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    article.status === 'published' ? 'bg-green-100 text-green-800' :
                    article.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    article.status === 'rejected' ? 'bg-red-100 text-red-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {article.status}
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Eye className="h-4 w-4" />
                      {article.viewCount} views
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" asChild>
                      <Link to={`/articles/${article.id}`}>
                        <Eye className="h-4 w-4" />
                      </Link>
                    </Button>
                    {hasPermission('edit:own_article') && (
                      <Button variant="ghost" size="sm">
                        <Pencil className="h-4 w-4" />
                      </Button>
                    )}
                    {hasPermission('delete:own_article') && (
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={handleDelete}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="text-center py-12">
            <p className="text-muted-foreground mb-4">
              You haven't written any articles yet.
            </p>
            <Button asChild>
              <Link to="/dashboard/journalist/create">Write your first article</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
