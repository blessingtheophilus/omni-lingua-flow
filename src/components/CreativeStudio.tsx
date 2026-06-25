import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { 
  Music, 
  Play, 
  Pause, 
  SkipForward, 
  Volume2, 
  Disc,
  ListMusic,
  Share2,
  Mic2,
  Zap
} from 'lucide-react';
import { useDataLedger } from '../context/DataLedgerContext';
import { toast } from 'sonner';

export const CreativeStudio: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeLoop, setActiveLoop] = useState('Afrobeats Gold');
  const [progress, setProgress] = useState(0);
  const { vocabulary, incrementSessions } = useDataLedger();
  const progressRef = useRef<number>(0);

  const loops = [
    { name: 'Afrobeats Gold', tempo: '105 BPM', mood: 'Vibrant' },
    { name: 'Amapiano Pulse', tempo: '113 BPM', mood: 'Groovy' },
    { name: 'Highlife Essence', tempo: '95 BPM', mood: 'Nostalgic' },
    { name: 'Genge Vibes', tempo: '100 BPM', mood: 'Street' },
  ];

  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      incrementSessions();
      interval = setInterval(() => {
        setProgress(prev => {
          const next = (prev + 0.5) % 100;
          progressRef.current = next;
          return next;
        });
      }, 50);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const lyrics = [
    "I'm walking through the market,",
    "Feeling the African beat,",
    "Learning every single word,",
    "From the people in the street.",
    "Habari gani rafiki,",
    "Ninakupenda sana,",
    "The rhythm takes me higher,",
    "All the way to savanna."
  ];

  const activeLyricIndex = Math.floor((progress / 100) * lyrics.length);

  return (
    <div className="space-y-8 animate-in slide-in-from-top-4 duration-700">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Rhythmic Creative Studio</h2>
          <p className="text-muted-foreground">Gamified vocabulary synthesis through regional rhythm.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2" onClick={() => toast.info('Exporting track in Amapiano format...')}>
            <Share2 size={16} />
            Export Track
          </Button>
          <Button className="gap-2" onClick={() => toast.success('Recording started. Sing your vocabulary!')}>
            <Mic2 size={16} />
            Record Vocals
          </Button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Kinetic Typography Canvas */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-none shadow-2xl bg-zinc-900 h-[450px] overflow-hidden relative group">
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-primary via-secondary to-blue-500 rounded-full blur-[100px] animate-pulse" />
            </div>

            <div className="relative h-full flex flex-col items-center justify-center p-12 text-center">
              <div className="space-y-8">
                {lyrics.map((line, i) => (
                  <p 
                    key={i}
                    className={`text-4xl md:text-5xl font-black uppercase tracking-tighter transition-all duration-300 transform ${
                      activeLyricIndex === i 
                        ? 'text-white scale-110 opacity-100 filter drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]' 
                        : 'text-white/20 scale-95 opacity-50'
                    } ${activeLyricIndex === i ? 'animate-bounce-subtle' : ''}`}
                  >
                    {line}
                  </p>
                ))}
              </div>

              {/* Kinetic Vocabulary Rain */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {vocabulary.slice(0, 10).map((word, i) => (
                  <div 
                    key={i} 
                    className="absolute text-primary/20 font-bold whitespace-nowrap animate-float"
                    style={{
                      left: `${(i * 15) % 90}%`,
                      top: `${(i * 20) % 90}%`,
                      fontSize: `${Math.random() * 20 + 20}px`,
                      animationDelay: `${i * 0.5}s`,
                      animationDuration: `${Math.random() * 5 + 5}s`
                    }}
                  >
                    {word}
                  </div>
                ))}
              </div>
            </div>

            {/* Studio Controls */}
            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black to-transparent">
              <div className="flex items-center gap-6">
                <Button 
                  size="icon" 
                  className="h-16 w-16 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-2xl"
                  onClick={() => setIsPlaying(!isPlaying)}
                >
                  {isPlaying ? <Pause size={32} /> : <Play size={32} />}
                </Button>
                
                <div className="flex-1 space-y-2">
                  <div className="flex justify-between items-center text-xs font-bold text-white uppercase tracking-widest">
                    <span>{activeLoop}</span>
                    <span className="text-primary">{loops.find(l => l.name === activeLoop)?.tempo}</span>
                  </div>
                  <div className="h-1.5 bg-white/20 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-primary transition-all duration-100 ease-linear" 
                      style={{ width: `${progress}%` }} 
                    />
                  </div>
                </div>

                <div className="flex items-center gap-4 text-white">
                  <Volume2 size={20} className="opacity-60" />
                  <SkipForward size={20} className="opacity-60 hover:opacity-100 cursor-pointer" />
                </div>
              </div>
            </div>
          </Card>

          <div className="flex gap-4">
             <Card className="flex-1 border-none bg-card/60 backdrop-blur-md p-4">
               <div className="flex items-center gap-3">
                 <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                   <Zap size={20} />
                 </div>
                 <div>
                   <h4 className="font-bold text-sm">Tempo Lock</h4>
                   <p className="text-xs text-muted-foreground">Typography syncs with beat transients.</p>
                 </div>
               </div>
             </Card>
             <Card className="flex-1 border-none bg-card/60 backdrop-blur-md p-4">
               <div className="flex items-center gap-3">
                 <div className="h-10 w-10 rounded-full bg-secondary/20 flex items-center justify-center text-secondary">
                   <Disc size={20} />
                 </div>
                 <div>
                   <h4 className="font-bold text-sm">Vocal Mixing</h4>
                   <p className="text-xs text-muted-foreground">Auto-tune optimized for tonal languages.</p>
                 </div>
               </div>
             </Card>
          </div>
        </div>

        {/* Loop Selector */}
        <div className="space-y-6">
          <Card className="border-none shadow-lg bg-card/60 backdrop-blur-md">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-bold uppercase tracking-widest">Sound Archives</CardTitle>
              <CardDescription>Select a regional audio signature.</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-border/50">
                {loops.map((loop) => (
                  <button
                    key={loop.name}
                    onClick={() => setActiveLoop(loop.name)}
                    className={`w-full flex items-center justify-between p-4 transition-colors hover:bg-accent ${activeLoop === loop.name ? 'bg-primary/5 border-l-4 border-primary' : ''}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${activeLoop === loop.name ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                        <Music size={18} />
                      </div>
                      <div className="text-left">
                        <h5 className="text-sm font-bold">{loop.name}</h5>
                        <p className="text-[10px] text-muted-foreground uppercase">{loop.mood}</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono opacity-50">{loop.tempo}</span>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg bg-primary text-primary-foreground p-6 overflow-hidden relative">
            <div className="absolute top-0 right-0 p-4 opacity-10 rotate-12">
              <Zap size={100} />
            </div>
            <div className="relative z-10">
              <h4 className="font-bold text-lg mb-2">Lyric Generator</h4>
              <p className="text-xs opacity-80 mb-4">Using 12 words from your personal ledger to create a custom rhythmic immersion track.</p>
              <Button variant="secondary" className="w-full font-bold" onClick={() => toast.success('Lyrics regenerated using your latest vocabulary!')}>REGENERATE LYRICS</Button>
            </div>
          </Card>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0% { transform: translateY(0px) rotate(0deg); opacity: 0; }
          10% { opacity: 0.5; }
          90% { opacity: 0.5; }
          100% { transform: translateY(-300px) rotate(20deg); opacity: 0; }
        }
        .animate-float {
          animation: float linear infinite;
        }
        @keyframes bounce-subtle {
          0%, 100% { transform: scale(1.1); }
          50% { transform: scale(1.15); }
        }
        .animate-bounce-subtle {
          animation: bounce-subtle 0.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};
