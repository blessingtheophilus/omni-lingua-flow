import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { DataLedgerProvider } from './context/DataLedgerContext';
import { AppLayout } from './components/AppLayout';
import { Dashboard } from './components/Dashboard';
import { MultimodalTerminal } from './components/MultimodalTerminal';
import { LiveInterpreter } from './components/LiveInterpreter';
import { YoutubeHub } from './components/YoutubeHub';
import { AiTutor } from './components/AiTutor';
import { CreativeStudio } from './components/CreativeStudio';
import { Toaster } from 'sonner';

function App() {
  return (
    <DataLedgerProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/terminal" element={<MultimodalTerminal />} />
            <Route path="/interpreter" element={<LiveInterpreter />} />
            <Route path="/youtube" element={<YoutubeHub />} />
            <Route path="/tutor" element={<AiTutor />} />
            <Route path="/studio" element={<CreativeStudio />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <Toaster position="top-right" richColors />
    </DataLedgerProvider>
  );
}
export default App;
