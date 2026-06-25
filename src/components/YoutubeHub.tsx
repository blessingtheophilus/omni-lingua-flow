import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { 
  Youtube, 
  Search, 
  BookMarked, 
  MessageSquare,
  Play,
  Pause,
  SkipForward,
  ChevronUp,
  Settings,
  X
} from 'lucide-react';
import { useDataLedger } from '../context/DataLedgerContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

export const YoutubeHub: React.FC = () => {
  const [videoUrl, setVideoUrl] = useState('https://www.youtube.com/embed/dQw4w9WgXcQ');
  const [showVocab, setShowVocab] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const { updateSkill, addVocabulary, toggleBookmark, bookmarks } = useDataLedger();
  const navigate = useNavigate();

  const handleWordClick = (word: string) => {
    setIsPlaying(false);
    setShowVocab(word);
    addVocabulary(word);
  };

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const val = e.currentTarget.value;
      if (val.includes('youtube.com') || val.includes('youtu.be')) {
        const videoId = val.split('v=')[1]?.split('&')[0] || val.split('/').pop();
        setVideoUrl(`https://www.youtube.com/embed/${videoId}`);
        toast.success('Video loaded!');
      } else {
        toast.info('Searching cultural archives...');
      }
    }
  };

  const currentSubtitle = {
    original: ["Mimi", "nimefurahi", "kukuona", "leo"],
    translated: "I am happy to see you today"
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">AI-Powered YouTube Hub</h2>
          <p className="text-muted-foreground">Dual-sync subtitles for deep cultural immersion.</p>
        </div>
        <div className="flex w-full md:w-auto gap-2">
          <div className="relative flex-1 md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
            <Input 
              placeholder="Paste YouTube link or search..." 
              className="pl-10 bg-card/50"
              onKeyDown={handleSearch}
            />
          </div>
          <Button 
            variant={bookmarks.includes(videoUrl) ? "default" : "outline"} 
            size="icon"
            onClick={() => {
              toggleBookmark(videoUrl);
              toast.success(bookmarks.includes(videoUrl) ? 'Removed from bookmarks' : 'Added to bookmarks');
            }}
          >
            <BookMarked size={18} />
          </Button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Video Player */}
        <div className="lg:col-span-3 space-y-4">
          <Card className="border-none shadow-2xl overflow-hidden bg-black aspect-video relative group">
            <iframe
              className="w-full h-full"
              src={videoUrl}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
            
            {/* Subtitle Overlay */}
            <div className="absolute bottom-16 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent flex flex-col items-center gap-4 transition-transform duration-300 group-hover:-translate-y-2">
              <div className="flex gap-2 flex-wrap justify-center">
                {currentSubtitle.original.map((word, i) => (
                  <button
                    key={i}
                    onClick={() => handleWordClick(word)}
                    className="text-2xl md:text-3xl font-bold text-white hover:text-primary transition-colors cursor-pointer bg-black/40 px-3 py-1 rounded border border-white/10 hover:border-primary/50"
                  >
                    {word}
                  </button>
                ))}
              </div>
              <p className="text-lg md:text-xl text-primary font-medium tracking-wide">
                {currentSubtitle.translated}
              </p>
            </div>

            {/* Custom Controls */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button size="icon" variant="ghost" className="text-white hover:bg-white/10" onClick={() => setIsPlaying(!isPlaying)}>
                {isPlaying ? <Pause size={20} /> : <Play size={20} />}
              </Button>
              <div className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden">
                <div className="h-full bg-primary w-1/3" />
              </div>
              <span className="text-[10px] font-mono text-white">01:42 / 04:30</span>
            </div>
          </Card>

          <div className="flex gap-4">
            <Card className="flex-1 border-none bg-card/60 backdrop-blur-md p-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">L</div>
                <div>
                  <h4 className="font-bold text-sm">Lingua Insights</h4>
                  <p className="text-xs text-muted-foreground">"Mimi" means "I" or "Me". Used frequently in casual speech.</p>
                </div>
              </div>
            </Card>
            <Card className="flex-1 border-none bg-card/60 backdrop-blur-md p-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground font-bold">C</div>
                <div>
                  <h4 className="font-bold text-sm">Cultural Context</h4>
                  <p className="text-xs text-muted-foreground">Common greeting in East Africa. Focus on the tone of "leo".</p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Sidebar Tools */}
        <div className="space-y-6">
          <Card className="border-none shadow-lg bg-card/60 backdrop-blur-md">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-bold uppercase tracking-widest">Active Word</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {showVocab ? (
                <div className="space-y-4 animate-in fade-in zoom-in-95 duration-300">
                  <div className="p-4 bg-primary text-primary-foreground rounded-xl text-center">
                    <h3 className="text-2xl font-bold">{showVocab}</h3>
                    <p className="text-xs opacity-70">Swahili • Noun</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs font-bold uppercase text-muted-foreground">Definition</p>
                    <p className="text-sm">Formal reference to self, expressing identity or possession.</p>
                  </div>
                  <Button className="w-full" variant="outline" size="sm" onClick={() => navigate('/tutor')}>
                    Open in AI Tutor
                  </Button>
                </div>
              ) : (
                <div className="text-center py-12 opacity-40">
                  <MessageSquare size={32} className="mx-auto mb-2" />
                  <p className="text-xs">Tap a word in the video to analyze.</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg bg-card/60 backdrop-blur-md">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-bold uppercase tracking-widest">Recommended</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-border/50">
                {[
                  { title: "Swahili Cooking 101", views: "12K", img: "https://images.unsplash.com/photo-1547517023-7ca0c162f816?auto=format&fit=crop&q=80&w=200" },
                  { title: "Habesha Wedding Songs", views: "45K", img: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&q=80&w=200" },
                  { title: "Nairobi City Slang", views: "8K", img: "https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?auto=format&fit=crop&q=80&w=200" }
                ].map((vid, i) => (
                  <div key={i} className="flex gap-3 p-3 hover:bg-accent transition-colors cursor-pointer group" onClick={() => setVideoUrl('https://www.youtube.com/embed/dQw4w9WgXcQ')}>
                    <div className="w-20 aspect-video rounded-md overflow-hidden flex-shrink-0">
                      <img src={vid.img} alt={vid.title} className="object-cover w-full h-full" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h5 className="text-xs font-bold truncate group-hover:text-primary transition-colors">{vid.title}</h5>
                      <p className="text-[10px] text-muted-foreground mt-1">{vid.views} students immersed</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
