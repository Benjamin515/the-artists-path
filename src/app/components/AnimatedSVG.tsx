import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function AnimatedBrush() {
  const pathRef = useRef<SVGPathElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const path = pathRef.current;
    const container = containerRef.current;
    if (!path || !container) return;

    const prefersReducedMotion = document.documentElement.classList.contains('reduce-motion');
    if (prefersReducedMotion) return;

    const length = path.getTotalLength();
    
    gsap.set(path, {
      strokeDasharray: length,
      strokeDashoffset: length,
    });

    gsap.to(path, {
      strokeDashoffset: 0,
      duration: 2,
      ease: 'power2.inOut',
      scrollTrigger: {
        trigger: container,
        start: 'top 70%',
        end: 'top 30%',
        scrub: 1,
      },
    });
  }, []);

  return (
    <div ref={containerRef} className="w-full max-w-md mx-auto my-12">
      <svg 
        viewBox="0 0 200 200" 
        className="w-full h-auto"
        aria-hidden="true"
      >
        <path
          ref={pathRef}
          d="M 20 100 Q 60 20, 100 100 T 180 100"
          fill="none"
          stroke="url(#gradient)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="50%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

export function AnimatedLightbulb() {
  const bulbRef = useRef<SVGCircleElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bulb = bulbRef.current;
    const container = containerRef.current;
    if (!bulb || !container) return;

    const prefersReducedMotion = document.documentElement.classList.contains('reduce-motion');
    if (prefersReducedMotion) {
      gsap.set(bulb, { opacity: 1 });
      return;
    }

    gsap.fromTo(
      bulb,
      { opacity: 0.2, scale: 0.8 },
      {
        opacity: 1,
        scale: 1,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut',
        scrollTrigger: {
          trigger: container,
          start: 'top 70%',
          end: 'bottom 30%',
          toggleActions: 'play pause play pause',
        },
      }
    );
  }, []);

  return (
    <div ref={containerRef} className="w-24 h-24 mx-auto my-8">
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <circle
          ref={bulbRef}
          cx="50"
          cy="50"
          r="30"
          fill="url(#bulbGradient)"
          filter="url(#glow)"
        />
        <defs>
          <radialGradient id="bulbGradient">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#f59e0b" />
          </radialGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
      </svg>
    </div>
  );
}
