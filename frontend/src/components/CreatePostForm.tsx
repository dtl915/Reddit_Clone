import { useState } from "react";
import type { Community } from "../types"
import { useAuth } from "../auth/useAuth";
import { useLocation, useNavigate } from "react-router-dom";
import { createPost } from "../api/posts";
import { ApiError } from "../api/client";

interface CreatePostFormProp {
    communities: Community[] | null;
}

export function CreatePostForm({ communities }: CreatePostFormProp) {

    const [error, setError] = useState<string | null>(null);
    const [creating, setCreating] = useState<boolean>(false);
    const { user } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();
    const redirectTo = typeof location.state?.from === "string" ? location.state.from : "/";
    return <form onSubmit={async (event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        setCreating(true);
        setError(null);
        const community_id = Number(formData.get("communities"));
        const title = formData.get("title")?.toString();
        const content = formData.get("content")?.toString();

        if (!community_id) {
            setCreating(false);
            setError("field 'community' is missing");
            return;
        }

        if (!title) {
            setCreating(false);
            setError("field 'title' is missing");
            return;
        }

        try {
            const post = await createPost({
                community_id: community_id,
                title: title,
                content: content ?? null,
            })
            navigate(`/posts/${post.id}`);
        } catch (err) {
            setError(err instanceof ApiError ? err.message : "Unknown Error");
        } finally {
            setCreating(false);
        }


    }}>
        <div>Create a Post</div>
        <CommunityDropDown communities={communities} />
        <div>
            <label htmlFor="title">Title</label>
            <input type="text" id="title" name="title" />
        </div>
        <div>
            <label htmlFor="content">Content (Optional)</label>
            <input type="text" id="content" name="content" />
        </div>
        {error && <div className="text-sm text-red-600">{error}</div>}
        <button type="submit" disabled={creating}>Submit</button>
        <button type="button" disabled={creating} onClick={() => {
            navigate(redirectTo);
        }}>Cancel</button>

    </form>
}

function CommunityDropDown({ communities }: CreatePostFormProp) {
    if (communities === null)
        return <p>No Communities Yet</p>
    return <select id="communities" name="communities" defaultValue="">
        <option value="" disabled>Choose a Community</option>
        {communities.map((community) => {
            return <option value={community.id} key={community.id}>{community.name}</option>
        })}
    </select>
}