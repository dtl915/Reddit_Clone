import type { Post } from "../types";
import { formatContent } from "../utils/formatContent";
import { formatDate } from "../utils/formatDate";
import { Link } from "react-router-dom";

interface PostCardProps {
    post: Post;
}

export function PostCard({ post }: PostCardProps) {
    return <div className="border rounded p-4 hover:bg-gray-50">
        <Link to={`/posts/${post.id}`} className="text-lg font-semibold hover:underline">{post.title}</Link>
        <div className="text-xs text-gray-500 flex gap-2">
            <span>c/{post.community}</span>
            <span>u/{post.author}</span>
            <span>{formatDate(post.created_at)}</span>
        </div>
        {post.content && <div className="text-sm text-gray-700 mt-1">{formatContent(post.content)}</div>}
        <div className="text-xs text-gray-500 mt-2">{post.score} points</div>
    </div>
}