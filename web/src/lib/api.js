const BASE = import.meta.env.VITE_API_URL || '';
export async function api(path, body, method) {
  const res = await fetch(BASE + path, { method: method || (body ? 'POST' : 'GET'), credentials: 'include',
    headers: body ? { 'Content-Type': 'application/json' } : undefined, body: body ? JSON.stringify(body) : undefined });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Ошибка запроса');
  return data;
}
export const downloadUrl = token => `${BASE}/download/${token}`;
