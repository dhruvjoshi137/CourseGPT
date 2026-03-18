import React, { useState, useEffect } from 'react';
import { Loader, AlertCircle } from 'lucide-react';
import { roadmapService } from '../services/api';

export default function RoadmapForm({ onSubmit }) {
  const [goals, setGoals] = useState([]);
  const [formData, setFormData] = useState({
    goal: 'Web Developer',
    skillLevel: 'Beginner',
    language: 'English',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchGoals();
  }, []);

  const fetchGoals = async () => {
    try {
      const response = await roadmapService.getGoals();
      setGoals(response.data);
    } catch (err) {
      setError('Failed to load career goals');
      setGoals([
        'Web Developer',
        'AI Engineer',
        'Data Scientist',
        'Mobile Developer',
        'DevOps Engineer',
        'Cloud Architect',
      ]);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!formData.goal.trim()) {
      setError('Please select a career goal');
      return;
    }

    setLoading(true);
    try {
      const response = await roadmapService.generateRoadmap(
        formData.goal,
        formData.skillLevel,
        formData.language
      );
      onSubmit({
        roadmap: response.data,
        language: formData.language,
      });
    } catch (err) {
      setError(err.message || 'Failed to generate roadmap. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const isSubmitting = loading;

  return (
    <div className="w-full max-w-lg fade-up">
      <form onSubmit={handleSubmit} className="glass-effect p-8 rounded-2xl shadow-2xl border border-cyan-300/20">
        <h2 className="text-2xl font-bold gradient-text mb-2 section-title">Your Learning Path</h2>
        <p className="text-slate-300 text-sm mb-6">Choose your target role and generate a structured roadmap.</p>
        
        {error && (
          <div className="mb-4 p-4 bg-rose-500/10 border border-rose-300/35 rounded-lg flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-rose-300 flex-shrink-0 mt-0.5" />
            <span className="text-rose-100 text-sm">{error}</span>
          </div>
        )}

        <div className="mb-5">
          <label className="block text-slate-200 font-semibold mb-2 section-title">
            Career Goal *
          </label>
          <select
            name="goal"
            value={formData.goal}
            onChange={handleChange}
            className="input-field"
            disabled={isSubmitting}
          >
            {goals.map(goal => (
              <option key={goal} value={goal}>
                {goal}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-5">
          <label className="block text-slate-200 font-semibold mb-2 section-title">
            Skill Level *
          </label>
          <select
            name="skillLevel"
            value={formData.skillLevel}
            onChange={handleChange}
            className="input-field"
            disabled={isSubmitting}
          >
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>

        <div className="mb-6">
          <label className="block text-slate-200 font-semibold mb-2 section-title">
            Language *
          </label>
          <select
            name="language"
            value={formData.language}
            onChange={handleChange}
            className="input-field"
            disabled={isSubmitting}
          >
            <option value="English">English</option>
            <option value="Hindi">हिंदी (Hindi)</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="button-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <Loader className="w-5 h-5 animate-spin" />
              Generating...
            </>
          ) : (
            'Generate Roadmap'
          )}
        </button>
      </form>
    </div>
  );
}
