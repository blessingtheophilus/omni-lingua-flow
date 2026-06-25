import React from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from './ui/card';
import { useDataLedger } from '../context/DataLedgerContext';
import { 
  TrendingUp, 
  BookOpen, 
  MessageCircle, 
  Headphones, 
  PenTool,
  Sparkles,
  ArrowUpRight,
  Zap
} from 'lucide-react';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';

export const Dashboard: React.FC = () => {
  const { skills, vocabulary, bookmarks } = useDataLedger();

  const stats = [
    { label: 'Reading', value: skills.reading, icon: <BookOpen className="text-blue-500" />, color: 'bg-blue-500' },
    { label: 'Listening', value: skills.listening, icon: <Headphones className="text-green-500" />, color: 'bg-green-500' },
    { label: 'Writing', value: skills.writing, icon: <PenTool className="text-orange-500" />, color: 'bg-orange-500' },
    { label: 'Speaking', value: skills.speaking, icon: <MessageCircle className="text-purple-500" />, color: 'bg-purple-500' },
  ];

  const avatars = [
    { name: 'Habesha Kemis', image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/ef6987fb-a7dd-4d43-b10a-9f1cc3771acd/habesha-culture-avatar-a3de46d4-1782396707121.webp', desc: 'Amharic Specialist' },
    { name: 'Kanga Traditional', image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/ef6987fb-a7dd-4d43-b10a-9f1cc3771acd/swahili-culture-avatar-1c98fe09-1782396706490.webp', desc: 'Swahili Expert' }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Welcome back, Immersionist</h2>
          <p className="text-muted-foreground mt-1">Your cultural bridge is ready. Today's target: Amharic Slang.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <TrendingUp size={16} />
            Weekly Report
          </Button>
          <Button className="gap-2">
            <Zap size={16} />
            Quick Start
          </Button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="border-none shadow-lg bg-card/60 backdrop-blur-sm">
            <CardContent className="pt-6">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-background rounded-lg shadow-sm">{stat.icon}</div>
                <span className="text-xs font-bold text-muted-foreground flex items-center gap-1">
                  +12% <ArrowUpRight size={12} />
                </span>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.value}%</p>
                <Progress value={stat.value} className="h-1 mt-2" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="border-none shadow-lg bg-primary/5 border border-primary/10">
          <CardContent className="pt-6 flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
              <Sparkles size={24} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">AI Quizzes Mastery</p>
              <p className="text-2xl font-bold">{skills.quizzes_count}</p>
            </div>
            <Badge variant="outline" className="ml-auto bg-background/50">Level Up soon</Badge>
          </CardContent>
        </Card>
        <Card className="border-none shadow-lg bg-secondary/5 border border-secondary/10">
          <CardContent className="pt-6 flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-secondary/20 flex items-center justify-center text-secondary">
              <Zap size={24} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Immersion Sessions</p>
              <p className="text-2xl font-bold">{skills.sessions_count}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-none shadow-lg bg-accent/5 border border-accent/10">
          <CardContent className="pt-6 flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-accent/20 flex items-center justify-center text-accent">
              <BookOpen size={24} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Bookmarked Terms</p>
              <p className="text-2xl font-bold">{bookmarks.length}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-none shadow-lg bg-card/60 backdrop-blur-sm overflow-hidden">
          <CardHeader>
            <CardTitle>AI Cultural Mentors</CardTitle>
            <CardDescription>Practice with high-fidelity avatars of native speakers.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-6 overflow-x-auto pb-4">
              {avatars.map((avatar) => (
                <div key={avatar.name} className="flex-shrink-0 w-48 group">
                  <div className="relative aspect-[3/4] rounded-xl overflow-hidden mb-3">
                    <img 
                      src={avatar.image} 
                      alt={avatar.name} 
                      className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <Button size="sm" className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      Start Session
                    </Button>
                  </div>
                  <h4 className="font-bold text-sm">{avatar.name}</h4>
                  <p className="text-xs text-muted-foreground">{avatar.desc}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-lg bg-card/60 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Recent Vocab</CardTitle>
            <CardDescription>Your personal cultural archive.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {vocabulary.length === 0 ? (
                <p className="text-sm text-muted-foreground italic">No vocabulary saved yet. Start exploring!</p>
              ) : (
                vocabulary.slice(-5).reverse().map((word, i) => (
                  <div key={i} className="p-3 bg-background/50 rounded-lg flex justify-between items-center group">
                    <span className="font-medium text-sm kinetic-text">{word}</span>
                    <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100">
                      <ArrowUpRight size={14} />
                    </Button>
                  </div>
                ))
              )}
              {vocabulary.length > 5 && (
                <Button variant="link" className="w-full text-xs">View all {vocabulary.length} words</Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
