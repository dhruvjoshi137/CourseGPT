import React from 'react';
import html2pdf from 'html2pdf.js';
import { Download, Copy, CheckCircle } from 'lucide-react';
import RoadmapPhase from '../components/RoadmapPhase';
import CourseCard from '../components/CourseCard';
import ResourcesSection from '../components/ResourcesSection';
import NextStepsSection from '../components/NextStepsSection';

export default function ResultsPage({ roadmap, language, onBack }) {
  const [copied, setCopied] = React.useState(false);
  const contentRef = React.useRef(null);
  const isHindi = language === 'Hindi';

  const handleCopyToClipboard = () => {
    const text = JSON.stringify(roadmap, null, 2);
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!contentRef.current) return;
    const opt = {
      margin: [0.3, 0.3, 0.3, 0.3],
      filename: `CourseGPT-Roadmap-${Date.now()}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' },
    };
    html2pdf().set(opt).from(contentRef.current).save();
  };

  return (
    <div className="space-y-8">
      {/* Title and Actions */}
      <div className="glass-effect rounded-2xl p-8 border border-cyan-300/20">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold text-slate-100 section-title">{roadmap.title}</h1>
          <p className="text-slate-300 text-lg">{roadmap.description}</p>
          
          <div className="flex flex-wrap gap-3 pt-4">
            <div className="flex items-center gap-2 bg-cyan-500/15 border border-cyan-300/30 px-4 py-2 rounded-lg">
              <CheckCircle className="w-5 h-5 text-cyan-200" />
              <span className="text-cyan-100 font-semibold">{isHindi ? 'अवधि:' : 'Duration:'} {roadmap.duration}</span>
            </div>
            
            <button
              onClick={handleCopyToClipboard}
              className="flex items-center gap-2 px-4 py-2 bg-slate-800/80 hover:bg-slate-700 text-cyan-100 border border-cyan-300/25 rounded-lg transition-colors"
              title="Copy to clipboard"
            >
              {copied ? <CheckCircle className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
              <span className="hidden sm:inline">{isHindi ? 'कॉपी करें' : 'Copy'}</span>
            </button>

            <button
              onClick={handleDownload}
              className="flex items-center gap-2 px-4 py-2 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-100 border border-emerald-300/30 rounded-lg transition-colors"
              title="Download as PDF"
            >
              <Download className="w-5 h-5" />
              <span className="hidden sm:inline">{isHindi ? 'पीडीएफ डाउनलोड' : 'Download PDF'}</span>
            </button>
          </div>
        </div>
      </div>

      <div ref={contentRef} className="space-y-8">
        {/* Roadmap Phases */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-100 px-4 section-title">
            {isHindi ? 'सीखने का मार्ग' : 'Learning Roadmap'}
          </h2>
          <div className="grid gap-4">
            {roadmap.roadmap.map((phase, idx) => (
              <RoadmapPhase
                key={idx}
                phase={phase}
                index={idx + 1}
                totalPhases={roadmap.roadmap.length}
                language={language}
              />
            ))}
          </div>
        </div>

        {/* Courses */}
        {roadmap.courses && roadmap.courses.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-100 px-4 section-title">
              {isHindi ? 'अनुशंसित पाठ्यक्रम' : 'Recommended Courses'}
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {roadmap.courses.map((course, idx) => (
                <CourseCard
                  key={idx}
                  course={course}
                  language={language}
                />
              ))}
            </div>
          </div>
        )}

        {/* Resources */}
        {roadmap.resources && (
          <ResourcesSection
            resources={roadmap.resources}
            language={language}
          />
        )}

        {/* Next Steps */}
        {roadmap.nextSteps && roadmap.nextSteps.length > 0 && (
          <NextStepsSection
            nextSteps={roadmap.nextSteps}
            language={language}
          />
        )}
      </div>

      {/* Back Button */}
      <div className="flex justify-center pt-4">
        <button
          onClick={onBack}
          className="px-8 py-3 bg-slate-900/75 border border-cyan-300/30 text-cyan-100 rounded-lg font-semibold hover:bg-slate-800 transition-colors"
        >
          ← {isHindi ? 'नया रोडमैप बनाएं' : 'Create Another Roadmap'}
        </button>
      </div>
    </div>
  );
}
