import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { 
  Mic, 
  MicOff, 
  Volume2, 
  Globe, 
  Settings,
  History,
  Trash2,
  Waves
} from 'lucide-react';
import { useDataLedger } from '../context/DataLedgerContext';
import { toast } from 'sonner';

interface Caption {
  original: string;
  translated: string;
  timestamp: string;
}

export const LiveInterpreter: React.FC = () => {
  const [isListening, setIsListening] = useState(false);
  const [captions, setCaptions] = useState<Caption[]>([]);
  const [history, setHistory] = useState<Caption[][]>([]);
  const { updateSkill, addVocabulary } = useDataLedger();
  const scrollRef = useRef<HTMLDivElement>(null);

  const mockCaptions = [
    { original: "Habari gani rafiki yangu?", translated: "How are you my friend?" },
    { original: "Ninakula chakula kitamu leo.", translated: "I am eating delicious food today." },
    { original: "Soko la hapa lina matunda mengi.", translated: "The local market has many fruits." },
    { original: "Asante sana kwa msaada wako.", translated: "Thank you very much for your help." },
  ];

  useEffect(() => {
    if (isListening) {
      const interval = setInterval(() => {
        const nextCaption = mockCaptions[captions.length % mockCaptions.length];
        setCaptions(prev => [...prev, { 
          ...nextCaption, 
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) 
        }]);
        updateSkill('listening', 1);
        updateSkill('speaking', 0.5);
        
        // Add vocabulary from the mock caption
        const words = nextCaption.original.split(' ');
        addVocabulary(words[Math.floor(Math.random() * words.length)]);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [isListening, captions.length]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [captions]);

  const toggleListening = () => {
    if (isListening) {
      setIsListening(false);
      if (captions.length > 0) {
        setHistory(prev => [captions, ...prev]);
        toast.success('Interpretation session saved to history.');
      }
    } else {
      setIsListening(true);
      toast.info('Listening for Swahili audio...');
    }
  };

  return (
    <div className="space-y-6 animate-in zoom-in-95 duration-500">
      <header className="flex justify-between items-start">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">The Live Pocket Interpreter</h2>
          <p className="text-muted-foreground">Continuous real-time speech-to-speech translation engine.</p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="icon" 
            onClick={() => {
              if (history.length > 0) {
                setCaptions(history[0]);
                toast.info('Loaded last session from history.');
              } else {
                toast.error('No history found.');
              }
            }}
          >
            <History size={18} />
          </Button>
          <Button variant="outline" size="icon" onClick={() => setCaptions([])}>
            <Trash2 size={18} />
          </Button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[550px]">
        {/* Controls & Status */}
        <Card className="border-none shadow-xl bg-card/60 backdrop-blur-md flex flex-col items-center justify-center p-8">
          <div className="relative mb-8">
            <div className={`absolute -inset-4 rounded-full bg-primary/20 animate-ping ${isListening ? 'opacity-100' : 'opacity-0'}`} />
            <div className={`absolute -inset-8 rounded-full bg-primary/10 animate-ping delay-150 ${isListening ? 'opacity-100' : 'opacity-0'}`} />
            <Button 
              size="icon" 
              className={`h-24 w-24 rounded-full shadow-2xl transition-all duration-300 ${isListening ? 'bg-destructive hover:bg-destructive/90' : 'bg-primary hover:bg-primary/90'}`}
              onClick={toggleListening}
            >
              {isListening ? <MicOff size={32} /> : <Mic size={32} />}
            </Button>
          </div>
          
          <div className="text-center space-y-2">
            <h3 className="text-xl font-bold">{isListening ? 'LISTENING' : 'TAP TO START'}</h3>
            <p className="text-sm text-muted-foreground">
              {isListening ? 'Swahili (Kenya) → English (UK)' : 'Ready for immersion'}
            </p>
          </div>

          <div className="w-full mt-12 space-y-4">
            <div className="flex items-center justify-between text-xs font-bold text-muted-foreground uppercase tracking-wider">
              <span>Voice Over</span>
              <Volume2 size={14} className="text-primary" />
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div className={`h-full bg-primary transition-all duration-300 ${isListening ? 'w-full animate-pulse' : 'w-0'}`} />
            </div>
            <div className="flex justify-between items-center text-[10px] text-muted-foreground">
              <span>NATURAL SYNTHESIS</span>
              <span>120MS LATENCY</span>
            </div>
          </div>
        </Card>

        {/* Captions Feed */}
        <Card className="lg:col-span-2 border-none shadow-xl bg-card/40 backdrop-blur-md flex flex-col overflow-hidden">
          <CardHeader className="border-b bg-card/20 backdrop-blur-sm py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Waves size={18} className="text-primary" />
                <CardTitle className="text-sm font-bold uppercase tracking-widest">Scrolling Captions</CardTitle>
              </div>
              <div className="flex items-center gap-4 text-[10px] font-bold text-muted-foreground">
                <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-green-500" /> SWAHILI</span>
                <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-blue-500" /> ENGLISH</span>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex-1 overflow-auto p-0 scroll-smooth" ref={scrollRef}>
            {captions.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-muted-foreground opacity-50 p-12">
                <Globe size={48} className="mb-4" />
                <p className="font-medium">Voice signatures will appear here.</p>
                <p className="text-xs mt-1 italic">LinguaFixer bridges the gap in real-time.</p>
              </div>
            ) : (
              <div className="divide-y divide-border/50">
                {captions.map((caption, i) => (
                  <div key={i} className="p-6 space-y-3 group hover:bg-white/10 transition-colors animate-in slide-in-from-right-2 duration-300">
                    <div className="flex justify-between items-start">
                      <p className="text-lg font-medium text-foreground">{caption.original}</p>
                      <span className="text-[10px] font-mono text-muted-foreground bg-muted px-1.5 py-0.5 rounded">{caption.timestamp}</span>
                    </div>
                    <p className="text-primary font-semibold text-base flex items-center gap-2">
                      <Volume2 size={14} className="opacity-50" />
                      {caption.translated}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
          <div className="p-4 border-t bg-card/20 text-center">
            <p className="text-[10px] font-bold text-muted-foreground uppercase">End of stream — {history.length} sessions in archive</p>
          </div>
        </Card>
      </div>
    </div>
  );
};
