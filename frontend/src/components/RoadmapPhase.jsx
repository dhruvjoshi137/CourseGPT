import React from 'react';
import { BookOpen, Clock, CheckCircle, Hammer, Target, Award, ClipboardCheck } from 'lucide-react';

export default function RoadmapPhase({ phase, index, totalPhases, language }) {
  const isHindi = language === 'Hindi';
  const progress = totalPhases ? Math.round((index / totalPhases) * 100) : 0;

  return (
    <div className="card-hover glass-effect rounded-xl p-6 border-l-4 border-cyan-300/70">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-4">
          <div className="flex flex-col items-center">
            <div className="h-10 w-10 rounded-full bg-cyan-400/25 text-cyan-100 border border-cyan-300/45 flex items-center justify-center font-bold">
              {index}
            </div>
            <div className="w-1 bg-cyan-300/25 flex-1 mt-2 rounded" />
          </div>
          <div>
            <div className="inline-block bg-cyan-400/15 text-cyan-100 px-3 py-1 rounded-full text-sm font-semibold mb-2 border border-cyan-300/25">
              {isHindi ? 'चरण' : 'Phase'} {phase.phase}
            </div>
            <h3 className="text-xl font-bold text-slate-100">{phase.title}</h3>
            <p className="text-slate-300 text-sm mt-1">{phase.description}</p>
          </div>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-1 text-slate-300 text-sm">
            <Clock className="w-4 h-4" />
            {phase.duration}
          </div>
          <div className="mt-2 h-2 w-24 bg-slate-700 rounded-full overflow-hidden">
            <div className="h-full bg-cyan-300" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>

      <div className="mt-4">
        <h4 className="font-semibold text-slate-200 mb-3 flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-cyan-300" />
          {isHindi ? 'विषय' : 'Topics'}
        </h4>
        <div className="flex flex-wrap gap-2">
          {phase.topics.map((topic, idx) => (
            <span
              key={idx}
              className="px-3 py-1 bg-slate-900/80 text-cyan-100 rounded-full text-xs font-semibold border border-cyan-300/20"
            >
              {topic}
            </span>
          ))}
        </div>
      </div>

      {phase.milestones && phase.milestones.length > 0 && (
        <div className="mt-5">
          <h4 className="font-semibold text-slate-200 mb-3 flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-green-600" />
            {isHindi ? 'मील के पत्थर' : 'Milestones'}
          </h4>
          <div className="grid md:grid-cols-2 gap-2">
            {phase.milestones.map((item, idx) => (
              <div key={idx} className="p-3 bg-emerald-400/10 border border-emerald-300/25 rounded-lg text-sm text-emerald-100">
                {item}
              </div>
            ))}
          </div>
        </div>
      )}

      {phase.projects && phase.projects.length > 0 && (
        <div className="mt-5">
          <h4 className="font-semibold text-slate-200 mb-3 flex items-center gap-2">
            <Hammer className="w-4 h-4 text-blue-600" />
            {isHindi ? 'प्रोजेक्ट्स' : 'Projects'}
          </h4>
          <div className="grid md:grid-cols-2 gap-2">
            {phase.projects.map((item, idx) => (
              <div key={idx} className="p-3 bg-cyan-400/10 border border-cyan-300/25 rounded-lg text-sm text-cyan-100">
                {item}
              </div>
            ))}
          </div>
        </div>
      )}

      {phase.objectives && phase.objectives.length > 0 && (
        <div className="mt-5">
          <h4 className="font-semibold text-slate-200 mb-3 flex items-center gap-2">
            <Target className="w-4 h-4 text-cyan-300" />
            {isHindi ? 'लक्ष्य' : 'Objectives'}
          </h4>
          <div className="grid md:grid-cols-2 gap-2">
            {phase.objectives.map((item, idx) => (
              <div key={idx} className="p-3 bg-sky-400/10 border border-sky-300/25 rounded-lg text-sm text-sky-100">
                {item}
              </div>
            ))}
          </div>
        </div>
      )}

      {phase.outcomes && phase.outcomes.length > 0 && (
        <div className="mt-5">
          <h4 className="font-semibold text-slate-200 mb-3 flex items-center gap-2">
            <Award className="w-4 h-4 text-pink-600" />
            {isHindi ? 'परिणाम' : 'Outcomes'}
          </h4>
          <div className="grid md:grid-cols-2 gap-2">
            {phase.outcomes.map((item, idx) => (
              <div key={idx} className="p-3 bg-fuchsia-400/10 border border-fuchsia-300/25 rounded-lg text-sm text-fuchsia-100">
                {item}
              </div>
            ))}
          </div>
        </div>
      )}

      {phase.assessments && phase.assessments.length > 0 && (
        <div className="mt-5">
          <h4 className="font-semibold text-slate-200 mb-3 flex items-center gap-2">
            <ClipboardCheck className="w-4 h-4 text-green-600" />
            {isHindi ? 'मूल्यांकन' : 'Assessments'}
          </h4>
          <div className="grid md:grid-cols-2 gap-2">
            {phase.assessments.map((item, idx) => (
              <div key={idx} className="p-3 bg-emerald-400/10 border border-emerald-300/25 rounded-lg text-sm text-emerald-100">
                {item}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
