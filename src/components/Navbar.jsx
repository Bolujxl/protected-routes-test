import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();

  function handleLogout() {
    logout();
    window.location.hash = '/';
  }

  return (
    <nav className="navbar">
      <div className="nav-brand">IssueTracker</div>
      <div className="nav-links">
        {isAuthenticated ? (
          <>
            <span className={`role-badge ${user.role}`}>
              {user.role}
            </span>
            <span className="nav-user">{user.name}</span>
            <button type="button" className="nav-logout" onClick={handleLogout}>
              Sign Out
            </button>
          </>
        ) : null}
      </div>
    </nav>
  );
}
