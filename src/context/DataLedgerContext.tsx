import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../integrations/supabase/client';
import { toast } from 'sonner';
import * as SupabaseJS from '@supabase/supabase-js';

interface SkillLevels {
  reading: number;
  listening: number;
  writing: number;
  speaking: number;
  quizzes_count: number;
  sessions_count: number;
}

interface DataLedgerContextType {
  skills: SkillLevels;
  updateSkill: (skill: keyof SkillLevels, amount: number) => void;
  incrementQuizzes: () => void;
  incrementSessions: () => void;
  vocabulary: string[];
  bookmarks: string[];
  addVocabulary: (word: string) => void;
  toggleBookmark: (word: string) => void;
}

const DataLedgerContext = createContext<DataLedgerContextType | undefined>(undefined);

export const DataLedgerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [skills, setSkills] = useState<SkillLevels>(() => {
    const saved = localStorage.getItem('lingua_skills');
    return saved ? JSON.parse(saved) : { reading: 10, listening: 10, writing: 10, speaking: 10, quizzes_count: 0, sessions_count: 0 };
  });

  const [vocabulary, setVocabulary] = useState<string[]>(() => {
    const saved = localStorage.getItem('lingua_vocab');
    return saved ? JSON.parse(saved) : [];
  });

  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    const saved = localStorage.getItem('lingua_bookmarks');
    return saved ? JSON.parse(saved) : [];
  });

  // Error helper for Supabase
  const toastSupabaseError = (error: any, fallback: string) => {
    if (error) {
      const msg = error.message || fallback;
      const details = error.details ? ` — ${error.details}` : '';
      toast.error(`${msg}${details}`);
      return true;
    }
    return false;
  };

  // Initial Fetch from Supabase
  useEffect(() => {
    const fetchData = async () => {
      const { data: skillsData, error: skillsError } = await supabase.from('skills').select('*').maybeSingle();
      if (skillsData) {
        setSkills({
          reading: skillsData.reading,
          listening: skillsData.listening,
          writing: skillsData.writing,
          speaking: skillsData.speaking,
          quizzes_count: skillsData.quizzes_count,
          sessions_count: skillsData.sessions_count,
        });
      }

      const { data: vocabData, error: vocabError } = await supabase.from('vocabulary').select('word, is_bookmarked');
      if (vocabData) {
        setVocabulary(vocabData.map(v => v.word));
        setBookmarks(vocabData.filter(v => v.is_bookmarked).map(v => v.word));
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    localStorage.setItem('lingua_skills', JSON.stringify(skills));
    // Sync to Supabase
    const syncSkills = async () => {
      const { error } = await supabase.from('skills').upsert({
        id: 'user_1', // Using a placeholder ID for local ledger sync
        ...skills,
        updated_at: new Date().toISOString()
      });
      // We don't toast on every background sync to avoid spamming
    };
    syncSkills();
  }, [skills]);

  useEffect(() => {
    localStorage.setItem('lingua_vocab', JSON.stringify(vocabulary));
  }, [vocabulary]);

  useEffect(() => {
    localStorage.setItem('lingua_bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  const updateSkill = (skill: keyof SkillLevels, amount: number) => {
    setSkills(prev => ({
      ...prev,
      [skill]: Math.min(100, Math.max(0, prev[skill] + amount))
    }));
  };

  const incrementQuizzes = () => {
    setSkills(prev => ({ ...prev, quizzes_count: prev.quizzes_count + 1 }));
  };

  const incrementSessions = () => {
    setSkills(prev => ({ ...prev, sessions_count: prev.sessions_count + 1 }));
  };

  const addVocabulary = async (word: string) => {
    if (!vocabulary.includes(word)) {
      setVocabulary(prev => [...prev, word]);
      
      const { error } = await supabase.from('vocabulary').insert({
        word,
        is_bookmarked: false
      });
      if (error) toastSupabaseError(error, 'Could not sync vocabulary.');
    }
  };

  const toggleBookmark = async (word: string) => {
    const isBookmarked = bookmarks.includes(word);
    if (isBookmarked) {
      setBookmarks(prev => prev.filter(w => w !== word));
    } else {
      setBookmarks(prev => [...prev, word]);
    }

    const { error } = await supabase
      .from('vocabulary')
      .update({ is_bookmarked: !isBookmarked })
      .eq('word', word);
    
    if (error) toastSupabaseError(error, 'Could not sync bookmark.');
  };

  return (
    <DataLedgerContext.Provider value={{ 
      skills, 
      updateSkill, 
      incrementQuizzes, 
      incrementSessions, 
      vocabulary, 
      bookmarks, 
      addVocabulary, 
      toggleBookmark 
    }}>
      {children}
    </DataLedgerContext.Provider>
  );
};

export const useDataLedger = () => {
  const context = useContext(DataLedgerContext);
  if (context === undefined) {
    throw new Error('useDataLedger must be used within a DataLedgerProvider');
  }
  return context;
};
