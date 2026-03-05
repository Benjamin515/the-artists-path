import { ProgressBar } from './components/ProgressBar';
import { ChapterIndicator } from './components/ChapterIndicator';
import { ReducedMotionToggle } from './components/ReducedMotionToggle';
import { StoryChapter } from './components/StoryChapter';
import { CodeBlock } from './components/CodeBlock';
import { AnimatedBrush, AnimatedLightbulb } from './components/AnimatedSVG';
import { Sparkles, Palette, TrendingUp, Users, Heart } from 'lucide-react';

const chapters = [
  { id: 'chapter-1', title: 'The Beginning' },
  { id: 'chapter-2', title: 'The Struggle' },
  { id: 'chapter-3', title: 'The Breakthrough' },
  { id: 'chapter-4', title: 'The Exhibition' },
  { id: 'chapter-5', title: 'The Legacy' },
];

export default function App() {
  return (
    <div className="bg-black text-white min-h-screen">
      <ProgressBar />
      <ChapterIndicator chapters={chapters} />
      <ReducedMotionToggle />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 -z-10"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1765334666990-1bf2ce733864?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc3QlMjBzdHVkaW8lMjBwYWludGluZyUyMGRhcmt8ZW58MXx8fHwxNzcwOTIwOTY0fDA&ixlib=rb-4.1.0&q=80&w=1080)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/70 to-black" />
        </div>
        
        <div className="container mx-auto px-6 text-center z-10">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span className="text-sm font-mono text-indigo-400">An Interactive Journey</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl lg:text-9xl mb-6 bg-gradient-to-r from-white via-indigo-200 to-purple-400 bg-clip-text text-transparent leading-tight">
            The Artist's Path
          </h1>
          
          <p className="text-xl md:text-2xl text-zinc-400 max-w-2xl mx-auto mb-12 leading-relaxed">
            A cinematic narrative exploring the journey from blank canvas to masterpiece.
            Scroll to begin.
          </p>

          <div className="flex flex-col items-center gap-4">
            <div className="w-px h-16 bg-gradient-to-b from-transparent via-indigo-500 to-transparent animate-pulse" />
            <div className="text-sm text-zinc-500 font-mono">Scroll Down</div>
          </div>
        </div>
      </section>

      {/* Chapter 1: The Beginning */}
      <StoryChapter
        id="chapter-1"
        number={1}
        title="The Beginning"
        subtitle="Where every artist's journey starts"
        backgroundImage="https://images.unsplash.com/photo-1764737740462-2a310c7b2c39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHdvcmtzcGFjZSUyMGRlc2slMjBza2V0Y2h8ZW58MXx8fHwxNzcwOTIwOTY0fDA&ixlib=rb-4.1.0&q=80&w=1080"
      >
        <div className="prose prose-invert prose-lg max-w-none">
          <div className="flex items-start gap-4 p-6 bg-zinc-900/40 backdrop-blur-sm border border-zinc-700/30 rounded-lg">
            <Palette className="w-8 h-8 text-indigo-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-2xl mb-3 text-white">The First Stroke</h3>
              <p className="text-zinc-300 leading-relaxed">
                It started with a simple fascination—the way light danced across surfaces, 
                how colors could evoke emotions without words. A blank canvas wasn't 
                intimidating; it was an invitation.
              </p>
            </div>
          </div>

          <AnimatedBrush />

          <CodeBlock 
            language="mindset.js"
            code={`// The artist's first principle
function createArt() {
  const fear = getFear();
  const passion = getPassion();
  
  if (passion > fear) {
    return beginJourney();
  }
  
  // Passion always wins
  return beginJourney();
}`}
          />

          <blockquote className="border-l-4 border-indigo-500 pl-6 py-2 text-zinc-300 italic bg-zinc-900/20 rounded-r">
            "Every artist was first an amateur. The difference is simply starting."
          </blockquote>
        </div>
      </StoryChapter>

      {/* Chapter 2: The Struggle */}
      <StoryChapter
        id="chapter-2"
        number={2}
        title="The Struggle"
        subtitle="Through the valley of doubt"
        backgroundImage="https://images.unsplash.com/photo-1765334666990-1bf2ce733864?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc3QlMjBzdHVkaW8lMjBwYWludGluZyUyMGRhcmt8ZW58MXx8fHwxNzcwOTIwOTY0fDA&ixlib=rb-4.1.0&q=80&w=1080"
        pinned={true}
      >
        <div className="prose prose-invert prose-lg max-w-none">
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="p-6 bg-red-950/20 border border-red-900/30 rounded-lg">
              <h4 className="text-xl mb-2 text-red-400">The Challenges</h4>
              <ul className="space-y-2 text-zinc-300">
                <li>Perfectionism paralysis</li>
                <li>Comparison with masters</li>
                <li>Technical limitations</li>
                <li>Creative blocks</li>
              </ul>
            </div>
            <div className="p-6 bg-green-950/20 border border-green-900/30 rounded-lg">
              <h4 className="text-xl mb-2 text-green-400">The Lessons</h4>
              <ul className="space-y-2 text-zinc-300">
                <li>Progress over perfection</li>
                <li>Finding unique voice</li>
                <li>Practice builds skill</li>
                <li>Embrace the process</li>
              </ul>
            </div>
          </div>

          <CodeBlock 
            language="reality.ts"
            code={`interface ArtistJourney {
  attempts: number;
  failures: number;
  learnings: string[];
  growth: 'exponential';
}

// The hidden truth
const success = (
  talent * 0.1 + 
  practice * 0.5 + 
  persistence * 0.4
);

// Most quit here ↓
console.log("Keep going...");`}
          />

          <p className="text-zinc-300 leading-relaxed text-center mt-8">
            The darkest hour is just before dawn. This is where most stop—but not you.
          </p>
        </div>
      </StoryChapter>

      {/* Chapter 3: The Breakthrough */}
      <StoryChapter
        id="chapter-3"
        number={3}
        title="The Breakthrough"
        subtitle="When it all clicks"
        backgroundImage="https://images.unsplash.com/photo-1594047531069-88a6a3fae66e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMGFic3RyYWN0JTIwcGFpbnQlMjBjYW52YXN8ZW58MXx8fHwxNzcwOTIwOTY1fDA&ixlib=rb-4.1.0&q=80&w=1080"
      >
        <div className="prose prose-invert prose-lg max-w-none">
          <AnimatedLightbulb />

          <div className="text-center mb-8">
            <h3 className="text-3xl mb-4 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              The Moment of Clarity
            </h3>
            <p className="text-zinc-300 leading-relaxed max-w-2xl mx-auto">
              It happened on an ordinary Tuesday. The brush moved differently, 
              the colors mixed perfectly, and suddenly—you weren't thinking anymore. 
              You were creating.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4 my-12">
            {[
              { label: 'Hours Practiced', value: '10,000+' },
              { label: 'Pieces Created', value: '847' },
              { label: 'Style Evolved', value: 'Unique' },
            ].map((stat, i) => (
              <div key={i} className="text-center p-6 bg-gradient-to-br from-indigo-950/40 to-purple-950/40 border border-indigo-700/30 rounded-lg">
                <div className="text-4xl mb-2 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-sm text-zinc-400 font-mono">{stat.label}</div>
              </div>
            ))}
          </div>

          <CodeBlock 
            language="breakthrough.js"
            code={`// When mastery emerges
class Artist {
  constructor() {
    this.technique = 'mastered';
    this.vision = 'clear';
    this.voice = 'authentic';
  }
  
  create() {
    return this.vision
      .express()
      .withConfidence()
      .withoutHesitation();
  }
}`}
          />
        </div>
      </StoryChapter>

      {/* Chapter 4: The Exhibition */}
      <StoryChapter
        id="chapter-4"
        number={4}
        title="The Exhibition"
        subtitle="Sharing your vision with the world"
        backgroundImage="https://images.unsplash.com/photo-1761403692053-4d9a9c0284dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnQlMjBnYWxsZXJ5JTIwZXhoaWJpdGlvbiUyMGxpZ2h0c3xlbnwxfHx8fDE3NzA5MjA5NjV8MA&ixlib=rb-4.1.0&q=80&w=1080"
      >
        <div className="prose prose-invert prose-lg max-w-none">
          <div className="flex items-start gap-4 p-6 bg-zinc-900/40 backdrop-blur-sm border border-zinc-700/30 rounded-lg mb-8">
            <Users className="w-8 h-8 text-purple-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-2xl mb-3 text-white">Opening Night</h3>
              <p className="text-zinc-300 leading-relaxed">
                The gallery lights illuminate your work. Strangers become captivated by 
                pieces you created alone in your studio. Your art is no longer just yours—
                it's a conversation with the world.
              </p>
            </div>
          </div>

          <div className="space-y-4 mb-8">
            {[
              { icon: TrendingUp, text: "Critics praised the 'raw authenticity'" },
              { icon: Users, text: "Collectors showed serious interest" },
              { icon: Heart, text: "Other artists felt inspired" },
            ].map((item, i) => (
              <div 
                key={i}
                className="flex items-center gap-4 p-4 bg-zinc-900/20 border border-zinc-700/20 rounded-lg hover:border-purple-500/30 transition-colors"
              >
                <item.icon className="w-6 h-6 text-purple-400" />
                <span className="text-zinc-300">{item.text}</span>
              </div>
            ))}
          </div>

          <CodeBlock 
            language="impact.ts"
            code={`// The ripple effect
const shareArt = (creation: Artwork) => {
  const viewers = getAudience();
  
  viewers.forEach(person => {
    person.experience(creation);
    person.feel(emotions);
    person.remember(moment);
  });
  
  return 'Impact: Immeasurable';
};`}
          />

          <p className="text-center text-lg text-zinc-300 mt-8 italic">
            "Art is not what you see, but what you make others see." — Edgar Degas
          </p>
        </div>
      </StoryChapter>

      {/* Chapter 5: The Legacy */}
      <StoryChapter
        id="chapter-5"
        number={5}
        title="The Legacy"
        subtitle="The journey continues"
        backgroundImage="https://images.unsplash.com/photo-1764588037085-a78240016f8b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwYXJ0JTIwZGVzaWduJTIwd29ya3NwYWNlfGVufDF8fHx8MTc3MDc5NTk4Mnww&ixlib=rb-4.1.0&q=80&w=1080"
      >
        <div className="prose prose-invert prose-lg max-w-none">
          <div className="text-center mb-12">
            <h3 className="text-3xl mb-4 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              What You Leave Behind
            </h3>
            <p className="text-zinc-300 leading-relaxed max-w-2xl mx-auto text-lg">
              Years from now, someone will discover your work and feel what you felt. 
              They'll be inspired to start their own journey. This is the true magic of art—
              it transcends time, space, and the artist themselves.
            </p>
          </div>

          <div className="p-8 bg-gradient-to-br from-indigo-950/60 to-purple-950/60 border border-indigo-700/30 rounded-xl mb-8">
            <h4 className="text-2xl mb-6 text-center text-white">Your Impact</h4>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h5 className="text-lg mb-3 text-indigo-400">For Yourself</h5>
                <ul className="space-y-2 text-zinc-300">
                  <li>Found your authentic voice</li>
                  <li>Built mastery through dedication</li>
                  <li>Overcame self-doubt</li>
                  <li>Created meaningful work</li>
                </ul>
              </div>
              <div>
                <h5 className="text-lg mb-3 text-purple-400">For Others</h5>
                <ul className="space-y-2 text-zinc-300">
                  <li>Inspired future artists</li>
                  <li>Evoked emotions and thoughts</li>
                  <li>Contributed to culture</li>
                  <li>Left a lasting legacy</li>
                </ul>
              </div>
            </div>
          </div>

          <CodeBlock 
            language="legacy.js"
            code={`// The eternal loop
function artisticLegacy() {
  const yourWork = createWithPassion();
  const inspired = shareWithWorld(yourWork);
  
  inspired.forEach(person => {
    if (person.feelsCalled()) {
      person.startOwnJourney();
      // And the cycle continues...
    }
  });
  
  return '∞'; // Infinity
}

// Your story is just beginning
artisticLegacy();`}
          />

          <div className="mt-16 text-center">
            <p className="text-2xl text-zinc-300 mb-6">
              The canvas is never truly finished.
            </p>
            <p className="text-lg text-zinc-400">
              This is not the end—it's an invitation to begin your own chapter.
            </p>
          </div>
        </div>
      </StoryChapter>

      {/* Footer */}
      <footer className="relative py-16 px-6 text-center border-t border-zinc-800">
        <div className="max-w-2xl mx-auto">
          <h3 className="text-2xl mb-4 text-white">Your Story Awaits</h3>
          <p className="text-zinc-400 mb-8">
            Every scroll through this narrative is a reminder that great journeys 
            are made of small, consistent steps forward.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-zinc-500 font-mono">
            <span>Built for Content Marketers</span>
            <span>•</span>
            <span>Powered by GSAP ScrollTrigger</span>
            <span>•</span>
            <span>Designed for Impact</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
