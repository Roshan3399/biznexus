
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

import HomePage from './pages/HomePage';
import DashboardPage from './pages/DashboardPage';
import TermsExplainerPage from './pages/TermsExplainerPage';
import FeaturesPage from './pages/FeaturesPage';
import VCSimulationPage from './pages/VCSimulationPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import DraftViewerPage from './pages/DraftViewerPage';

const App = () => {
  return (
    <HashRouter>
      <div className="relative flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow flex flex-col">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />

            {/* Protected Routes */}
            <Route element={<ProtectedRoute />}>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/terms" element={<TermsExplainerPage />} />
              <Route path="/features" element={<FeaturesPage />} />
              <Route path="/vc-simulation" element={<VCSimulationPage />} />
              <Route path="/draft/:draftId" element={<DraftViewerPage />} />
            </Route>
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;