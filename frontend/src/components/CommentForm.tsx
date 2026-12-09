import { useState } from "react";
import { createComment } from "../api/comments";
import { ApiError } from "../api/client";
import type { Comment } from "../types";

interface CommentFormProps {
    postId: number;
    parentId: number | null;
    onCreated: (comment: Comment) => void;
    onCancel?: () => void;
}

export function CommentForm({ postId, parentId, onCreated, onCancel }: CommentFormProps) {
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);


    return <div>
        <form onSubmit={async (event) => {
            event.preventDefault();
            setLoading(true);
            setError(null);
            const formData = new FormData(event.currentTarget);
            const form = event.currentTarget;
            const content = formData.get("content")?.toString();
            if (!content?.trim()) {
                setError("Comment cannot be empty");
                setLoading(false);
                return;
            }
            try {
                const comment = await createComment({
                    post_id: postId,
                    parent_id: parentId,
                    content: content,
                });
                onCreated(comment);
                form.reset();
            } catch (err) {
                if (err instanceof ApiError) {
                    setError(err.message);
                } else {
                    setError("Something went wrong. Please try again.");
                    console.error(err);
                }
            } finally {
                setLoading(false);

            }

        }}>
            <textarea className="w-full border rounded p-2 text-sm" aria-label="Comment" name="content" rows={4} placeholder="What are your thoughts?" />
            {error && <div className="text-sm text-red-600">{error}</div>}
            <div className="flex justify-end gap-2 mt-2">
                <button className="text-sm px-3 py-1 rounded border hover:bg-gray-100 disabled:opacity-50" type="submit" disabled={loading}>Submit</button>
                {onCancel && <button className="text-sm px-3 py-1 rounded hover:bg-gray-100 disabled:opacity-50" type="button" disabled={loading} onClick={onCancel}>Cancel</button>}
            </div>
        </form>
    </div>

}