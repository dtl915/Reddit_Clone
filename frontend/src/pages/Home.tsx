import { useEffect, useState } from "react";
import { getFeed } from "../api/posts";
import type { Post } from "../types";
import "./Home.css";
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
        return <div className="home-status">Loading...</div>
    if (error)
        return <div className="home-status home-error">{error}</div>
    if (posts.length === 0)
        return <div className="home-status">No posts yet.</div>

    return <div className="home-page">
        <title>Home Page</title>
        {posts.map((post) =>
            <PostCard post={post} />
        )}
    </div>

}