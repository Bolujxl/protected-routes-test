import { useAuth } from '../context/AuthContext';

export default function NotFound({ message }) {
  const { user } = useAuth();

  return (
    <div className="not-found">
      <div className="not-found-card">
        <div className="not-found-code">404</div>
        <h1>{message || 'Page Not Found'}</h1>
        <p>
          {user
            ? `Sorry ${user.name}, the page you tried to access doesn't exist or you don't have permission.`
            : 'The page you are looking for doesn\'t exist.'}
        </p>
        <button
          type="button"
          className="auth-btn"
          onClick={() => {
            window.location.hash = user
              ? user.role === 'admin'
                ? '#/admin'
                : '#/student'
              : '#/';
          }}
        >
          Go Back
        </button>
      </div>
    </div>
  );
}
