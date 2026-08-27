// const BASE_URL =
//   process.env.EXPO_PUBLIC_API_URL || 'http://172.20.10.2:3000/api/v1';

const BASE_URL = 'https://jajangsofian-betest-production.up.railway.app/api/v1';

export async function request(
  path,
  { method = 'GET', body, token } = {}
) {
const url = BASE_URL + path;

  console.log('REQUEST URL:', url, method);
  const res = await fetch(url, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token
        ? {
            Authorization: `Bearer ${token}`,
          }
        : {}),
    },
    ...(body
      ? {
          body: JSON.stringify(body),
        }
      : {}),
  });

  const data = res.status === 204 ? null : await res.json();

  if (!res.ok) {
    throw new Error(data?.message || 'Request failed');
  }

  return data;
}

export const api = {
  login: (accountId, password) =>
    request('/auth/login', {
      method: 'POST',
      body: {
        accountId,
        password,
      },
    }),

  users: (params, token) =>
    request('/users?' + new URLSearchParams(params), {
      token,
    }),

  user: (id, token) =>
    request(`/users/${id}`, {
      token,
    }),

  createUser: (data, token) =>
    request('/users', {
      method: 'POST',
      body: data,
      token,
    }),

  updateUser: (id, data, token) =>
    request(`/users/${id}`, {
      method: 'PUT',
      body: data,
      token,
    }),

  deleteUser: (id, token) =>
    request(`/users/${id}`, {
      method: 'DELETE',
      token,
    }),
};