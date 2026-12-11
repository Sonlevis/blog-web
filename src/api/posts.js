import { request } from "./client";

export function getPosts(page = 0, size = 10) {
    return request(`/posts?page=${page}&size=${size}`);
}