import { useEffect, useState } from "react";
import { getFeed } from "../api/posts";
import type { Post } from "../types";
import { PostCard } from "../components/PostCard";

export function Home() {
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function loadFeeds() {
            try {
                const data = await getFeed();
                setPosts(data);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Unknown Error");
            } finally {
                setLoading(false)
            }
        }
        loadFeeds();
    }, []);

    if (loading)
        return <div className="text-center text-gray-500 py-8">Loading...</div>
    if (error)
        return <div className="text-center text-red-600 py-8">{error}</div>
    if (posts.length === 0)
        return <div className="text-center text-gray-500 py-8">No posts yet.</div>

    return <div>
        <title>Home Page</title>
        {posts.map((post) =>
            <div className="flex flex-col gap-3" key={post.id} >
                <PostCard post={post} />
            </div>
        )}
    </div>

}