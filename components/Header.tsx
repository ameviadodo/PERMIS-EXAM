
import React from 'react';
import { User } from '../types';
import { Car, LogOut, BookOpen, GraduationCap, Map as MapIcon, Moon, Sun, User as UserIcon, ShieldAlert } from 'lucide-react';

interface HeaderProps {
  user: User | null;
  quizState: string;
  view: 'QUIZ' | 'DEFINITIONS' | 'ADVENTURE' | 'PROFILE' | 'SIGNS_REVIEW';
  setView: (view: 'QUIZ' | 'DEFINITIONS' | 'ADVENTURE' | 'PROFILE' | 'SIGNS_REVIEW') => void;
  onReset: () => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, quizState, view, setView, onReset, isDarkMode, toggleDarkMode }) => {
  return (
    <header className="bg-white dark:bg-slate-900 border-b dark:border-slate-800 sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4 py-3 flex flex-col gap-4">
        {/* Top Row: Logo & User Actions */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="bg-blue-600 p-2 rounded-xl shadow-lg shadow-blue-500/20">
              <Car className="text-white" size={22} />
            </div>
            <h1 className="font-black text-xl tracking-tight text-slate-800 dark:text-slate-100">
              Driving Pro <span className="text-blue-600">BJ-TG</span>
            </h1>
          </div>

          <div className="flex items-center gap-3 sm:gap-6">
            {/* Nouveau Toggle Switch Moderne */}
            <button 
              onClick={toggleDarkMode}
              className={`
                group relative h-9 w-16 flex items-center rounded-full p-1 transition-all duration-300 focus:outline-none 
                ${isDarkMode ? 'bg-indigo-600' : 'bg-slate-200'} shadow-inner
              `}
              title={isDarkMode ? "Passer au mode clair" : "Passer au mode sombre"}
            >
              <div className={`
                flex h-7 w-7 transform items-center justify-center rounded-full bg-white shadow-md transition-transform duration-300 ease-in-out
                ${isDarkMode ? 'translate-x-7' : 'translate-x-0'}
              `}>
                {isDarkMode ? (
                  <Moon size={14} className="text-indigo-600 animate-in spin-in-90" fill="currentColor" />
                ) : (
                  <Sun size={14} className="text-amber-500 animate-in zoom-in-50" fill="currentColor" />
                )}
              </div>
            </button>

            {user && (
              <div className="flex items-center gap-3">
                <div className="hidden sm:block text-right">
                  <p className="text-[9px] text-slate-400 dark:text-slate-500 uppercase font-black tracking-widest">Candidat</p>
                  <p className="text-xs font-black text-slate-800 dark:text-slate-200">{user.firstName} {user.lastName}</p>
                </div>
                {quizState !== 'IDLE' ? (
                  <button 
                    onClick={onReset}
                    className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-xl transition-all border border-transparent hover:border-red-100 dark:hover:border-red-900/30"
                    title="Quitter le test"
                  >
                    <LogOut size={20} />
                  </button>
                ) : (
                  <div className="sm:hidden w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                    <UserIcon size={20} />
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Row: Navigation Tabs */}
        <nav className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800/50 p-1.5 rounded-2xl overflow-x-auto no-scrollbar shadow-inner">
          <button 
            onClick={() => setView('ADVENTURE')}
            className={`flex-1 min-w-[95px] px-4 py-2 rounded-xl text-[11px] font-black flex items-center justify-center gap-2 transition-all whitespace-nowrap uppercase tracking-wider ${view === 'ADVENTURE' ? 'bg-white dark:bg-slate-700 text-orange-600 dark:text-orange-400 shadow-md scale-[1.02]' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
          >
            <MapIcon size={14} />
            Parcours
          </button>
          <button 
            onClick={() => setView('QUIZ')}
            className={`flex-1 min-w-[95px] px-4 py-2 rounded-xl text-[11px] font-black flex items-center justify-center gap-2 transition-all whitespace-nowrap uppercase tracking-wider ${view === 'QUIZ' ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-md scale-[1.02]' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
          >
            <GraduationCap size={14} />
            Examen
          </button>
          <button 
            onClick={() => setView('SIGNS_REVIEW')}
            className={`flex-1 min-w-[95px] px-4 py-2 rounded-xl text-[11px] font-black flex items-center justify-center gap-2 transition-all whitespace-nowrap uppercase tracking-wider ${view === 'SIGNS_REVIEW' ? 'bg-white dark:bg-slate-700 text-red-600 dark:text-red-400 shadow-md scale-[1.02]' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
          >
            <ShieldAlert size={14} />
            Panneaux
          </button>
          <button 
            onClick={() => setView('PROFILE')}
            className={`flex-1 min-w-[95px] px-4 py-2 rounded-xl text-[11px] font-black flex items-center justify-center gap-2 transition-all whitespace-nowrap uppercase tracking-wider ${view === 'PROFILE' ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-md scale-[1.02]' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
          >
            <UserIcon size={14} />
            Profil
          </button>
          <button 
            onClick={() => setView('DEFINITIONS')}
            className={`flex-1 min-w-[95px] px-4 py-2 rounded-xl text-[11px] font-black flex items-center justify-center gap-2 transition-all whitespace-nowrap uppercase tracking-wider ${view === 'DEFINITIONS' ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-md scale-[1.02]' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
          >
            <BookOpen size={14} />
            Guide
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
