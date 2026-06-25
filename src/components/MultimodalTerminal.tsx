import React, { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Textarea } from './ui/textarea';
import { Button } from './ui/button';
import { 
  FileUp, 
  Image as ImageIcon, 
  Type, 
  Mic, 
  Video, 
  Search, 
  ChevronRight,
  RefreshCw,
  Copy,
  Languages
} from 'lucide-react';
import { useDataLedger } from '../context/DataLedgerContext';
import { toast } from 'sonner';

export const MultimodalTerminal: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [translation, setTranslation] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { updateSkill, addVocabulary } = useDataLedger();

  const handleProcess = () => {
    if (!inputText.trim()) return;
    
    setIsProcessing(true);
    // Simulate AI processing
    setTimeout(() => {
      setTranslation(`ይህ በሊንግዋ ፊክሰር የተተረጎመ ጽሁፍ ነው። (This is a text translated by LinguaFixer.)

Cultural Note: In Amharic, respect is often conveyed through suffix adjustments based on the age or status of the listener.`);
      updateSkill('reading', 2);
      addVocabulary('ቋንቋ');
      toast.success('Translation complete!');
      setIsProcessing(false);
    }, 1500);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setInputText(`[Simulated ${file.type} content extraction]:

This is the content extracted from ${file.name}. It discusses cultural nuances in Amharic dialects.`);
      toast.success(`${file.name} uploaded and processed.`);
    }
  };

  const uploadOptions = [
    { label: 'Image', icon: <ImageIcon size={18} /> },
    { label: 'Audio', icon: <Mic size={18} /> },
    { label: 'Video', icon: <Video size={18} /> },
    { label: 'Document', icon: <FileUp size={18} /> },
  ];

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <header>
        <h2 className="text-3xl font-bold tracking-tight">Multimodal Input Terminal</h2>
        <p className="text-muted-foreground">Upload any media or type text for instant AI cultural translation.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[600px]">
        {/* Input Pane */}
        <Card className="border-none shadow-xl bg-card/80 backdrop-blur-md flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div className="flex items-center gap-2">
              <Type size={18} className="text-primary" />
              <CardTitle className="text-sm font-bold uppercase tracking-wider">Input Engine</CardTitle>
            </div>
            <div className="flex gap-2">
              <input type="file" className="hidden" ref={fileInputRef} onChange={handleFileUpload} />
              {uploadOptions.map((opt) => (
                <Button key={opt.label} variant="outline" size="icon" className="h-8 w-8" title={opt.label} onClick={() => fileInputRef.current?.click()}>
                  {opt.icon}
                </Button>
              ))}
            </div>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col gap-4 p-6">
            <div className="relative flex-1">
              <Textarea 
                placeholder="Paste text, drag files, or start typing..." 
                className="h-full resize-none border-none bg-background/50 focus-visible:ring-1 focus-visible:ring-primary p-4 text-lg"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
              />
              <div className="absolute bottom-4 right-4 flex gap-2">
                <Button 
                  onClick={handleProcess} 
                  disabled={isProcessing || !inputText}
                  className="rounded-full px-6 shadow-lg shadow-primary/20"
                >
                  {isProcessing ? (
                    <RefreshCw className="animate-spin mr-2" size={16} />
                  ) : (
                    <Languages className="mr-2" size={16} />
                  )}
                  {isProcessing ? 'Processing...' : 'Translate'}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Output Pane */}
        <Card className="border-none shadow-xl bg-primary text-primary-foreground flex flex-col overflow-hidden relative">
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <Languages size={200} />
          </div>
          
          <CardHeader className="flex flex-row items-center justify-between pb-2 relative z-10">
            <div className="flex items-center gap-2">
              <RefreshCw size={18} />
              <CardTitle className="text-sm font-bold uppercase tracking-wider">Split-Screen Output</CardTitle>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-white/10 text-white" onClick={() => translation && navigator.clipboard.writeText(translation)}>
                <Copy size={16} />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-white/10 text-white">
                <Search size={16} />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="flex-1 p-6 flex flex-col relative z-10">
            {!translation && !isProcessing && (
              <div className="flex-1 flex flex-col items-center justify-center text-center opacity-60">
                <Languages size={48} className="mb-4" />
                <p>Waiting for input...</p>
                <p className="text-sm mt-2">Translate any dialect instantly.</p>
              </div>
            )}

            {isProcessing && (
              <div className="flex-1 flex flex-col items-center justify-center text-center">
                <div className="relative h-12 w-12 mb-4">
                  <div className="absolute inset-0 border-4 border-white/20 rounded-full" />
                  <div className="absolute inset-0 border-4 border-t-white rounded-full animate-spin" />
                </div>
                <p className="animate-pulse">Decoding Cultural Context...</p>
              </div>
            )}

            {translation && !isProcessing && (
              <div className="flex-1 space-y-6">
                <div className="space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-[0.2em] opacity-70">Interactive Translation</h4>
                  <p className="text-xl leading-relaxed whitespace-pre-wrap font-serif">
                    {translation}
                  </p>
                </div>
                
                <div className="mt-auto space-y-4 pt-6 border-t border-white/20">
                  <h4 className="text-xs font-bold uppercase tracking-[0.2em] opacity-70">Contextual Breakdown</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-white/10 rounded-lg">
                      <p className="text-[10px] font-bold uppercase mb-1">Tone</p>
                      <p className="text-sm font-medium">Formal / Respectful</p>
                    </div>
                    <div className="p-3 bg-white/10 rounded-lg">
                      <p className="text-[10px] font-bold uppercase mb-1">Regionality</p>
                      <p className="text-sm font-medium">Addis Ababa Urban</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
