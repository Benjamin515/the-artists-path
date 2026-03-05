import { useState, useEffect } from 'react';
import { Accessibility } from 'lucide-react';

export function ReducedMotionToggle() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    // Check system preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      document.documentElement.classList.add('reduce-motion');
    } else {
      document.documentElement.classList.remove('reduce-motion');
    }
  }, [reducedMotion]);

  const toggleMotion = () => {
    setReducedMotion(!reducedMotion);
  };

  return (
    <button
      onClick={toggleMotion}
      className="fixed top-8 right-8 p-3 bg-zinc-800/90 hover:bg-zinc-700/90 text-white rounded-lg shadow-lg backdrop-blur-sm transition-all duration-300 z-50 group"
      aria-label={reducedMotion ? 'Enable animations' : 'Reduce motion'}
      title={reducedMotion ? 'Enable animations' : 'Reduce motion'}
    >
      <Accessibility className={`w-5 h-5 transition-colors ${reducedMotion ? 'text-indigo-400' : 'text-white'}`} />
    </button>
  );
}
