const BASE = 'https://api.github.com';

export async function fetchTrendingRepos({ query = 'react', page = 1, perPage = 10 } = {}) {
  const url = `${BASE}/search/repositories?q=${encodeURIComponent(query)}&sort=stars&order=desc&page=${page}&per_page=${perPage}`;
  const res = await fetch(url);
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.message || `GitHub API error: ${res.status}`);
  }
  return res.json();
}

export async function fetchUserRepos(username) {
  const url = `${BASE}/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=20`;
  const res = await fetch(url);
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.message || `GitHub API error: ${res.status}`);
  }
  return res.json();
}
