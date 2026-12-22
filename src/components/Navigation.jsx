import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_SECTIONS, useScrollProgress } from '../hooks/useScrollProgress';

const LINK_ITEMS = NAV_SECTIONS.filter((s) => s.id !== 'hero');

export default function Navigation({ onNavigate }) {
  const { activeId, progress } = useScrollProgress();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleJump = (id) => {
    setMobileOpen(false);
    if (onNavigate) {
      onNavigate(id);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 bg-[#060709]/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 md:px-10 h-16 flex items-center justify-between gap-4">
          {/* Brand */}
          <button
            type="button"
            onClick={() => handleJump('hero')}
            className="interactive-node mono text-xs tracking-widest text-gray-200 hover:text-white transition-colors shrink-0 cursor-pointer"
          >
            RISHITA // <span className="text-violet-400">001</span>
          </button>

          {/* Desktop Section Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {LINK_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleJump(item.id)}
                  className={`interactive-node px-2.5 py-1.5 mono text-[11px] tracking-wider transition-all duration-200 border cursor-pointer ${
                    isActive
                      ? 'text-cyan-300 bg-violet-500/15 border-violet-400/50 shadow-[0_0_12px_rgba(139,92,246,0.2)]'
                      : 'text-gray-400 border-transparent hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </nav>

          {/* Right Status + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden xl:flex items-center gap-2 mono text-[10px] text-gray-400 tracking-wider border border-white/10 bg-white/[0.02] px-2.5 py-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>MITS · M&C</span>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden interactive-node p-2 border border-white/15 text-gray-200 hover:border-violet-400/60 hover:text-white transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Scroll progress bar anchored to header bottom */}
        <div
          className="h-[2px] bg-gradient-to-r from-violet-500 via-cyan-400 to-violet-500 transition-[width] duration-75"
          style={{ width: `${progress * 100}%` }}
        />

        {/* Mobile / Tablet Dropdown Menu */}
        {mobileOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="lg:hidden bg-[#060709]/95 backdrop-blur-xl border-b border-white/10 px-5 py-4"
          >
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {NAV_SECTIONS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleJump(item.id)}
                    className={`interactive-node flex items-center gap-2 px-3 py-2.5 text-left mono text-xs border transition-colors cursor-pointer ${
                      isActive
                        ? 'text-cyan-300 bg-violet-500/15 border-violet-400/50'
                        : 'text-gray-300 bg-white/[0.02] border-white/10 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    <span className="text-[10px] text-violet-400">{item.label}</span>
                    <span>{item.name}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
