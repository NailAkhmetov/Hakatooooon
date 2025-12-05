import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import RegisterPage from './pages/RegisterPage';
import SurveyPage from './pages/SurveyPage';
import HomePage from './pages/HomePage';
import UniversitiesPage from './pages/UniversitiesPage';
import UniversityDetailPage from './pages/UniversityDetailPage';
import ComparePage from './pages/ComparePage';
import ExchangePage from './pages/ExchangePage';
import ToursPage from './pages/ToursPage';
import Navbar from './components/Navbar';
import AssistantModal from './components/AssistantModal';

const AppShell = () => {
  const [user, setUser] = useState(null);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const saved = localStorage.getItem('datahub_user');
    if (saved) {
      setUser(JSON.parse(saved));
    }
  }, []);

  const handleAuth = (data) => {
    setUser(data.user);
    localStorage.setItem('datahub_token', data.token);
    localStorage.setItem('datahub_user', JSON.stringify(data.user));
    if (!data.user.survey || data.user.survey.isApplicant === undefined) {
      navigate('/survey');
    } else {
      navigate('/home');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('datahub_token');
    localStorage.removeItem('datahub_user');
    setUser(null);
    navigate('/');
  };

  return (
    <div className="app-root">
      <Navbar user={user} onLogout={handleLogout} onOpenAssistant={() => setAssistantOpen(true)} />
      <AssistantModal open={assistantOpen} onClose={() => setAssistantOpen(false)} user={user} />
      <div className="app-content">
        <Routes>
          <Route path="/" element={<RegisterPage onAuth={handleAuth} />} />
          <Route path="/survey" element={<SurveyPage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/universities" element={<UniversitiesPage />} />
          <Route path="/universities/:id" element={<UniversityDetailPage />} />
          <Route path="/compare" element={<ComparePage />} />
          <Route path="/exchange" element={<ExchangePage />} />
          <Route path="/tours" element={<ToursPage />} />
        </Routes>
      </div>
    </div>
  );
};

const App = () => {
  return <AppShell />;
};

export default App;