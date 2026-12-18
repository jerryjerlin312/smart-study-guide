const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const request = async (path, options = {}) => {
  const token = localStorage.getItem('token');
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  if (token) headers.Authorization = `Bearer ${token}`;

  let response;
  try {
    response = await fetch(`${API_URL}${path}`, { ...options, headers });
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(`Cannot reach the API at ${API_URL}. Start the backend and check its MongoDB configuration.`);
    }
    throw error;
  }
  let data = {};
  try { data = await response.json(); } catch { data = {}; }

  if (response.status === 401) {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
  if (!response.ok) throw new Error(data.message || 'Something went wrong');
  return data;
};

export const authApi = {
  register: (payload) => request('/auth/register', { method: 'POST', body: JSON.stringify(payload) }),
  login: (payload) => request('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
  me: () => request('/auth/me'),
};

export const sessionApi = {
  getAll: () => request('/sessions'),
  getOne: (id) => request(`/sessions/${id}`),
  create: (payload) => request('/sessions', { method: 'POST', body: JSON.stringify(payload) }),
  update: (id, payload) => request(`/sessions/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  remove: (id) => request(`/sessions/${id}`, { method: 'DELETE' }),
  updateStatus: (id, status) => request(`/sessions/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  }),
};
