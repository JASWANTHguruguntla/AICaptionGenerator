import { formatDistanceToNow } from 'date-fns';
import { Card } from '@/components/ui/card';

interface HistoryCardProps {
  id: string;
  imageUrl: string;
  captionText: string;
  createdAt: Date;
  onClick: () => void;
  isSelected?: boolean;
}

export default function HistoryCard({
  imageUrl,
  captionText,
  createdAt,
  onClick,
  isSelected = false,
}: HistoryCardProps) {
  const truncatedCaption = captionText.length > 80 
    ? captionText.substring(0, 80) + '...' 
    : captionText;

  return (
    <Card
      className={`p-4 cursor-pointer hover-elevate active-elevate-2 ${
        isSelected ? 'ring-2 ring-primary' : ''
      }`}
      onClick={onClick}
      data-testid="card-history"
    >
      <div className="flex gap-3">
        <img
          src={imageUrl}
          alt="Thumbnail"
          className="w-16 h-16 rounded-md object-cover flex-shrink-0"
          data-testid="img-thumbnail"
        />
        <div className="flex-1 min-w-0 space-y-1">
          <p className="text-sm font-mono line-clamp-2" data-testid="text-caption-preview">
            {truncatedCaption}
          </p>
          <p className="text-xs text-muted-foreground" data-testid="text-timestamp">
            {formatDistanceToNow(createdAt, { addSuffix: true })}
          </p>
        </div>
      </div>
    </Card>
  );
}
