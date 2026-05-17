import { useAuth } from '../context/AuthContext';
import Login from '../pages/Login';

export default function ProtectedRoute({ children, onSwitchToRegister }) {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Login onSwitch={onSwitchToRegister} />;
  }

  return children;
}
 