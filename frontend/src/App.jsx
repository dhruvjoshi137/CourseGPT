import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import RoadmapForm from './components/RoadmapForm';
import HomePage from './pages/HomePage';
import ResultsPage from './pages/ResultsPage';
import './index.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedRoadmap, setSelectedRoadmap] = useState(null);
  const [selectedLanguage, setSelectedLanguage] = useState('English');
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('coursegpt-theme');
    if (savedTheme === 'dark' || savedTheme === 'light') return savedTheme;

    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('coursegpt-theme', theme);
  }, [theme]);

  const handleStartLearning = () => {
    setCurrentPage('form');
  };

  const handleRoadmapGenerated = (roadmap, language) => {
    setSelectedRoadmap(roadmap);
    setSelectedLanguage(language || 'English');
    setCurrentPage('results');
  };

  const handleBack = () => {
    setCurrentPage('home');
    setSelectedRoadmap(null);
  };

  const handleFormSubmit = async (payload) => {
    handleRoadmapGenerated(payload.roadmap, payload.language);
  };

  const handleThemeToggle = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className={`min-h-screen tech-bg ${theme === 'light' ? 'theme-light' : ''}`}>
      <Header
        onBack={currentPage !== 'home' ? handleBack : null}
        theme={theme}
        onThemeToggle={handleThemeToggle}
      />
      
      <main className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        {currentPage === 'home' && (
          <HomePage onStart={handleStartLearning} />
        )}

        {currentPage === 'form' && (
          <div className="flex flex-col items-center justify-center min-h-[70vh] fade-up">
            <RoadmapForm
              onSubmit={handleFormSubmit}
            />
            <button
              onClick={handleBack}
              className="mt-6 text-cyan-200 hover:text-cyan-100 transition-colors"
            >
              ← Back to Home
            </button>
          </div>
        )}

        {currentPage === 'results' && selectedRoadmap && (
          <ResultsPage
            roadmap={selectedRoadmap}
            language={selectedLanguage}
            onBack={handleBack}
          />
        )}
      </main>

      <footer className="mt-16 border-t border-cyan-400/20 bg-slate-950/35 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 py-8 text-center text-slate-300">
          <p className="section-title">CourseGPT © 2026</p>
          <p className="text-sm mt-2 text-slate-400">React • Tailwind CSS • Node.js • Express • OpenAI</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
