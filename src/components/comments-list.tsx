import type { Comment } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface CommentsListProps {
  comments: Comment[];
}

export function CommentsList({ comments }: CommentsListProps) {
  if (comments.length === 0) {
    return <p className="text-muted-foreground text-center py-4">Be the first to comment.</p>;
  }

  return (
    <div className="space-y-6">
      {comments.map((comment) => (
        <div key={comment.id} className="flex space-x-4">
          <Avatar>
            <AvatarImage src={comment.authorAvatar} alt={comment.author} />
            <AvatarFallback>{comment.author.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <p className="font-semibold">{comment.author}</p>
              <p className="text-xs text-muted-foreground">{comment.date}</p>
            </div>
            <p className="text-muted-foreground mt-1">{comment.content}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
