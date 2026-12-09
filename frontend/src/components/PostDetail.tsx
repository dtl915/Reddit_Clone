import { usePost } from "../hooks/usePost";
import { NotFound } from "../pages/NotFound";
import { CommentList } from "../components/CommentList";
import { CommentForm } from "./CommentForm";
import { formatDate } from "../utils/formatDate";
import { useAuth } from "../auth/useAuth";
import { Link, useLocation } from "react-router-dom";
export function PostDetail({ postId }: { postId: number }) {
    const { post, comments, loading, error, notFound, addComment } = usePost(postId);
    const { user, status } = useAuth();
    const location = useLocation();
    const getTopCommentBox = () => {
        if (status === "loading")
            return null;
        if (user === null) {
            return <Link className="text-sm hover:underline" to={"/auth/login"} state={{ from: location.pathname }}>Log in to comment</Link>;
        }

        return <CommentForm postId={postId} parentId={null} onCreated={addComment} />;
    };
    if (loading) {
        return <div className="text-center text-gray-500 py-8">Loading...</div>;
    }
    if (notFound) {
        return <NotFound />;
    }
    if (error) {
        return <div className="text-center text-red-600 py-8">{error}</div>;
    }
    if (!post) {
        return null;
    }

    return <div>
        <div>
            <h1 className="text-2xl font-semibold">{post.title}</h1>
            <div className="text-xs text-gray-500 flex gap-2">
                <span>c/{post.community}</span>
                <span>u/{post.author}</span>
                <span>{formatDate(post.created_at)}</span>
            </div>
            {post.content && <div className="text-sm text-gray-700 mt-1 whitespace-pre-line">{post.content}</div>}
            <div className="text-xs text-gray-500 mt-2">{post.score} points</div>
        </div>
        <h2 className="mt-6 mb-2 font-semibold">Comments</h2>
        <div className="mb-4">
            {getTopCommentBox()}
        </div>

        {comments === null || comments.length === 0 ? <div className="text-sm text-gray-500">No Comments Yet.</div> : <CommentList comments={comments} addComment={addComment} />}
    </div>
}