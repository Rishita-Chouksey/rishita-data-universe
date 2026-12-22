import { useState, useEffect } from 'react';

export const NAV_SECTIONS = [
  { id: 'hero', label: '00', name: 'HOME', fullLabel: '00 UNIVERSE' },
  { id: 'origin', label: '01', name: 'ORIGIN', fullLabel: '01 ORIGIN' },
  { id: 'data', label: '02', name: 'SKILLS', fullLabel: '02 DATA FIELD' },
  { id: 'milestones', label: '03', name: 'MILESTONES', fullLabel: '03 MILESTONES' },
  { id: 'projects', label: '04', name: 'PROJECTS', fullLabel: '04 PROJECTS' },
  { id: 'experience', label: '05', name: 'EXPERIENCE', fullLabel: '05 EXPERIENCE' },
  { id: 'community', label: '06', name: 'NETWORK', fullLabel: '06 NETWORK' },
  { id: 'proof', label: '07', name: 'PROOF', fullLabel: '07 PROOF' },
  { id: 'next', label: '08', name: 'CONTACT', fullLabel: '08 NEXT' }
];

export function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState('hero');
  const [activeSection, setActiveSection] = useState('00 UNIVERSE');

  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const current = window.scrollY;
      const pct = total > 0 ? Math.min(1, Math.max(0, current / total)) : 0;
      setProgress(pct);

      for (let i = NAV_SECTIONS.length - 1; i >= 0; i--) {
        const section = NAV_SECTIONS[i];
        const el = document.getElementById(section.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.45) {
            setActiveId(section.id);
            setActiveSection(section.fullLabel);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return { progress, activeId, activeSection };
}
