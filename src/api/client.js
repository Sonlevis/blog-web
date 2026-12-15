import { getAuth } from "../auth/authStorage";

const API_URL = import.meta.env.VITE_API_URL;

export async function request(path, options = {}) {
  const { headers, ...rest } = options;
  const auth = getAuth();
  const response = await fetch(`${API_URL}${path}`, {
    ...rest,
    headers: { "Content-Type": "application/json",
    ...(auth && { Authorization: `Bearer ${auth.token}` }),
    ...headers },
  });

  if (response.status === 401 && auth && !path.startsWith("/auth/")) {
    throw new Error("Phiên đăng nhập đã hết hạn. Hãy sao chép nội dung đang viết, đăng xuất rồi đăng nhập lại.");
  }

  if (!response.ok) {
    const body = await response.json().catch(() => null);
    const details = body?.errors ? Object.values(body.errors).join(". ") : null;
    throw new Error(details ?? body?.message ?? `Lỗi ${response.status}`);
  }
  if (response.status === 204) {
    return null;
  }
  return response.json();
}