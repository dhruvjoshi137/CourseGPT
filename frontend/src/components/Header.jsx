import React from 'react';
import { ArrowLeft, Moon, Sun } from 'lucide-react';

export default function Header({ onBack, theme, onThemeToggle }) {
  return (
    <header className="sticky top-0 z-20 bg-slate-950/65 backdrop-blur-md border-b border-cyan-400/15">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-xl bg-cyan-400/20 border border-cyan-300/35 flex items-center justify-center text-xl">
              ⚡
            </div>
            <div>
              <h1 className="text-2xl font-bold gradient-text section-title">CourseGPT</h1>
              <p className="text-xs text-slate-300/80">Adaptive Career Intelligence</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-300/30 text-cyan-100 text-xs">
            <span className="h-2 w-2 rounded-full bg-emerald-300" />
            Live Recommendation Engine
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onThemeToggle}
              aria-label="Toggle theme"
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-900/70 border border-cyan-400/30 text-cyan-100 hover:bg-slate-800 transition-colors"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              <span className="hidden md:inline">{theme === 'dark' ? 'Light' : 'Dark'}</span>
            </button>

            {onBack && (
              <button
                onClick={onBack}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900/70 border border-cyan-400/30 text-cyan-100 hover:bg-slate-800 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
