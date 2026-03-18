import React from 'react';
import { Star, Users, Clock, DollarSign, ExternalLink } from 'lucide-react';

export default function CourseCard({ course, language }) {
  const isHindi = language === 'Hindi';
  const isFree = course.type === 'free';

  const getPriceLabel = () => {
    if (isFree) return isHindi ? 'निःशुल्क' : 'Free';
    if (course.price === 'Free to audit') return isHindi ? 'ऑडिट के लिए निःशुल्क' : 'Free to audit';
    return course.price;
  };

  return (
    <div className="card-hover glass-effect rounded-xl p-5 border-t-4 border-cyan-300/70">
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h3 className="font-bold text-slate-100 text-lg line-clamp-2">
            {course.title}
          </h3>
          <p className="text-sm text-slate-300 mt-1">{course.platform}</p>
        </div>
        <span className={`text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap ml-2 ${
          isFree
            ? 'bg-emerald-400/15 text-emerald-100 border border-emerald-300/30'
            : 'bg-cyan-400/15 text-cyan-100 border border-cyan-300/30'
        }`}>
          {getPriceLabel()}
        </span>
      </div>

      <div className="space-y-2 mb-4 text-sm text-slate-300">
        {course.rating && (
          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
            <span>{course.rating} {isHindi ? 'रेटिंग' : 'rating'}</span>
          </div>
        )}
        {course.duration && (
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-purple-500" />
            <span>{course.duration}</span>
          </div>
        )}
        {course.students && (
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-blue-500" />
            <span>{(course.students / 1000000).toFixed(1)}M {isHindi ? 'छात्र' : 'students'}</span>
          </div>
        )}
      </div>

      <a
        href={course.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 bg-cyan-300 text-slate-950 px-4 py-2 rounded-lg font-semibold hover:bg-cyan-200 transition-all w-full justify-center text-sm"
      >
        {isHindi ? 'कोर्स देखें' : 'View Course'}
        <ExternalLink className="w-4 h-4" />
      </a>
    </div>
  );
}
