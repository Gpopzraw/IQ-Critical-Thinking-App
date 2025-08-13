import React from 'react';
import { Routes, Route, Outlet } from 'react-router-dom';
import { Home } from './pages/Home';
import { LevelPage } from './pages/LevelPage';
import LevelAssessmentPage from './pages/LevelAssessmentPage';
import { PaymentResult } from './pages/PaymentResult';
import { Navbar } from './components/Navbar';
import { Pricing } from './pages/Pricing';
import { About } from './pages/About';
import { Auth } from './pages/Auth';
import { Lessons } from './pages/Lessons';
import { Tutor } from './pages/Tutor';
import { LessonPlanner } from './pages/LessonPlanner';

export default function AppRouter() {
  return (
    <Routes>
      <Route element={<RootLayout /> }>
        <Route index element={<Home />} />
        <Route path="/lessons" element={<Lessons />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/about" element={<About />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/tutor" element={<Tutor />} />
        <Route path="/lesson-planner" element={<LessonPlanner />} />
        <Route path="/level/:levelId" element={<LevelPage />} />
        <Route path="/level/:levelId/assessment" element={<LevelAssessmentPage />} />
        <Route path="/payment/result" element={<PaymentResult />} />
      </Route>
    </Routes>
  );
}

function RootLayout() {
  return (
    <div className="container">
      <Navbar />
      <Outlet />
    </div>
  );
}
