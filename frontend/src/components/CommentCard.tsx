import type { Comment } from "../types";
import { formatDate } from "../utils/formatDate";

interface CommentCardProp {
    comment: Comment
}

export function CommentCard({ comment }: CommentCardProp) {
    return <div>
        <div className="text-sm text-gray-700 mt-1">{comment.content}</div>
        <div className="text-xs text-gray-500 flex gap-2">
            <span>u/{comment.author}</span>
            <span>{formatDate(comment.created_at)}</span>
        </div>
        <div className="text-xs text-gray-500 mt-2">{comment.score} points</div>
    </div>
}