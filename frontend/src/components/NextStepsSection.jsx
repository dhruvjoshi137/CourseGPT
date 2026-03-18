import React from 'react';
import { CheckCircle, ArrowRight } from 'lucide-react';

export default function NextStepsSection({ nextSteps, language }) {
  const isHindi = language === 'Hindi';

  return (
    <div className="glass-effect rounded-xl p-8 border border-cyan-300/20 text-slate-100">
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 section-title">
        <ArrowRight className="w-6 h-6" />
        {isHindi ? 'अगले कदम' : 'What to Study Next'}
      </h2>

      <div className="space-y-4">
        {nextSteps.map((step, idx) => (
          <div
            key={idx}
            className="flex items-start gap-4 p-4 bg-cyan-400/10 border border-cyan-300/25 rounded-lg backdrop-blur-sm hover:bg-cyan-400/15 transition-all"
          >
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-6 w-6 rounded-full bg-cyan-300/25">
                <CheckCircle className="h-5 w-5 text-cyan-100" />
              </div>
            </div>
            <p className="text-lg font-semibold">{step}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-amber-400/10 border border-amber-300/25 rounded-lg backdrop-blur-sm">
        <p className="text-sm text-amber-100">
          {isHindi
            ? '💡 प्रत्येक चरण को पूरा करने से पहले परियोजना-आधारित शिक्षा पर ध्यान दें। दैनिक अभ्यास करें और अपनी सीखने की यात्रा को दस्तावेज़ित करें।'
            : '💡 Focus on project-based learning before moving to the next step. Practice daily and document your learning journey.'}
        </p>
      </div>
    </div>
  );
}
