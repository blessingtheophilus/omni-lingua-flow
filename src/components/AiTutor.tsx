import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { 
  Sparkles, 
  ChevronRight, 
  MessageSquare, 
  Store, 
  Plane, 
  Users,
  Lightbulb,
  CheckCircle2,
  XCircle,
  Brain
} from 'lucide-react';
import { useDataLedger } from '../context/DataLedgerContext';
import { toast } from 'sonner';

export const AiTutor: React.FC = () => {
  const [selectedWord, setSelectedWord] = useState('Ninakupenda');
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const { vocabulary, incrementQuizzes, updateSkill } = useDataLedger();

  const contexts = [
    { 
      type: 'Everyday Social', 
      icon: <Users className="text-blue-500" />, 
      usage: 'Hujambo! Ninakupenda sana rafiki yangu.', 
      note: 'Commonly used with family and close friends.' 
    },
    { 
      type: 'Marketplace', 
      icon: <Store className="text-orange-500" />, 
      usage: 'Ninakupenda huduma yako, nitakuja tena.', 
      note: 'Used to express appreciation for high-quality service.' 
    },
    { 
      type: 'Travel', 
      icon: <Plane className="text-green-500" />, 
      usage: 'Ninakupenda mji huu wa Nairobi!', 
      note: 'Perfect for expressing admiration for destinations.' 
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <header className="flex justify-between items-start">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 rounded-full overflow-hidden border-2 border-primary shadow-lg shadow-primary/20">
            <img src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/ef6987fb-a7dd-4d43-b10a-9f1cc3771acd/swahili-culture-avatar-1c98fe09-1782396706490.webp" alt="Tutor" className="w-full h-full object-cover" />
          </div>
          <div>
            <h2 className="text-3xl font-bold tracking-tight">The Empathetic AI Tutor</h2>
            <p className="text-muted-foreground flex items-center gap-2">
              <Sparkles size={16} className="text-primary" />
              Connected to your personal vocabulary ledger.
            </p>
          </div>
        </div>
        <Button variant="outline" className="gap-2">
          <Brain size={16} />
          Full Skill Profile
        </Button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Analysis */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-none shadow-2xl bg-card/60 backdrop-blur-md overflow-hidden relative">
            <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
              <Brain size={160} />
            </div>
            <CardHeader className="border-b bg-card/20 pb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary">Syntax Breakdown</span>
                <span className="text-xs font-medium text-muted-foreground">Difficulty: Beginner</span>
              </div>
              <CardTitle className="text-4xl font-serif text-primary italic">"{selectedWord}"</CardTitle>
              <p className="text-lg font-medium mt-2">"Ni-na-ku-penda" (I love you)</p>
            </CardHeader>
            <CardContent className="pt-6 space-y-8">
              <div className="space-y-4">
                <h4 className="font-bold flex items-center gap-2">
                  <Lightbulb size={18} className="text-yellow-500" />
                  AI Reasoning
                </h4>
                <div className="p-4 bg-primary/5 rounded-xl border border-primary/10">
                  <p className="leading-relaxed">
                    In Swahili, verbs are highly agglutinative. The prefix <span className="text-primary font-bold">Ni-</span> signifies "I", <span className="text-primary font-bold">na-</span> marks the present tense, and <span className="text-primary font-bold">ku-</span> is the object marker for "you".
                  </p>
                  <p className="mt-2 text-muted-foreground italic">
                    The root <span className="font-bold text-foreground">penda</span> means love or like, forming a single word sentence.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-bold uppercase text-[10px] tracking-widest text-muted-foreground">Triple-Context Matrix</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {contexts.map((ctx) => (
                    <div key={ctx.type} className="p-4 rounded-xl bg-background shadow-sm border border-border/50 space-y-3 group hover:border-primary/50 transition-colors">
                      <div className="flex items-center gap-2">
                        {ctx.icon}
                        <span className="text-xs font-bold">{ctx.type}</span>
                      </div>
                      <p className="text-sm font-medium italic leading-snug group-hover:text-primary transition-colors">"{ctx.usage}"</p>
                      <p className="text-[10px] text-muted-foreground">{ctx.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-2 gap-4">
            <Card className="border-none shadow-lg bg-green-50 dark:bg-green-950/20 p-4 flex items-center gap-4">
              <CheckCircle2 className="text-green-500" size={24} />
              <div>
                <p className="text-[10px] font-bold text-green-600 dark:text-green-400 uppercase">Correct Usage</p>
                <p className="text-sm">"Ninakupenda" is universally safe for friends.</p>
              </div>
            </Card>
            <Card className="border-none shadow-lg bg-red-50 dark:bg-red-950/20 p-4 flex items-center gap-4">
              <XCircle className="text-red-500" size={24} />
              <div>
                <p className="text-[10px] font-bold text-red-600 dark:text-red-400 uppercase">Common Mistake</p>
                <p className="text-sm">Don't say "Nakupenda" in formal business writing.</p>
              </div>
            </Card>
          </div>
        </div>

        {/* Vocabulary Ledger */}
        <div className="space-y-6">
          <Card className="border-none shadow-lg bg-card/60 backdrop-blur-md h-full flex flex-col">
            <CardHeader>
              <CardTitle className="text-sm font-bold uppercase tracking-widest">Target Selection</CardTitle>
              <CardDescription>Words needing analysis.</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 overflow-auto">
              <div className="space-y-2">
                {vocabulary.length === 0 ? (
                  <div className="text-center py-12 opacity-50">
                    <MessageSquare size={32} className="mx-auto mb-2" />
                    <p className="text-xs">No words in your ledger yet.</p>
                  </div>
                ) : (
                  vocabulary.map((word) => (
                    <button
                      key={word}
                      onClick={() => setSelectedWord(word)}
                      className={`w-full text-left p-3 rounded-lg transition-all ${
                        selectedWord === word 
                          ? 'bg-primary text-primary-foreground shadow-lg scale-[1.02]' 
                          : 'hover:bg-accent'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-medium text-sm">{word}</span>
                        <ChevronRight size={14} className={selectedWord === word ? 'opacity-100' : 'opacity-30'} />
                      </div>
                    </button>
                  ))
                )}
              </div>
            </CardContent>
            <div className="p-6 border-t bg-card/20">
              <Button className="w-full gap-2" onClick={() => setIsQuizOpen(true)}>
                <Sparkles size={16} />
                Generate Quiz
              </Button>
            </div>
          </Card>
        </div>
      </div>

      {isQuizOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-lg border-none shadow-2xl">
            <CardHeader>
              <CardTitle>AI Syntax Quiz</CardTitle>
              <CardDescription>Test your knowledge of "{selectedWord}"</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-lg font-medium">Which prefix in "Ni-na-ku-penda" refers to "you"?</p>
              <div className="grid grid-cols-2 gap-3">
                {['Ni-', 'na-', 'ku-', 'penda'].map((choice) => (
                  <Button 
                    key={choice} 
                    variant="outline" 
                    onClick={() => {
                      if (choice === 'ku-') {
                        toast.success('Correct! "ku-" is the object marker for you.');
                        incrementQuizzes();
                        updateSkill('writing', 5);
                      } else {
                        toast.error('Not quite. Try analyzing the syntax breakdown again.');
                      }
                      setIsQuizOpen(false);
                    }}
                  >
                    {choice}
                  </Button>
                ))}
              </div>
              <Button variant="ghost" className="w-full" onClick={() => setIsQuizOpen(false)}>Cancel</Button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};
