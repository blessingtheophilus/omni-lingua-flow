import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Terminal, 
  Mic2, 
  Youtube, 
  GraduationCap, 
  Music, 
  Settings,
  Globe,
  Zap
} from 'lucide-react';
import { useDataLedger } from '../context/DataLedgerContext';
import { Progress } from './ui/progress';

export const AppLayout: React.FC = () => {
  const { skills } = useDataLedger();

  const navItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Dashboard', to: '/' },
    { icon: <Terminal size={20} />, label: 'Terminal', to: '/terminal' },
    { icon: <Mic2 size={20} />, label: 'Live Interpreter', to: '/interpreter' },
    { icon: <Youtube size={20} />, label: 'YouTube Hub', to: '/youtube' },
    { icon: <GraduationCap size={20} />, label: 'AI Tutor', to: '/tutor' },
    { icon: <Music size={20} />, label: 'Creative Studio', to: '/studio' },
  ];

  return (
    <div className="flex h-screen bg-background text-foreground cultural-bg">
      {/* Sidebar */}
      <aside className="w-64 border-r bg-card/80 backdrop-blur-md flex flex-col p-4">
        <div className="flex items-center gap-2 mb-8 px-2">
          <div className="bg-primary p-2 rounded-lg text-primary-foreground">
            <Globe size={24} />
          </div>
          <h1 className="text-xl font-bold tracking-tight">LINGUA FIXER</h1>
        </div>

        <nav className="flex-1 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
                  isActive 
                    ? 'bg-primary text-primary-foreground shadow-md' 
                    : 'hover:bg-accent text-muted-foreground hover:text-foreground'
                }`
              }
            >
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Skill Ledger Summary */}
        <div className="mt-auto pt-6 border-t space-y-4">
          <div className="flex items-center gap-2 px-2 text-sm font-semibold text-muted-foreground">
            <Zap size={14} className="text-primary" />
            SMART DATA LEDGER
          </div>
          <div className="space-y-3 px-2">
            {Object.entries(skills).map(([skill, value]) => (
              <div key={skill} className="space-y-1">
                <div className="flex justify-between text-[10px] uppercase tracking-wider font-bold">
                  <span>{skill}</span>
                  <span>{value}%</span>
                </div>
                <Progress value={value} className="h-1.5" />
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto p-8">
        <div className="max-w-6xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
