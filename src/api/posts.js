import { request } from "./client";

export function getPosts(page = 0, size = 5, keyword = "") {
    const params = new URLSearchParams({ page, size });
    if (keyword) params.set("keyword", keyword);
    return request(`/posts?${params}`);
}

export function getPost(id) {
    return request(`/posts/${id}`);
}

export function getComments(postId) {
    return request(`/posts/${postId}/comments`);
}

export function createComment(postId, comment) {
    return request(`/posts/${postId}/comments`, {
        method: "POST",
        body: JSON.stringify(comment),
    });
}

export function createPost(post) {
    return request("/posts", { method: "POST", body: JSON.stringify(post) });
}

export function updatePost(id, post) {
    return request(`/posts/${id}`, { method: "PUT", body: JSON.stringify(post) });
}

export function deletePost(id) {
    return request(`/posts/${id}`, {method: "DELETE" });
}

export function deleteComment(commentId) {
    return request(`/comments/${commentId}`, { method: "DELETE" });
}