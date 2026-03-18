import React from 'react';
import { ExternalLink, Youtube, BookOpen, Zap } from 'lucide-react';

export default function ResourcesSection({ resources, language }) {
  const isHindi = language === 'Hindi';

  const renderResourceList = (items, accent) => (
    <div className="space-y-2">
      {items.map((item, idx) => (
        <a
          key={idx}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex items-start gap-2 p-3 rounded-lg hover:opacity-90 transition-all ${accent}`}
        >
          <BookOpen className="w-4 h-4 text-cyan-100 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="font-semibold text-slate-100 text-sm">{item.name}</p>
            {item.content && <p className="text-xs text-slate-300">{item.content}</p>}
          </div>
          <ExternalLink className="w-4 h-4 text-cyan-100 flex-shrink-0 mt-0.5" />
        </a>
      ))}
    </div>
  );

  return (
    <div className="glass-effect rounded-xl p-8 border border-cyan-300/20">
      <h2 className="text-2xl font-bold text-slate-100 mb-6 flex items-center gap-2 section-title">
        <Zap className="w-6 h-6 text-cyan-300" />
        {isHindi ? 'संसाधन' : 'Resources'}
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Free Resources */}
        {resources.free && (
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-emerald-200 flex items-center gap-2 section-title">
              <Youtube className="w-5 h-5" />
              {isHindi ? 'निःशुल्क संसाधन' : 'Free Resources'}
            </h3>
            {resources.free.map((resource, idx) => (
              <div key={idx} className="space-y-3">
                <p className="font-semibold text-slate-200">{resource.platform}</p>
                {resource.channels && (
                  <div className="space-y-2">
                    {resource.channels.map((channel, cidx) => (
                      <a
                        key={cidx}
                        href={channel.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-start gap-2 p-3 bg-emerald-400/10 border border-emerald-300/20 rounded-lg hover:bg-emerald-400/15 transition-all"
                      >
                        <div className="flex-1">
                          <p className="font-semibold text-emerald-100 text-sm">
                            {channel.name}
                          </p>
                          <p className="text-xs text-emerald-100/90">
                            {channel.content}
                          </p>
                        </div>
                        <ExternalLink className="w-4 h-4 text-emerald-200 flex-shrink-0 mt-0.5" />
                      </a>
                    ))}
                  </div>
                )}
                {resource.resources && (
                  <div className="space-y-2">
                    {resource.resources.map((res, ridx) => (
                      <a
                        key={ridx}
                        href={res.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-start gap-2 p-3 bg-emerald-400/10 border border-emerald-300/20 rounded-lg hover:bg-emerald-400/15 transition-all"
                      >
                        <BookOpen className="w-4 h-4 text-emerald-200 flex-shrink-0 mt-0.5" />
                        <div className="flex-1">
                          <p className="font-semibold text-emerald-100 text-sm">
                            {res.name}
                          </p>
                          <p className="text-xs text-emerald-100/90">
                            {res.content}
                          </p>
                        </div>
                        <ExternalLink className="w-4 h-4 text-emerald-200 flex-shrink-0 mt-0.5" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Paid Resources */}
        {resources.paid && (
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-cyan-100 flex items-center gap-2 section-title">
              <BookOpen className="w-5 h-5" />
              {isHindi ? 'प्रीमियम संसाधन' : 'Premium Resources'}
            </h3>
            {resources.paid.map((resource, idx) => (
              <div key={idx} className="p-4 bg-cyan-400/10 border border-cyan-300/25 rounded-lg">
                <p className="font-semibold text-slate-100 mb-2">
                  {resource.platform}
                </p>
                {resource.courses && (
                  <>
                    <p className="text-sm text-slate-300 mb-2">
                      {isHindi ? 'कोर्स:' : 'Courses:'} {resource.courses.join(', ')}
                    </p>
                  </>
                )}
                <p className="text-sm font-semibold text-cyan-100">
                  {isHindi ? 'औसत मूल्य:' : 'Avg Price:'} {resource.avgPrice}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {(resources.documentation || resources.books || resources.playlists) && (
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {resources.documentation && resources.documentation.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-violet-100 section-title">
                {isHindi ? 'डॉक्यूमेंटेशन' : 'Documentation'}
              </h3>
              {renderResourceList(resources.documentation, 'bg-violet-400/10 border border-violet-300/25')}
            </div>
          )}

          {resources.books && resources.books.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-pink-100 section-title">
                {isHindi ? 'किताबें' : 'Books'}
              </h3>
              {renderResourceList(resources.books, 'bg-pink-400/10 border border-pink-300/25')}
            </div>
          )}

          {resources.playlists && resources.playlists.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-cyan-100 section-title">
                {isHindi ? 'YouTube प्लेलिस्ट' : 'YouTube Playlists'}
              </h3>
              {renderResourceList(resources.playlists, 'bg-cyan-400/10 border border-cyan-300/25')}
            </div>
          )}
        </div>
      )}

      {(resources.wikipedia || resources.notes || resources.communities || resources.tools) && (
        <div className="mt-8 grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {resources.wikipedia && resources.wikipedia.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-cyan-100 section-title">
                {isHindi ? 'विकिपीडिया' : 'Wikipedia'}
              </h3>
              {renderResourceList(resources.wikipedia, 'bg-cyan-400/10 border border-cyan-300/25')}
            </div>
          )}

          {resources.notes && resources.notes.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-amber-100 section-title">
                {isHindi ? 'नोट्स और रेफरेंस' : 'Notes & References'}
              </h3>
              {renderResourceList(resources.notes, 'bg-amber-400/10 border border-amber-300/25')}
            </div>
          )}

          {resources.communities && resources.communities.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-emerald-100 section-title">
                {isHindi ? 'कम्युनिटी' : 'Communities'}
              </h3>
              {renderResourceList(resources.communities, 'bg-emerald-400/10 border border-emerald-300/25')}
            </div>
          )}

          {resources.tools && resources.tools.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-fuchsia-100 section-title">
                {isHindi ? 'टूल्स' : 'Tools'}
              </h3>
              {renderResourceList(resources.tools, 'bg-fuchsia-400/10 border border-fuchsia-300/25')}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
