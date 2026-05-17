import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AuthContext = createContext(null);

const USERS_KEY = 'app_users';
const CURRENT_USER_KEY = 'app_current_user';
const ISSUES_KEY = 'app_issues';

function getIssues() {
  try {
    return JSON.parse(localStorage.getItem(ISSUES_KEY)) || [];
  } catch {
    return [];
  }
}

function saveIssues(issues) {
  localStorage.setItem(ISSUES_KEY, JSON.stringify(issues));
}

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem(CURRENT_USER_KEY)) || null;
  } catch {
    return null;
  }
}

function saveCurrentUser(user) {
  if (user) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(CURRENT_USER_KEY);
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getCurrentUser());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    saveCurrentUser(user);
  }, [user]);

  const login = useCallback((email, password) => {
    setLoading(true);
    setError('');

    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = getUsers();
        const found = users.find(
          (u) => u.email.toLowerCase() === email.toLowerCase()
        );

        if (!found) {
          const err = 'No account found with this email.';
          setError(err);
          setLoading(false);
          reject(err);
          return;
        } 

        if (found.password !== password) {
          const err = 'Incorrect password.';
          setError(err);
          setLoading(false);
          reject(err);
          return;
        }

        const { password: _, ...safeUser } = found;
        setUser(safeUser);
        setLoading(false);
        resolve(safeUser);
      }, 600);
    });
  }, []);

  const register = useCallback((name, email, password, role) => {
    setLoading(true);
    setError('');

    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = getUsers();
        const exists = users.some(
          (u) => u.email.toLowerCase() === email.toLowerCase()
        );

        if (exists) {
          const err = 'An account with this email already exists.';
          setError(err);
          setLoading(false);
          reject(err);
          return;
        }

        const newUser = {
          id: Date.now().toString(),
          name,
          email,
          password,
          role,
        };

        saveUsers([...users, newUser]);

        const { password: _, ...safeUser } = newUser;
        setUser(safeUser);
        setLoading(false);
        resolve(safeUser);
      }, 600);
    });
  }, []);

  const addIssue = useCallback((title, description) => {
    const issues = getIssues();
    const issue = {
      id: Date.now().toString(),
      studentId: user.id,
      studentName: user.name,
      studentEmail: user.email,
      title,
      description,
      status: 'open',
      adminComment: '',
      createdAt: new Date().toISOString(),
    };
    saveIssues([...issues, issue]);
    return issue;
  }, [user]);

  const updateIssueStatus = useCallback((issueId, status, adminComment) => {
    const issues = getIssues();
    const updated = issues.map((i) =>
      i.id === issueId ? { ...i, status, adminComment } : i
    );
    saveIssues(updated);
    return updated;
  }, []);

  const getStudentIssues = useCallback(() => {
    if (!user) return [];
    return getIssues().filter((i) => i.studentId === user.id);
  }, [user]);

  const getAllIssues = useCallback(() => {
    return getIssues();
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setError('');
  }, []);

  const clearError = useCallback(() => {
    setError('');
  }, []);

  const value = {
    user,
    loading,
    error,
    isAuthenticated: !!user,
    login,
    register,
    logout,
    clearError,
    addIssue,
    updateIssueStatus,
    getStudentIssues,
    getAllIssues,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
