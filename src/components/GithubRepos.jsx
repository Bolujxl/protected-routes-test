import { useState, useEffect, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchTrendingRepos } from '../services/github';

const HISTORY_KEY = 'github_search_history';
const MAX_HISTORY = 8;

function getHistory() {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];
  } catch {
    return [];
  }
}

function saveHistory(list) {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(list));
}

export default function GithubRepos() {
  const [query, setQuery] = useState('react');
  const [input, setInput] = useState('react');
  const [history, setHistory] = useState(getHistory);
  const listRef = useRef(null);

  const {
    data,
    isLoading,
    isError,
    error,
    isFetching,
  } = useQuery({
    queryKey: ['trendingRepos', query],
    queryFn: () => fetchTrendingRepos({ query }),
    staleTime: 60_000,
    retry: 2,
  });

  // useEffect 1 — persist search history to localStorage whenever query changes
  useEffect(() => {
    setHistory((prev) => {
      const filtered = prev.filter((h) => h.toLowerCase() !== query.toLowerCase());
      const updated = [query, ...filtered].slice(0, MAX_HISTORY);
      saveHistory(updated);
      return updated;
    });
  }, [query]);

  // useEffect 2 — scroll repo grid back to top when new data loads
  useEffect(() => {
    if (data && listRef.current) {
      listRef.current.scrollTop = 0;
    }
  }, [data]);

  function handleSearch(e) {
    e.preventDefault();
    const term = input.trim() || 'react';
    if (term !== query) {
      setQuery(term);
    }
  }

  function handleHistoryClick(term) {
    setInput(term);
    setQuery(term);
  }

  return (
    <div className="github-section">
      <div className="github-header">
        <h2>GitHub Trending Repos</h2>
        <form onSubmit={handleSearch} className="github-search">
          <input
            type="text"
            placeholder="Search repos..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" className="auth-btn small">
            Search
          </button>
        </form>
      </div>

      {history.length > 1 && (
        <div className="history-bar">
          <span className="history-label">Recent:</span>
          {history.slice(1).map((term) => (
            <button
              key={term}
              type="button"
              className="history-chip"
              onClick={() => handleHistoryClick(term)}
            >
              {term}
            </button>
          ))}
        </div>
      )}

      <div className="repo-scroll" ref={listRef}>
        {isLoading && (
          <div className="github-loading">
            <span className="spinner" />
            Loading repositories...
          </div>
        )}

        {isError && (
          <div className="auth-error">
            {error?.message || 'Failed to fetch repositories.'}
          </div>
        )}

        {!isLoading && !isError && data && (
          <>
            {isFetching && <div className="github-refetching">Refreshing...</div>}
            <div className="repo-grid">
              {data.items.slice(0, 12).map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="repo-card"
                >
                  <div className="repo-card-top">
                    <img
                      src={repo.owner.avatar_url}
                      alt={repo.owner.login}
                      className="repo-avatar"
                    />
                    <div>
                      <h3 className="repo-name">{repo.full_name}</h3>
                      <span className="repo-owner">@{repo.owner.login}</span>
                    </div>
                  </div>
                  <p className="repo-desc">
                    {repo.description || 'No description provided.'}
                  </p>
                  <div className="repo-stats">
                    <span>⭐ {repo.stargazers_count.toLocaleString()}</span>
                    <span>🍴 {repo.forks_count.toLocaleString()}</span>
                    <span>🐛 {repo.open_issues_count.toLocaleString()}</span>
                  </div>
                </a>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
