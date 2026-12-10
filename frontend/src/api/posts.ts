import type { Post, Comment, CreatePostRequest } from "../types";
import { apiFetch } from "./client";

export async function getFeed(): Promise<Post[]> {
    return apiFetch<Post[]>("/posts/");
}

export async function getPost(id: number): Promise<Post> {
    return apiFetch<Post>(`/posts/${id}`);
}

export async function getComments(id: number): Promise<Comment[]> {
    return apiFetch<Comment[]>(`/posts/${id}/comments`);
}

export async function createPost(data: CreatePostRequest): Promise<Post> {
    return apiFetch<Post>("/posts/", {
        method: "POST",
        body: JSON.stringify(data),
        hasAuth: true,
    })
}