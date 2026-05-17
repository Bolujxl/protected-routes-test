import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';

const ALL_STATUSES = ['open', 'in-progress', 'resolved', 'closed'];

const statusColors = {
  open: '#f59e0b',
  'in-progress': '#3b82f6',
  resolved: '#10b981',
  closed: '#6b7280',
};

export default function AdminDashboard() {
  const { user, logout, getAllIssues, updateIssueStatus } = useAuth();
  const [issues, setIssues] = useState([]);
  const [filter, setFilter] = useState('all');
  const [editingId, setEditingId] = useState(null);
  const [comment, setComment] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('in-progress');

  const refresh = useCallback(() => {
    setIssues(getAllIssues());
  }, [getAllIssues]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const filtered =
    filter === 'all'
      ? issues
      : issues.filter((i) => i.status === filter);

  function openEdit(issue) {
    setEditingId(issue.id);
    setComment(issue.adminComment || '');
    setSelectedStatus(issue.status);
  }

  function cancelEdit() {
    setEditingId(null);
    setComment('');
    setSelectedStatus('in-progress');
  }

  function handleUpdate(issueId) {
    updateIssueStatus(issueId, selectedStatus, comment);
    cancelEdit();
    refresh();
  }

  return (
    <div className="dashboard-layout">
      <div className="dash-header">
        <div className="dash-avatar">{user.name.charAt(0).toUpperCase()}</div>
        <div>
          <h1>Admin Panel</h1>
          <span className="role-badge admin">Admin</span>
        </div>
        <button type="button" className="logout-btn" onClick={logout}>
          Sign Out
        </button>
      </div>

      <div className="dash-card full-width">
        <div className="admin-toolbar">
          <h2>All Issues ({filtered.length})</h2>
          <div className="filter-tabs">
            <button
              className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button
              className={`filter-tab ${filter === 'open' ? 'active' : ''}`}
              onClick={() => setFilter('open')}
            >
              Open
            </button>
            <button
              className={`filter-tab ${filter === 'in-progress' ? 'active' : ''}`}
              onClick={() => setFilter('in-progress')}
            >
              In Progress
            </button>
            <button
              className={`filter-tab ${filter === 'resolved' ? 'active' : ''}`}
              onClick={() => setFilter('resolved')}
            >
              Resolved
            </button>
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="empty-state">No issues found.</p>
        ) : (
          <div className="issues-list">
            {filtered.map((issue) => (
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
                  <span>
                    <strong>{issue.studentName}</strong> ({issue.studentEmail})
                  </span>
                  <span>{new Date(issue.createdAt).toLocaleDateString()}</span>
                </div>

                {editingId === issue.id ? (
                  <div className="admin-edit-form">
                    <div className="form-group">
                      <label htmlFor={`status-${issue.id}`}>Status</label>
                      <select
                        id={`status-${issue.id}`}
                        value={selectedStatus}
                        onChange={(e) => setSelectedStatus(e.target.value)}
                        className="role-select"
                      >
                        {ALL_STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="form-group">
                      <label htmlFor={`comment-${issue.id}`}>Response</label>
                      <textarea
                        id={`comment-${issue.id}`}
                        rows={3}
                        placeholder="Write a response to the student..."
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                      />
                    </div>
                    <div className="edit-actions">
                      <button
                        type="button"
                        className="auth-btn"
                        onClick={() => handleUpdate(issue.id)}
                      >
                        Save
                      </button>
                      <button
                        type="button"
                        className="cancel-btn"
                        onClick={cancelEdit}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="issue-footer">
                    {issue.adminComment && (
                      <div className="admin-comment">
                        <strong>Your response:</strong> {issue.adminComment}
                      </div>
                    )}
                    <button
                      type="button"
                      className="auth-btn small"
                      onClick={() => openEdit(issue)}
                    >
                      {issue.adminComment ? 'Edit Response' : 'Respond'}
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
