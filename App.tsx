
import React, { useState, useEffect } from 'react';
import { Calendar, LayoutDashboard, Cloud, Moon, Sun } from 'lucide-react';
import { TaskList } from './components/TaskList';
import { Journal } from './components/Journal';
import { InspirationBoard } from './components/Inspiration';
import { AppState, Task, Inspiration, JournalEntry } from './types';

const STORAGE_KEY = 'zenday_app_state_v1';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    const today = new Date().toISOString().split('T')[0];
    if (saved) {
      const parsed = JSON.parse(saved);
      return { ...parsed, currentDate: today };
    }
    return {
      tasks: [],
      inspirations: [],
      journal: {},
      currentDate: today,
    };
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const today = state.currentDate;
  const currentJournal: JournalEntry = state.journal[today] || {
    date: today,
    content: '',
    mood: 'neutral'
  };

  const updateTasks = (tasks: Task[]) => setState(prev => ({ ...prev, tasks }));
  const updateInspirations = (inspirations: Inspiration[]) => setState(prev => ({ ...prev, inspirations }));
  const updateJournal = (content: string, aiInsight?: string) => {
    setState(prev => ({
      ...prev,
      journal: {
        ...prev.journal,
        [today]: { ...currentJournal, content, aiInsight }
      }
    }));
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-12">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">Z</div>
            <h1 className="text-xl font-bold tracking-tight">ZenDay</h1>
          </div>
          <div className="flex items-center gap-4 text-slate-500">
            <div className="hidden sm:flex items-center gap-1 bg-slate-100 px-3 py-1 rounded-full text-xs font-medium">
              <Calendar size={14} />
              {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 mt-8">
        {/* Welcome Section */}
        <div className="mb-10">
          <h2 className="text-3xl font-serif font-medium text-slate-800 mb-1">
            {getGreeting()}, <span className="text-indigo-600 italic">User</span>
          </h2>
          <p className="text-slate-500 text-sm">Welcome back. Here's what's happening today.</p>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-280px)] min-h-[600px]">
          {/* Left Column: Tasks */}
          <div className="lg:col-span-4 h-full">
            <TaskList tasks={state.tasks} setTasks={updateTasks} />
          </div>

          {/* Middle Column: Journal */}
          <div className="lg:col-span-5 h-full">
            <Journal entry={currentJournal} onSave={updateJournal} />
          </div>

          {/* Right Column: Inspirations */}
          <div className="lg:col-span-3 h-full">
            <InspirationBoard inspirations={state.inspirations} setInspirations={updateInspirations} />
          </div>
        </div>
      </main>

      {/* Floating Action Button (Mobile only) */}
      <div className="fixed bottom-6 right-6 lg:hidden">
        <button className="w-14 h-14 bg-indigo-600 rounded-full shadow-lg shadow-indigo-200 flex items-center justify-center text-white">
          <LayoutDashboard size={24} />
        </button>
      </div>
    </div>
  );
};

export default App;
