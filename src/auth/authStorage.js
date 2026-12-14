
const KEY = "auth";

export function getAuth() {
    const saved = localStorage.getItem(KEY);
    return saved ? JSON.parse(saved) : null;
}

export function saveAuth(auth) {
    localStorage.setItem(KEY, JSON.stringify(auth));
}

export function clearAuth() {
    localStorage.removeItem(KEY);
}