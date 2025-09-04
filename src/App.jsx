import React, { useEffect, useState } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Login from './pages/Login';
import Register from './pages/Register';
import NotesList from './pages/NotesList';
import NoteEditor from './pages/NoteEditor';
import PublicView from './pages/PublicView';
import { setAuthToken } from './api';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setAuthToken(token);
    if (token) localStorage.setItem('token', token);
    else localStorage.removeItem('token');
  }, [token]);

  const logout = () => {
    setToken(null);
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      {/* Header */}
      <header className="bg-indigo-600 text-white shadow-md py-6 px-4 flex items-center justify-between">
        {/* Left placeholder for centering */}
        <div className="w-1/3"></div>

        {/* Centered title */}
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-wide drop-shadow-md text-center w-1/3">
          Notes App
        </h1>

        {/* Right logout button */}
        <div className="w-1/3 flex justify-end">
          {token && (
            <button
              onClick={logout}
              className="bg-white text-indigo-600 px-4 py-2 rounded-lg hover:bg-gray-200 transition"
            >
              Logout
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-6 max-w-4xl mx-auto w-full">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/login"
              element={
                <PageWrapper>
                  <Login onLogin={(t) => setToken(t)} />
                </PageWrapper>
              }
            />
            <Route
              path="/register"
              element={
                <PageWrapper>
                  <Register />
                </PageWrapper>
              }
            />
            <Route
              path="/"
              element={
                <PageWrapper>
                  <NotesList />
                </PageWrapper>
              }
            />
            <Route
              path="/notes/:id"
              element={
                <PageWrapper>
                  <NoteEditor />
                </PageWrapper>
              }
            />
            <Route
              path="/s/:slug"
              element={
                <PageWrapper>
                  <PublicView />
                </PageWrapper>
              }
            />
          </Routes>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="text-center py-4 bg-white/80 shadow-inner mt-auto text-gray-500 rounded-t-3xl">
        &copy; {new Date().getFullYear()} Notes App. All rights reserved.
      </footer>
    </div>
  );
}

// PageWrapper handles smooth fade-in/out and optional card styling
export function PageWrapper({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}


export default App;
