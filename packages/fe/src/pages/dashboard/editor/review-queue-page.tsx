import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowLeft, Check, X, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { usePendingArticles } from '@/hooks/use-articles';
import api from '@/lib/axios';

export function ReviewQueuePage() {
  const { articles, isLoading, mutate } = usePendingArticles();
  const [selectedArticle, setSelectedArticle] = useState<string | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleApprove = async (id: string) => {
    if (!confirm('Approve this article?')) return;
    
    setIsProcessing(true);
    try {
      await api.patch(`/articles/${id}`, { status: 'published' });
      mutate();
      setSelectedArticle(null);
    } catch (error) {
      console.error('Failed to approve article:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReject = async (id: string) => {
    if (!rejectionReason.trim()) {
      alert('Please provide a rejection reason');
      return;
    }
    
    setIsProcessing(true);
    try {
      await api.patch(`/articles/${id}`, { 
        status: 'rejected',
        rejectionReason 
      });
      mutate();
      setSelectedArticle(null);
      setRejectionReason('');
    } catch (error) {
      console.error('Failed to reject article:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const selectedArticleData = articles?.find(a => a.id === selectedArticle);

  return (
    <div className="container py-8">
      <div className="mb-8">
        <Button variant="ghost" asChild className="mb-4">
          <Link to="/dashboard/editor">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Link>
        </Button>
        <h1 className="text-4xl font-bold tracking-tight mb-2">Review Queue</h1>
        <p className="text-muted-foreground">
          Review and approve articles from journalists
        </p>
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-muted-foreground">
          Loading pending articles...
        </div>
      ) : articles && articles.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <Card key={article.id} className={selectedArticle === article.id ? 'ring-2 ring-primary' : ''}>
              <CardHeader>
                <CardTitle className="text-lg line-clamp-2">{article.title}</CardTitle>
                <CardDescription>
                  By {article.author.name} • {article.category.name}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                  {article.excerpt}
                </p>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" asChild className="flex-1">
                    <Link to={`/articles/${article.id}`} target="_blank">
                      <Eye className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button 
                    size="sm" 
                    onClick={() => setSelectedArticle(article.id)}
                    className="flex-1"
                  >
                    Review
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="text-center py-12">
            <p className="text-muted-foreground">
              No pending articles to review
            </p>
          </CardContent>
        </Card>
      )}

      {/* Review Modal */}
      {selectedArticleData && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <CardHeader>
              <CardTitle>Review: {selectedArticleData.title}</CardTitle>
              <CardDescription>
                By {selectedArticleData.author.name} • {selectedArticleData.category.name}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">Content</h4>
                <div className="text-sm text-muted-foreground whitespace-pre-wrap">
                  {selectedArticleData.content}
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Rejection Reason (if rejecting)</label>
                <textarea
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  className="flex min-h-[100px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm"
                  placeholder="Provide feedback for the author..."
                />
              </div>
              <div className="flex gap-4 pt-4">
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setSelectedArticle(null);
                    setRejectionReason('');
                  }}
                  disabled={isProcessing}
                >
                  Cancel
                </Button>
                <Button 
                  variant="destructive" 
                  onClick={() => handleReject(selectedArticleData.id)}
                  disabled={isProcessing}
                >
                  <X className="mr-2 h-4 w-4" />
                  Reject
                </Button>
                <Button 
                  onClick={() => handleApprove(selectedArticleData.id)}
                  disabled={isProcessing}
                >
                  <Check className="mr-2 h-4 w-4" />
                  Approve
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
