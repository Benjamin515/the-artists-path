import { useEffect, useRef, ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface StoryChapterProps {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  backgroundImage: string;
  children: ReactNode;
  pinned?: boolean;
}

export function StoryChapter({ 
  id, 
  number, 
  title, 
  subtitle, 
  backgroundImage, 
  children,
  pinned = false 
}: StoryChapterProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const background = backgroundRef.current;
    const content = contentRef.current;
    const titleEl = titleRef.current;

    if (!section || !background || !content || !titleEl) return;

    // Check if reduced motion is enabled
    const prefersReducedMotion = document.documentElement.classList.contains('reduce-motion');
    
    if (prefersReducedMotion) {
      // Simple fade-in without complex animations
      gsap.set([titleEl, content], { opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      // Parallax background effect
      gsap.to(background, {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });

      // Title reveal animation
      gsap.fromTo(
        titleEl,
        { 
          opacity: 0, 
          y: 100,
          scale: 0.9
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 40%',
            scrub: 1,
          },
        }
      );

      // Content reveal animation
      const contentChildren = content.children;
      gsap.fromTo(
        contentChildren,
        { 
          opacity: 0, 
          y: 60,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: content,
            start: 'top 70%',
            end: 'top 40%',
            scrub: 1,
          },
        }
      );

      // Optional pinning effect
      if (pinned) {
        ScrollTrigger.create({
          trigger: section,
          start: 'top top',
          end: '+=100%',
          pin: true,
          pinSpacing: true,
        });
      }
    }, section);

    return () => ctx.revert();
  }, [pinned]);

  return (
    <section
      id={id}
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-labelledby={`${id}-title`}
    >
      {/* Parallax Background */}
      <div 
        ref={backgroundRef}
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transform: 'translateY(-10%)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/90" />
      </div>

      {/* Content Container */}
      <div className="container mx-auto px-6 lg:px-16 py-24 max-w-4xl">
        {/* Chapter Title */}
        <div ref={titleRef} className="mb-16 text-center">
          <div className="inline-block mb-4">
            <span className="text-sm font-mono text-indigo-400 bg-indigo-500/10 px-4 py-2 rounded-full border border-indigo-500/20">
              Chapter {number}
            </span>
          </div>
          <h2 
            id={`${id}-title`}
            className="text-5xl md:text-7xl mb-4 bg-gradient-to-r from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent"
          >
            {title}
          </h2>
          <p className="text-xl md:text-2xl text-zinc-400 font-light">
            {subtitle}
          </p>
        </div>

        {/* Chapter Content */}
        <div ref={contentRef} className="space-y-8">
          {children}
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none" />
    </section>
  );
}
