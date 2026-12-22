import React from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { projectsData } from '../data/projects';
import { experienceData, leadershipData } from '../data/experience';

export default function Hero({ onNavigate }) {
  const jumpTo = (id) => {
    if (onNavigate) {
      onNavigate(id);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const stats = [
    { value: `${projectsData.length}`, label: 'SYSTEMS BUILT', target: 'projects' },
    { value: `${experienceData.length}`, label: 'INTERNSHIPS COMPLETED', target: 'experience' },
    { value: `${leadershipData.length}`, label: 'CAMPUS ROLES', target: 'experience' },
    { value: '2nd', label: 'BLACK-BOX HACKATHON (750+)', target: 'milestones' }
  ];

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-between px-6 md:px-14 pt-24 pb-8 z-10">
      <div className="max-w-7xl w-full mx-auto flex-1 flex flex-col justify-center py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Identity Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/[0.03] border border-white/10 mono text-xs text-violet-300 mb-6">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
              LAB SYSTEM ACTIVE · MITS GWALIOR
            </div>

            <p className="mono text-xs md:text-sm text-cyan-400 tracking-[0.35em] uppercase mb-4">
              MATHEMATICS & COMPUTING
            </p>
            <h1 className="text-5xl sm:text-7xl md:text-8xl xl:text-[6.8rem] font-semibold tracking-tighter leading-[0.95] text-white mb-6">
              RISHITA<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-100 via-gray-300 to-violet-400/80">
                CHOUKSEY
              </span>
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-gray-400 font-light max-w-2xl leading-relaxed mb-8">
              DATA <span className="text-violet-400">×</span> ARTIFICIAL INTELLIGENCE <span className="text-violet-400">×</span> MATHEMATICS <span className="text-violet-400">×</span> PROBLEM SOLVING
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => jumpTo('projects')}
                className="interactive-node inline-flex items-center gap-2.5 px-6 py-3 bg-violet-600/80 hover:bg-violet-500 border border-violet-400/70 text-white mono text-xs tracking-wider transition-all shadow-[0_0_24px_rgba(139,92,246,0.3)] cursor-pointer"
              >
                <span>VIEW PROJECTS</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => jumpTo('next')}
                className="interactive-node inline-flex items-center gap-2 px-5 py-3 bg-white/[0.03] hover:bg-white/[0.08] border border-white/15 hover:border-white/35 text-gray-200 mono text-xs tracking-wider transition-colors cursor-pointer"
              >
                <span>LET'S CONNECT</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-cyan-400" />
              </button>

              <div className="flex items-center gap-2 ml-1">
                <a
                  href="https://github.com/Rishita-Chouksey"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className="interactive-node p-3 bg-white/[0.03] hover:bg-white/[0.08] border border-white/15 hover:border-violet-400/60 text-gray-300 hover:text-white transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/rishita-chouksey-471293334"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className="interactive-node p-3 bg-white/[0.03] hover:bg-white/[0.08] border border-white/15 hover:border-cyan-400/60 text-gray-300 hover:text-white transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Telemetry Snapshot over Ambient 3D Orb */}
          <div className="lg:col-span-5 lg:pl-6">
            <div className="data-panel p-5 sm:p-6 border border-violet-500/25 max-w-md lg:ml-auto backdrop-blur-md bg-[#0b0d12]/60">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
                <span className="mono text-[10px] tracking-widest text-violet-300">
                  SYSTEM SNAPSHOT // 001
                </span>
                <span className="mono text-[10px] text-emerald-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  ONLINE
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-5">
                {stats.map((s) => (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() => jumpTo(s.target)}
                    className="interactive-node text-left p-3 bg-white/[0.025] hover:bg-violet-500/10 border border-white/10 hover:border-violet-400/40 transition-all cursor-pointer"
                  >
                    <div className="text-2xl font-semibold text-white tracking-tight mb-0.5">
                      {s.value}
                    </div>
                    <div className="mono text-[9px] text-gray-400 tracking-wider leading-tight">
                      {s.label}
                    </div>
                  </button>
                ))}
              </div>

              <div className="pt-3 border-t border-white/10">
                <div className="mono text-[10px] text-gray-500 uppercase tracking-widest mb-2.5">
                  QUICK JUMP
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'origin', label: '01 Origin' },
                    { id: 'data', label: '02 Skills' },
                    { id: 'projects', label: '04 Projects' },
                    { id: 'experience', label: '05 Work' },
                    { id: 'proof', label: '07 Proof' }
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => jumpTo(item.id)}
                      className="interactive-node px-2.5 py-1 bg-white/[0.03] hover:bg-cyan-500/10 border border-white/10 hover:border-cyan-400/40 mono text-[10px] text-gray-300 hover:text-cyan-300 transition-colors cursor-pointer"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Minimal Footer Cue */}
      <div className="max-w-7xl w-full mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-5 border-t border-white/10">
        <div className="mono text-xs text-gray-500">
          DATA UNIVERSE / 001
        </div>

        <button
          type="button"
          onClick={() => jumpTo('origin')}
          className="interactive-node inline-flex items-center gap-2 mono text-xs text-cyan-300 hover:text-white transition-colors cursor-pointer"
        >
          <span>SCROLL TO EXPLORE LAB</span>
          <ArrowDown className="w-3.5 h-3.5 text-violet-400 animate-bounce" />
        </button>
      </div>
    </section>
  );
}
