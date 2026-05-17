import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import GithubRepos from '../components/GithubRepos';

export default function StudentDashboard() {
  const { user, logout, addIssue, getStudentIssues } = useAuth();
  const [issues, setIssues] = useState([]);
  const [form, setForm] = useState({ title: '', description: '' });
  const [submitted, setSubmitted] = useState(false);

  const refreshIssues = useCallback(() => {
    setIssues(getStudentIssues());
  }, [getStudentIssues]);

  useEffect(() => {
    refreshIssues();
  }, [refreshIssues]);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    addIssue(form.title, form.description);
    setForm({ title: '', description: '' });
    setSubmitted(true);
    refreshIssues();
    setTimeout(() => setSubmitted(false), 2000);
  }

  const statusColors = {
    open: '#f59e0b',
    'in-progress': '#3b82f6',
    resolved: '#10b981',
    closed: '#6b7280',
  };

  return (
    <div className="dashboard-layout">
      <div className="dash-header">
        <div className="dash-avatar">{user.name.charAt(0).toUpperCase()}</div>
        <div>
          <h1>Welcome, {user.name}!</h1>
          <span className="role-badge student">Student</span>
        </div>
        <button type="button" className="logout-btn" onClick={logout}>
          Sign Out
        </button>
      </div>

      <div className="dash-grid">
        <div className="dash-card issue-form-card">
          <h2>Submit an Issue</h2>
          <form onSubmit={handleSubmit} className="issue-form">
            <div className="form-group">
              <label htmlFor="title">Issue Title</label>
              <input
                id="title"
                name="title"
                type="text"
                placeholder="e.g. Login not working"
                value={form.title}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                rows={4}
                placeholder="Describe your issue in detail..."
                value={form.description}
                onChange={handleChange}
                required
              />
            </div>
            <button type="submit" className="auth-btn">
              {submitted ? 'Issue Submitted!' : 'Submit Issue'}
            </button>
          </form>
        </div>

        <div className="dash-card issues-list-card">
          <h2>My Issues ({issues.length})</h2>
          {issues.length === 0 ? (
            <p className="empty-state">No issues submitted yet.</p>
          ) : (
            <div className="issues-list">
              {issues.map((issue) => (
                <div key={issue.id} className="issue-card">
                  <div className="issue-header">
                    <h3>{issue.title}</h3>
                    <span
                      className="status-badge"
                      style={{ background: statusColors[issue.status] }}
                    >
                      {issue.status}
                    </span>
                  </div>
                  <p className="issue-desc">{issue.description}</p>
                  <div className="issue-meta">
                    <span>{new Date(issue.createdAt).toLocaleDateString()}</span>
                  </div>
                  {issue.adminComment && (
                    <div className="admin-comment">
                      <strong>Admin response:</strong> {issue.adminComment}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <GithubRepos />
    </div>
  );
}
