import React, { useEffect, useRef } from 'react';
import { Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { BrandMark, TabBar } from './components/Layout.jsx';
import Onboarding from './components/Onboarding.jsx';
import Home from './components/Home.jsx';
import Train from './components/Train.jsx';
import WorkoutSession from './components/WorkoutSession.jsx';
import FormGuide from './components/FormGuide.jsx';
import Food from './components/Food.jsx';
import Progress from './components/Progress.jsx';
import Profile from './components/Profile.jsx';
import CoreCheck from './components/CoreCheck.jsx';
import ContactSheet from './components/ContactSheet.jsx';
import { isOnboarded } from './lib/appState.js';

function RecipeRedirect() {
  const { mealId } = useParams();
  return <Navigate to={`/food?recipe=${encodeURIComponent(mealId || '')}`} replace />;
}

export default function App() {
  const location = useLocation();
  const onboarded = isOnboarded();
  const mainRef = useRef(null);

  useEffect(() => {
    if (mainRef.current) {
      mainRef.current.scrollTo(0, 0);
    }
  }, [location.pathname]);
  const hideTabs = !onboarded || location.pathname.startsWith('/session') || location.pathname.startsWith('/onboarding') || location.pathname.startsWith('/contact');

  if (!onboarded && location.pathname !== '/onboarding' && location.pathname !== '/contact') {
    return <Navigate to="/onboarding" replace />;
  }

  return (
    <div className="app-shell">
      {onboarded && !location.pathname.startsWith('/session') && (
        <header className="topbar">
          <div className="brand"><BrandMark /></div>
        </header>
      )}
      <main className="app-main" ref={mainRef}>
        <Routes>
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/" element={<Home />} />
          <Route path="/train" element={<Train />} />
          <Route path="/session" element={<WorkoutSession />} />
          <Route path="/form/:exerciseId" element={<FormGuide />} />
          <Route path="/food" element={<Food />} />
          <Route path="/recipe/:mealId" element={<RecipeRedirect />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/you" element={<Profile />} />
          <Route path="/core-check" element={<CoreCheck />} />
          <Route path="/contact" element={<ContactSheet />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      {!hideTabs && <TabBar />}
    </div>
  );
}
