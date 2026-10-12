import React, { useEffect } from 'react';
import Layout from './components/layout/Layout';
import { Routes, Route, Navigate } from 'react-router-dom';

const App = () => {
  useEffect(() => {
    // Disable automatic browser scroll restoration on refresh
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    const resetToHome = () => {
      // Clear section hash from URL if present so it returns to home
      if (window.location.hash && window.location.hash !== '#home') {
        window.history.replaceState(null, '', window.location.pathname);
      }
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      const homeSection = document.getElementById('home');
      if (homeSection) {
        homeSection.scrollIntoView({ behavior: 'instant', block: 'start' });
      }
    };

    resetToHome();

    // Re-verify after initial render layout calculation
    const frameId = requestAnimationFrame(resetToHome);
    const timerId = setTimeout(resetToHome, 100);

    const handleBeforeUnload = () => {
      window.scrollTo(0, 0);
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(timerId);
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, []);

  return (
    <Routes>
      <Route path="/" element={<Layout />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;