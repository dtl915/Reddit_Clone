import { usePost } from "../hooks/usePost";
import { NotFound } from "../pages/NotFound";
import { PostCard } from "./PostCard";
import { CommentList } from "../components/CommentList";
export function PostDetail({ postId }: { postId: number }) {
    const { post, comments, loading, error, notFound } = usePost(postId);

    if (loading) {
        return <div>Loading...</div>;
    }
    if (notFound) {
        return <NotFound />;
    }
    if (error) {
        return <div>Something Went Wrong...</div>;
    }
    if (!post || !comments) {
        return null;
    }

    return <div>
        <PostCard post={post} />
        <CommentList comments={comments} />
    </div>
}