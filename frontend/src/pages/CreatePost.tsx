import { useEffect, useState } from "react";
import { useAuth } from "../auth/useAuth";
import type { Community } from "../types";
import { getCommunities } from "../api/communities";
import { ApiError } from "../api/client";
import { CreatePostForm } from "../components/CreatePostForm";

export function CreatePost() {
    const [communities, setCommunities] = useState<Community[] | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(false);

    useEffect(() => {
        const load = async () => {
            setLoading(true);
            try {
                const result = await getCommunities();
                setCommunities(result);
                console.log(result)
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

    if (error) {
        return <div>{error}</div>;
    }

    if (loading) {
        return <div> Loading... </div>
    }

    return <div>
        <title>Create a Post</title>
        <CreatePostForm communities={communities} />
    </div>;
}