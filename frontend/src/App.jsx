import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LandingAuth from './pages/LandingAuth';
import MyTeam from './pages/MyTeam';

const STORAGE_KEY = 'pfl_manager_session';

export default function App() {
  const [authenticatedUser, setAuthenticatedUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (authenticatedUser) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(authenticatedUser));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [authenticatedUser]);

  const handleSignOut = () => {
    setAuthenticatedUser(null);
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <LandingAuth
              initialAuthOpen={false}
              authenticatedUser={authenticatedUser}
              onAuthenticated={setAuthenticatedUser}
              onSignOut={handleSignOut}
            />
          }
        />
        <Route
          path="/login"
          element={
            <LandingAuth
              initialAuthOpen={true}
              authenticatedUser={authenticatedUser}
              onAuthenticated={setAuthenticatedUser}
              onSignOut={handleSignOut}
            />
          }
        />
        <Route
          path="/my-team"
          element={
            <MyTeam
              authenticatedUser={authenticatedUser}
              onSignOut={handleSignOut}
            />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}