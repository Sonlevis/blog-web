
const API_URL = import.meta.env.VITE_API_URL;

export async function request(path, options = {}) {
  const { headers, ...rest } = options;
  const response = await fetch(`${API_URL}${path}`, {
    ...rest,
    headers: { "Content-Type": "application/json", ...headers },
  });

  if (!response.ok) {
    const body = await response.json().catch(() => null);
    const details = body?.error ? Object.values(body.errors).join(". ") : null;
    throw new Error(details ?? body?.message ?? `Lỗi ${response.status}`);
  }
  if (response.status === 204) {
    return null;
  }
  return response.json();
}