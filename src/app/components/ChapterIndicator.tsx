import { useEffect, useState } from 'react';

interface ChapterIndicatorProps {
  chapters: { id: string; title: string }[];
}

export function ChapterIndicator({ chapters }: ChapterIndicatorProps) {
  const [activeChapter, setActiveChapter] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 2;
      
      const chapterElements = chapters.map(chapter => 
        document.getElementById(chapter.id)
      );

      for (let i = chapterElements.length - 1; i >= 0; i--) {
        const element = chapterElements[i];
        if (element && element.offsetTop <= scrollPosition) {
          setActiveChapter(i);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [chapters]);

  const scrollToChapter = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className="fixed left-8 top-1/2 -translate-y-1/2 z-40 hidden lg:block">
      <div className="flex flex-col gap-4">
        {chapters.map((chapter, index) => (
          <button
            key={chapter.id}
            onClick={() => scrollToChapter(chapter.id)}
            className="group flex items-center gap-3"
            aria-label={`Go to ${chapter.title}`}
          >
            <div 
              className={`w-3 h-3 rounded-full border-2 transition-all duration-300 ${
                index === activeChapter 
                  ? 'bg-indigo-500 border-indigo-500 scale-125' 
                  : 'bg-transparent border-zinc-600 hover:border-zinc-400'
              }`}
            />
            <span 
              className={`text-sm whitespace-nowrap transition-all duration-300 ${
                index === activeChapter 
                  ? 'opacity-100 translate-x-0 text-indigo-400' 
                  : 'opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 text-zinc-400'
              }`}
            >
              {chapter.title}
            </span>
          </button>
        ))}
      </div>
    </nav>
  );
}
