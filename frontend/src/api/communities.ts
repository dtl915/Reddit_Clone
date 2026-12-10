import type { Community } from "../types";
import { apiFetch } from "./client";

export async function getCommunities(): Promise<Community[]> {
    return apiFetch<Community[]>("/communities/");
}