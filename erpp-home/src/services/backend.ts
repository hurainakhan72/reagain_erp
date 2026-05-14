const BASE = (import.meta as any).env?.VITE_API_BASE_URL || 'http://localhost:3001/api';

async function request(path: string, opts: RequestInit = {}) {
  const token = localStorage.getItem('ems_token') || undefined;
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(opts.headers as Record<string, string> || {}),
  };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(BASE + path, { ...opts, headers, credentials: 'include' });
  const json = await res.json().catch(() => null);
  if (!res.ok) {
    const msg = (json && (json.error?.message || json.message)) || `Request failed: ${res.status}`;
    throw new Error(msg);
  }
  return json && json.data !== undefined ? json.data : json;
}

export async function get(path: string) { return request(path, { method: 'GET' }); }
export async function post(path: string, body?: any) { return request(path, { method: 'POST', body: body ? JSON.stringify(body) : undefined }); }
export async function put(path: string, body?: any) { return request(path, { method: 'PUT', body: body ? JSON.stringify(body) : undefined }); }
export async function del(path: string) { return request(path, { method: 'DELETE' }); }

export default { get, post, put, del };
