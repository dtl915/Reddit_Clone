import { useState } from "react";
import type { Community } from "../types"
import { useLocation, useNavigate } from "react-router-dom";
import { createPost } from "../api/posts";
import { ApiError } from "../api/client";

interface CreatePostFormProp {
    communities: Community[] | null;
}

export function CreatePostForm({ communities }: CreatePostFormProp) {

    const [error, setError] = useState<string | null>(null);
    const [posting, setPosting] = useState<boolean>(false);
    const location = useLocation();
    const navigate = useNavigate();
    const redirectTo = typeof location.state?.from === "string" ? location.state.from : "/";
    return <form className="border rounded p-4 flex flex-col gap-4" onSubmit={async (event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        setPosting(true);
        setError(null);
        const community_id = Number(formData.get("communities"));
        const title = formData.get("title")?.toString();
        const content = formData.get("content")?.toString();

        if (!community_id) {
            setPosting(false);
            setError("field 'community' is missing");
            return;
        }

        if (!title?.trim()) {
            setPosting(false);
            setError("field 'title' is missing");
            return;
        }

        try {
            const post = await createPost({
                community_id: community_id,
                title: title.trim(),
                content: content ?? "",
            })
            navigate(`/posts/${post.id}`);
        } catch (err) {
            setError(err instanceof ApiError ? err.message : "Unknown Error");
        } finally {
            setPosting(false);
        }


    }}>
        <h1 className="text-xl font-semibold">Create a Post</h1>
        <div className="flex flex-col gap-1">
            <label htmlFor="communities" className="text-sm font-medium">Community</label>
            <CommunityDropDown communities={communities} />
        </div>
        <div className="flex flex-col gap-1">
            <label htmlFor="title" className="text-sm font-medium">Title</label>
            <input className="w-full border rounded p-2 text-sm" type="text" id="title" name="title" />
        </div>
        <div className="flex flex-col gap-1">
            <label htmlFor="content" className="text-sm font-medium">Content (Optional)</label>
            <textarea className="w-full border rounded p-2 text-sm" aria-label="Comment" name="content" rows={6} />
        </div>
        {error && <div className="text-sm text-red-600">{error}</div>}
        <div className="flex justify-end gap-2">
            <button type="button" onClick={() => navigate(redirectTo)} className="px-4 py-2 text-sm rounded border hover:bg-gray-100">
                Cancel
            </button>
            <button type="submit" disabled={posting}
                className="px-4 py-2 text-sm rounded bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50">
                {posting ? "Posting…" : "Post"}
            </button>
        </div>

    </form >
}

function CommunityDropDown({ communities }: CreatePostFormProp) {
    if (communities === null || communities.length === 0)
        return <p>No Communities Yet</p>
    return <select id="communities" name="communities" defaultValue="" className="w-full border rounded p-2 text-sm bg-white">
        <option value="" disabled>Choose a Community</option>
        {communities.map((community) => {
            return <option value={community.id} key={community.id}>{community.name}</option>
        })}
    </select>

}