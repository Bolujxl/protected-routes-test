import { useState, useEffect } from 'react';
import { useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Register from './pages/Register';
import StudentDashboard from './pages/StudentDashboard';
import AdminDashboard from './pages/AdminDashboard';
import NotFound from './pages/NotFound';
import './App.css';

function getRoute() {
  const hash = window.location.hash.replace('#', '') || '/';
  return hash;
}

function App() {
  const { isAuthenticated, user } = useAuth();
  const [route, setRoute] = useState(getRoute);

  useEffect(() => {
    function onHashChange() {
      setRoute(getRoute());
    }
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (path) => {
    window.location.hash = path;
  };

  if (!isAuthenticated) {
    if (route === '/register') {
      return (
        <>
          <Navbar />
          <Register onSwitch={() => navigate('/')} />
        </>
      );
    }

    return (
      <>
        <Navbar />
        <ProtectedRoute onSwitchToRegister={() => navigate('/register')}>
          {null}
        </ProtectedRoute>
      </>
    );
  }

  // AUTHENTICATED — route with role protection
  const isAdmin = user.role === 'admin';

  if (route === '/student') {
    if (isAdmin) {
      return (
        <>
          <Navbar />
          <NotFound message="Access Denied — Admins don't have a student dashboard." />
        </>
      );
    }
    return (
      <>
        <Navbar />
        <StudentDashboard />
      </>
    );
  }

  if (route === '/admin') {
    if (!isAdmin) {
      return (
        <>
          <Navbar />
          <NotFound message="Access Denied — Students cannot access the admin panel." />
        </>
      );
    }
    return (
      <>
        <Navbar />
        <AdminDashboard />
      </>
    );
  }

  if (route === '/' || route === '') {
    // redirect to correct dashboard
    if (isAdmin) {
      navigate('/admin');
      return null;
    }
    navigate('/student');
    return null;
  }

  // catch-all: invalid route
  return (
    <>
      <Navbar />
      <NotFound message="Page Not Found" />
    </>
  );
}

export default App;
