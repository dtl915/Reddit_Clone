import { useEffect, useState } from "react";
import type { Community } from "../types";
import { getCommunities } from "../api/communities";
import { ApiError } from "../api/client";
import { CreatePostForm } from "../components/CreatePostForm";

export function CreatePost() {
    const [communities, setCommunities] = useState<Community[] | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const load = async () => {
            try {
                const result = await getCommunities();
                setCommunities(result);
                (result)
            } catch (err) {
                if (err instanceof ApiError) {
                    setError(err.message);
                } else {
                    setError("Unknown Error");
                    console.error(err);
                }
            } finally {
                setLoading(false);
            }
        }
        load();
    }, [])

    if (loading) return <div className="text-center text-gray-500 py-8">Loading…</div>;
    if (error) return <div className="text-center text-red-600 py-8">{error}</div>;
    return <div>
        <title>Create a Post</title>
        <CreatePostForm communities={communities} />
    </div>;
}