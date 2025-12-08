// api.js - wrapper básico (usar axios cuando lo instales)
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

export async function post(path, data) {
  const res = await fetch(`${API_BASE}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
}

export default { post };
