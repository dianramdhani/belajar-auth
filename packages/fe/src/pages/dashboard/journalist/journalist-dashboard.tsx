import { Link } from 'react-router';
import { FileText, PlusCircle, Eye } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';
import { useMyArticles } from '@/hooks/use-articles';

export function JournalistDashboard() {
  const { user } = useAuth();
  const { articles, isLoading } = useMyArticles();

  // Calculate stats
  const totalArticles = articles?.length || 0;
  const publishedCount = articles?.filter(a => a.status === 'published').length || 0;
  const pendingCount = articles?.filter(a => a.status === 'pending').length || 0;
  const totalViews = articles?.reduce((sum, a) => sum + a.viewCount, 0) || 0;

  return (
    <div className="container py-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight mb-2">
            Welcome, {user?.name}!
          </h1>
          <p className="text-muted-foreground">
            Manage your articles and track their performance
          </p>
        </div>
        <Button asChild>
          <Link to="/dashboard/journalist/create">
            <PlusCircle className="mr-2 h-4 w-4" />
            New Article
          </Link>
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-4 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Articles</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalArticles}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Published</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{publishedCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Review</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Views</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalViews}</div>
          </CardContent>
        </Card>
      </div>

      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-2xl font-bold">Recent Articles</h2>
        <Button variant="outline" asChild>
          <Link to="/dashboard/journalist/articles">View All</Link>
        </Button>
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-muted-foreground">
          Loading your articles...
        </div>
      ) : articles && articles.length > 0 ? (
        <div className="grid gap-4">
          {articles.slice(0, 5).map((article) => (
            <Card key={article.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">{article.title}</CardTitle>
                    <CardDescription>
                      {article.category.name} • {new Date(article.createdAt).toLocaleDateString()}
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      article.status === 'published' ? 'bg-green-100 text-green-800' :
                      article.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      article.status === 'rejected' ? 'bg-red-100 text-red-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {article.status}
                    </span>
                    <Button variant="ghost" size="sm" asChild>
                      <Link to={`/articles/${article.id}`}>View</Link>
                    </Button>
                  </div>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 text-muted-foreground">
          <p>You haven't written any articles yet.</p>
          <Button className="mt-4" asChild>
            <Link to="/dashboard/journalist/create">Write your first article</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
