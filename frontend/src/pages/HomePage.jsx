import React from 'react';
import { BookOpen, Zap, Users, Target } from 'lucide-react';

export default function HomePage({ onStart }) {
  const features = [
    {
      icon: Target,
      title: 'Personalized Paths',
      description: 'AI-generated learning roadmaps tailored to your goals'
    },
    {
      icon: Zap,
      title: 'Structured Learning',
      description: 'Phase-by-phase progression with clear milestones'
    },
    {
      icon: BookOpen,
      title: 'Best Resources',
      description: 'Curated free and premium learning materials'
    },
    {
      icon: Users,
      title: 'Community Support',
      description: 'Connect with learners on the same journey'
    }
  ];

  return (
    <div className="space-y-16 fade-up">
      {/* Hero Section */}
      <section className="text-center space-y-6 pt-8 md:pt-12">
        <p className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-400/10 border border-cyan-300/30 text-cyan-100 text-sm">
          AI Career Navigator
        </p>
        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl font-bold text-slate-100 drop-shadow-lg section-title leading-tight">
            Your AI Learning <span className="gradient-text">Mentor</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-200 max-w-3xl mx-auto drop-shadow-md">
            Build a precision roadmap with curated courses, books, docs, and project checkpoints tailored to your career target.
          </p>
        </div>

        <button
          onClick={onStart}
          className="button-primary text-lg px-8 py-4 inline-block"
        >
          Launch Learning System
        </button>
      </section>

      {/* Features Section */}
      <section className="grid md:grid-cols-2 gap-6 stagger-children">
        {features.map((feature, idx) => {
          const Icon = feature.icon;
          return (
            <div
              key={idx}
              className="glass-effect p-8 rounded-2xl border border-cyan-300/15"
            >
              <Icon className="w-12 h-12 text-cyan-200 mb-4" />
              <h3 className="text-xl font-bold text-slate-100 mb-2 section-title">
                {feature.title}
              </h3>
              <p className="text-slate-300">{feature.description}</p>
            </div>
          );
        })}
      </section>

      {/* Stats Section */}
      <section className="glass-effect rounded-2xl p-8 grid md:grid-cols-3 gap-8 text-center border border-cyan-300/20">
        <div>
          <p className="text-4xl font-bold gradient-text section-title">50+</p>
          <p className="text-slate-300 mt-2">Career Paths</p>
        </div>
        <div>
          <p className="text-4xl font-bold gradient-text section-title">500+</p>
          <p className="text-slate-300 mt-2">Curated Courses</p>
        </div>
        <div>
          <p className="text-4xl font-bold gradient-text section-title">2 Languages</p>
          <p className="text-slate-300 mt-2">English and Hindi</p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center space-y-4">
        <h2 className="text-3xl font-bold text-slate-100 section-title">Ready to Transform Your Career?</h2>
        <p className="text-slate-300">Generate your personalized roadmap in seconds</p>
        <button
          onClick={onStart}
          className="button-primary text-lg px-8 py-4"
        >
          Start Building Your Path
        </button>
      </section>
    </div>
  );
}
