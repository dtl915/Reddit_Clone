import type { CreateCommentRequest, Comment } from "../types";
import { apiFetch } from "./client";

export async function createComment(comment: CreateCommentRequest): Promise<Comment> {
    return await apiFetch<Comment>("/comments/", {
        method: "POST",
        body: JSON.stringify(comment),
        hasAuth: true,
    });
}