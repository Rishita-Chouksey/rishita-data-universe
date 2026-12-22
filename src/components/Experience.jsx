import React, { useState } from 'react';
import { experienceData, leadershipData } from '../data/experience';
import { Activity, Award, CheckCircle2, Users } from 'lucide-react';

const FILTER_TABS = [
  { key: 'all', label: 'ALL' },
  { key: 'internship', label: 'INTERNSHIPS' },
  { key: 'leadership', label: 'LEADERSHIP' },
  { key: 'coordination', label: 'COORDINATION' }
];

export default function Experience() {
  const [filter, setFilter] = useState('all');

  const showInternships = filter === 'all' || filter === 'internship';
  const filteredLeadership = leadershipData.filter((item) => {
    if (filter === 'all') return true;
    return item.category.toLowerCase() === filter;
  });

  return (
    <section id="experience" className="relative min-h-screen flex items-center justify-center p-6 md:p-14 z-10">
      <div className="max-w-5xl w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-white/10">
          <div>
            <div className="mono text-xs text-violet-400 mb-2 tracking-widest">05 // EXPERIENCE & LEADERSHIP</div>
            <h2 className="text-3xl md:text-5xl font-light text-white tracking-tight">Experience Log</h2>
          </div>
          <p className="mono text-xs text-gray-400 mt-2 md:mt-0">
            [ {experienceData.length} INTERNSHIPS // {leadershipData.length} CAMPUS ROLES ]
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {FILTER_TABS.map((tab) => {
            const isSelected = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`interactive-node px-3 py-1.5 mono text-[11px] tracking-wider border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-cyan-500/15 text-cyan-300 border-cyan-400/60'
                    : 'bg-white/[0.02] text-gray-400 border-white/10 hover:text-white hover:border-white/25'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Internships */}
        {showInternships && (
          <div className={filteredLeadership.length > 0 ? 'mb-10' : ''}>
            <div className="mono text-[10px] text-gray-400 tracking-widest uppercase mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
              INDUSTRY INTERNSHIPS
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {experienceData.map((exp) => {
                const isActive = exp.status === 'ACTIVE';
                return (
                  <div key={exp.id} className="data-panel p-6 md:p-8 relative overflow-hidden group hover:border-violet-500/40 transition-colors">
                    <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-3">
                      <span className="mono text-xs text-gray-500">{exp.id} // {exp.category}</span>
                      <span
                        className={`inline-flex items-center gap-1.5 mono text-[10px] px-2 py-0.5 border ${
                          isActive
                            ? 'text-emerald-400 bg-emerald-950/40 border-emerald-500/30'
                            : 'text-cyan-300 bg-cyan-950/30 border-cyan-500/30'
                        }`}
                      >
                        {isActive ? (
                          <Activity className="w-3 h-3 animate-pulse" />
                        ) : (
                          <CheckCircle2 className="w-3 h-3" />
                        )}
                        {exp.status}
                      </span>
                    </div>

                    <h3 className="text-2xl font-semibold text-white mb-1">{exp.company}</h3>
                    <div className="mono text-xs text-violet-300 mb-4">{exp.role}</div>

                    <div className="mono text-[11px] text-gray-400 mb-4 flex justify-between">
                      <span>TIMEFRAME:</span>
                      <span className="text-gray-300">{exp.duration}</span>
                    </div>

                    <p className="text-xs text-gray-400 font-light leading-relaxed border-t border-white/5 pt-4">
                      {exp.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Leadership & Coordination */}
        {filteredLeadership.length > 0 && (
          <div>
            <div className="mono text-[10px] text-gray-400 tracking-widest uppercase mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-violet-400 rounded-full" />
              LEADERSHIP & COORDINATION
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredLeadership.map((item) => {
                const isLeadership = item.category === 'Leadership';
                const Icon = isLeadership ? Award : Users;
                return (
                  <div
                    key={item.id}
                    className="data-panel p-5 md:p-6 hover:border-violet-500/40 transition-colors flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`inline-flex items-center gap-1.5 mono text-[10px] tracking-wider px-2 py-0.5 border ${
                          isLeadership
                            ? 'text-violet-300 bg-violet-500/10 border-violet-400/30'
                            : 'text-amber-300 bg-amber-500/10 border-amber-400/30'
                        }`}
                      >
                        <Icon className="w-3 h-3" />
                        {item.category.toUpperCase()}
                      </span>
                      <span className="mono text-[10px] text-gray-500">{item.id}</span>
                    </div>

                    <div>
                      <h3 className="text-lg font-medium text-white mb-1">{item.role}</h3>
                      <div className="mono text-xs text-gray-400">{item.organization}</div>
                      {item.duration && (
                        <div className="mono text-[10px] text-cyan-300/90 mt-2">
                          DURATION: {item.duration}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
