import React from 'react';
import { communityData } from '../data/certifications';
import { GitBranch, Megaphone } from 'lucide-react';

export default function OpenSource() {
  const openSourceItems = communityData.filter((n) => n.category === 'Open Source');
  const ambassadorItems = communityData.filter((n) => n.category === 'Campus Ambassador');

  return (
    <section id="community" className="relative min-h-screen flex items-center justify-center p-6 md:p-14 z-10">
      <div className="max-w-6xl w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-4 border-b border-white/10">
          <div>
            <div className="mono text-xs text-violet-400 mb-2 tracking-widest">06 // CONTRIBUTION ECOSYSTEM</div>
            <h2 className="text-3xl md:text-5xl font-light text-white tracking-tight">Open Source & Ambassadors</h2>
          </div>
          <p className="mono text-xs text-gray-400 mt-2 md:mt-0">
            [ {openSourceItems.length} OPEN SOURCE // {ambassadorItems.length} AMBASSADOR ROLES ]
          </p>
        </div>

        {/* Open Source */}
        {openSourceItems.length > 0 && (
          <div className="mb-10">
            <div className="mono text-[10px] text-gray-400 tracking-widest uppercase mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
              OPEN SOURCE
            </div>
            <div className="grid grid-cols-1 gap-5">
              {openSourceItems.map((node, i) => (
                <div
                  key={node.title}
                  className="data-panel p-6 md:p-7 border-l-2 border-l-cyan-400 hover:border-violet-500/40 transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <GitBranch className="w-4 h-4 text-cyan-400" />
                      <span className="mono text-[10px] text-cyan-300 tracking-wider uppercase">{node.category}</span>
                      <span className="mono text-[10px] text-gray-500">// OS-0{i + 1}</span>
                    </div>
                    <h3 className="text-2xl font-medium text-white mb-1">{node.title}</h3>
                    <div className="mono text-xs text-violet-400">{node.tag}</div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {node.roles.map((r) => (
                      <span
                        key={r}
                        className="mono text-xs px-3 py-1 bg-cyan-500/10 border border-cyan-400/30 text-cyan-200"
                      >
                        {r}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Campus Ambassador Programs */}
        {ambassadorItems.length > 0 && (
          <div>
            <div className="mono text-[10px] text-gray-400 tracking-widest uppercase mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-violet-400 rounded-full" />
              CAMPUS AMBASSADOR PROGRAMS
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {ambassadorItems.map((node, i) => (
                <div key={node.title} className="data-panel p-6 hover:border-violet-500/40 transition-all duration-300">
                  <div className="flex items-center justify-between mb-4 text-violet-400">
                    <Megaphone className="w-5 h-5" />
                    <span className="mono text-[10px] text-gray-500">CA-0{i + 1}</span>
                  </div>

                  <h3 className="text-xl font-medium text-white mb-1">{node.title}</h3>
                  <div className="mono text-[11px] text-violet-300 mb-4">{node.tag}</div>

                  <div className="space-y-2 border-t border-white/10 pt-4">
                    <div className="mono text-[10px] text-gray-500 uppercase">POSITION</div>
                    <div className="flex flex-wrap gap-1.5">
                      {node.roles.map((r) => (
                        <span
                          key={r}
                          className="mono text-xs px-2.5 py-0.5 bg-white/[0.04] border border-white/10 text-gray-300"
                        >
                          {r}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
