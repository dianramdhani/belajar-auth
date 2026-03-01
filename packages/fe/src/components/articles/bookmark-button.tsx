import { useState } from 'react';
import { Bookmark } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useBookmarkArticle } from '@/hooks/use-articles';
import { cn } from '@/utils/cn';

interface BookmarkButtonProps {
  articleId: string;
  isBookmarked: boolean;
  onSuccess?: () => void;
}

export function BookmarkButton({ articleId, isBookmarked: initialBookmarked, onSuccess }: BookmarkButtonProps) {
  const [isBookmarked, setIsBookmarked] = useState(initialBookmarked);
  const [isLoading, setIsLoading] = useState(false);
  const toggleBookmark = useBookmarkArticle();

  const handleClick = async () => {
    setIsLoading(true);
    try {
      await toggleBookmark(articleId, isBookmarked);
      setIsBookmarked(!isBookmarked);
      onSuccess?.();
    } catch (error) {
      console.error('Failed to toggle bookmark:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={handleClick}
      disabled={isLoading}
      className={cn(isBookmarked && 'text-primary')}
    >
      <Bookmark className={cn('h-4 w-4', isBookmarked && 'fill-current')} />
      <span className="sr-only">{isBookmarked ? 'Remove bookmark' : 'Add bookmark'}</span>
    </Button>
  );
}
