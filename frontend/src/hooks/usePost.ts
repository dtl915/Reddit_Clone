import { getComments, getPost } from "../api/posts";
import { useEffect, useState } from "react";
import type { Post, Comment } from "../types";
import { ApiError } from "../api/client";
import { createComment } from "../api/comments";

export function usePost(postId: number) {

    const [post, setPost] = useState<Post | null>(null);
    const [comments, setComments] = useState<Comment[] | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [notFound, setNotFound] = useState<boolean>(false);
    useEffect(() => {

        let ignore = false;

        async function load() {
            try {
                const [fetchedPost, fetchedComments] = await Promise.all([getPost(postId), getComments(postId)]);
                if (!ignore) {
                    setPost(fetchedPost);
                    setComments(fetchedComments);
                }

            } catch (err) {
                if (ignore) return;

                if (err instanceof ApiError) {
                    setError(err.message);
                    if (err.statusCode === 404) {
                        setNotFound(true);
                    }
                } else {
                    setError("Something went wrong. Please try again.");
                    console.error(err);
                }
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        }
        load();
        return () => { ignore = true; }
    }, [postId]);

    function addComment(comment: Comment) {
        setComments(prev => prev === null ? [comment] : [...prev, comment]);
    }

    return { post, comments, loading, error, notFound, addComment };


}