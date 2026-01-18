
import React from 'react';
// Added RotateCcw to the imports from lucide-react
import { Trophy, Star, Lock, Play, Compass, MapPin, Shield, Zap, Target, Flame, Medal, Award, CheckCircle2, ChevronRight, Info, RotateCcw } from 'lucide-react';
import { User, Level, Category } from '../types';
import { BADGES, LEVELS } from '../constants';

interface AdventureViewProps {
  user: User;
  onStartLevel: (level: Level) => void;
}

const AdventureView: React.FC<AdventureViewProps> = ({ user, onStartLevel }) => {
  const currentProgress = (user.unlockedLevels / LEVELS.length) * 100;
  const unlockedBadges = BADGES.filter(b => user.badges.includes(b.id));
  const currentLevelIndex = Math.min(user.unlockedLevels - 1, LEVELS.length - 1);
  const currentLevel = LEVELS[currentLevelIndex];
  const nextLevel = user.unlockedLevels < LEVELS.length ? LEVELS[user.unlockedLevels] : null;

  return (
    <div className="w-full max-w-4xl space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
      {/* Header & Main Progress Hero */}
      <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 shadow-2xl border border-slate-100 dark:border-slate-800 transition-all overflow-hidden relative">
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
          <div className="w-32 h-32 rounded-3xl bg-orange-500 flex items-center justify-center text-white shadow-xl rotate-3 shrink-0">
            <Compass size={64} strokeWidth={1.5} className="animate-[pulse_3s_infinite]" />
          </div>
          
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-3xl font-black text-slate-800 dark:text-slate-100 tracking-tight italic uppercase">
              Mon Parcours <span className="text-orange-600">Aventure</span>
            </h2>
            <p className="text-slate-500 dark:text-slate-400 font-medium mt-1">
              {user.unlockedLevels === LEVELS.length 
                ? "Incroyable ! Vous avez terminé toutes les étapes." 
                : `Vous êtes à l'étape ${user.unlockedLevels} sur ${LEVELS.length}.`}
            </p>
            
            <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-6">
              <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-950/30 rounded-2xl border border-blue-100 dark:border-blue-900/30">
                <Zap size={18} className="text-blue-500" />
                <span className="text-xs font-black text-blue-700 dark:text-blue-400 uppercase">{user.xp.toLocaleString()} XP Totaux</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-orange-50 dark:bg-orange-950/30 rounded-2xl border border-orange-100 dark:border-orange-900/30">
                <Star size={18} className="text-orange-500" />
                <span className="text-xs font-black text-orange-700 dark:text-orange-400 uppercase">Rang {user.unlockedLevels}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 blur-3xl rounded-full" />
      </div>

      {/* Focus: Current Task (Similaire à l'Examen Blanc) */}
      {!nextLevel && user.unlockedLevels === LEVELS.length ? (
        <div className="p-8 bg-gradient-to-br from-emerald-600 to-teal-700 rounded-[2.5rem] text-white shadow-xl relative overflow-hidden group">
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                <Trophy size={28} className="text-yellow-300 animate-bounce" />
                <h3 className="text-2xl font-black uppercase tracking-tight">Félicitations, Expert !</h3>
              </div>
              <p className="text-emerald-100 text-sm max-w-md">
                Vous avez maîtrisé tous les modules du parcours. Prêt pour l'examen final ?
              </p>
            </div>
            <button 
              onClick={() => onStartLevel(LEVELS[LEVELS.length - 1])}
              className="px-8 py-4 bg-white text-emerald-700 font-black rounded-2xl shadow-lg hover:bg-emerald-50 transition-all active:scale-95 flex items-center gap-3 uppercase tracking-widest text-xs"
            >
              Refaire l'épreuve ultime
              <RotateCcw size={16} />
            </button>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2" />
        </div>
      ) : (
        <div className="p-8 bg-gradient-to-br from-slate-900 to-slate-800 dark:from-slate-800 dark:to-slate-950 rounded-[2.5rem] text-white shadow-xl relative overflow-hidden group border border-slate-700">
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                <Zap size={28} className="text-blue-400 animate-pulse" />
                <h3 className="text-2xl font-black uppercase tracking-tight">Mission en cours</h3>
              </div>
              <p className="text-slate-400 text-sm max-w-md">
                Niveau {currentLevel.id} : <span className="text-white font-bold">{currentLevel.title}</span>. 
                Complétez cette étape pour débloquer la suite.
              </p>
            </div>
            <button 
              onClick={() => onStartLevel(currentLevel)}
              className="px-10 py-5 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-2xl shadow-lg shadow-blue-500/30 transition-all active:scale-95 flex items-center gap-3 uppercase tracking-widest text-xs"
            >
              Démarrer l'étape
              <Play size={18} fill="currentColor" />
            </button>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2" />
        </div>
      )}

      {/* Levels Grid (Entraînement personnalisé style) */}
      <div className="space-y-6">
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-3">
            <div className="bg-orange-500 p-2 rounded-xl text-white shadow-md">
              <MapPin size={20} />
            </div>
            <h3 className="text-xl font-black text-slate-800 dark:text-slate-100 uppercase tracking-tight">
              Toutes les étapes
            </h3>
          </div>
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{LEVELS.length} ÉTAPES AU TOTAL</span>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {LEVELS.map((level) => {
            const isUnlocked = user.unlockedLevels >= level.id;
            const isCompleted = user.unlockedLevels > level.id;
            const isCurrent = user.unlockedLevels === level.id;
            const canAfford = user.xp >= level.requiredXp;
            const isLocked = !isUnlocked || !canAfford;

            return (
              <div 
                key={level.id}
                className={`relative group p-6 rounded-[2rem] border-2 transition-all duration-300 flex flex-col sm:flex-row items-center gap-6 ${
                  isLocked 
                    ? 'bg-slate-50/50 dark:bg-slate-900/20 border-slate-100 dark:border-slate-800 opacity-60 grayscale' 
                    : isCurrent 
                      ? 'bg-white dark:bg-slate-900 border-blue-500 dark:border-blue-500 shadow-xl ring-4 ring-blue-50 dark:ring-blue-900/20 z-10'
                      : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 hover:border-blue-200 dark:hover:border-blue-900/30'
                }`}
              >
                {/* Level Icon / Number */}
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shrink-0 shadow-inner relative ${
                  isLocked ? 'bg-slate-200 dark:bg-slate-800' : isCompleted ? 'bg-emerald-50 dark:bg-emerald-950/30' : 'bg-blue-50 dark:bg-blue-950/30'
                }`}>
                  {isLocked ? <Lock size={24} className="text-slate-400" /> : level.icon}
                  {isCompleted && (
                    <div className="absolute -top-2 -right-2 bg-emerald-500 text-white rounded-full p-1 border-2 border-white dark:border-slate-900 shadow-sm">
                      <CheckCircle2 size={12} strokeWidth={3} />
                    </div>
                  )}
                </div>

                <div className="flex-1 text-center sm:text-left min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-1">
                    <h4 className={`text-lg font-black truncate ${isLocked ? 'text-slate-400' : 'text-slate-800 dark:text-slate-100'}`}>
                      {level.title}
                    </h4>
                    {isCurrent && (
                      <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 text-[9px] font-black uppercase rounded-full w-fit mx-auto sm:mx-0">
                        Actuel
                      </span>
                    )}
                  </div>
                  <p className={`text-xs font-medium line-clamp-2 ${isLocked ? 'text-slate-400' : 'text-slate-500 dark:text-slate-400'}`}>
                    {level.description}
                  </p>
                  
                  <div className="mt-4 flex flex-wrap justify-center sm:justify-start gap-3">
                    <div className="flex items-center gap-1.5 px-2 py-1 bg-slate-50 dark:bg-slate-800 rounded-lg">
                      <Zap size={12} className="text-yellow-500" />
                      <span className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase">+{level.rewardXp} XP</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-2 py-1 bg-slate-50 dark:bg-slate-800 rounded-lg">
                      <Target size={12} className="text-blue-500" />
                      <span className="text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase">{level.category === 'Mixed' ? 'Mixte' : level.category}</span>
                    </div>
                    {!isUnlocked && (
                      <div className="flex items-center gap-1.5 px-2 py-1 bg-red-50 dark:bg-red-950/20 rounded-lg border border-red-100 dark:border-red-900/30">
                        <Lock size={12} className="text-red-500" />
                        <span className="text-[10px] font-black text-red-600 dark:text-red-400 uppercase">{level.requiredXp} XP Requis</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="shrink-0 flex sm:flex-col gap-2 w-full sm:w-auto mt-4 sm:mt-0">
                  <button
                    disabled={isLocked}
                    onClick={() => onStartLevel(level)}
                    className={`flex-1 sm:flex-none px-6 py-3 rounded-xl font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-2 transition-all transform active:scale-95 ${
                      isLocked 
                        ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed border-2 border-transparent' 
                        : isCurrent
                          ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30 border-2 border-blue-600'
                          : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-2 border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700'
                    }`}
                  >
                    {isCompleted ? 'Révision' : 'Démarrer'}
                    <Play size={14} fill={isLocked ? 'none' : 'currentColor'} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Badges Section (Style Identité du Candidat) */}
      <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-3 mb-8">
          <div className="bg-blue-600 p-2 rounded-xl text-white shadow-md">
            <Award size={20} />
          </div>
          <h3 className="text-xl font-black text-slate-800 dark:text-slate-100 uppercase tracking-tight">
            Ma Vitrine de Succès
          </h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {BADGES.map((badge) => {
            const isOwned = user.badges.includes(badge.id);
            return (
              <div 
                key={badge.id}
                className={`relative group p-4 rounded-2xl border-2 transition-all duration-300 flex flex-col items-center gap-3 ${
                  isOwned 
                    ? 'bg-slate-50 dark:bg-slate-800/30 border-blue-50 dark:border-blue-900/30 shadow-sm' 
                    : 'bg-white dark:bg-slate-950 border-slate-50 dark:border-slate-900 opacity-40'
                }`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl shadow-sm transition-transform group-hover:rotate-12 ${
                  isOwned ? `bg-gradient-to-br ${badge.color}` : 'bg-slate-200 dark:bg-slate-800'
                }`}>
                  {isOwned ? badge.icon : <Lock size={20} className="text-slate-400" />}
                </div>
                <span className={`text-[9px] font-black uppercase text-center leading-tight ${isOwned ? 'text-slate-800 dark:text-slate-100' : 'text-slate-400'}`}>
                  {badge.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-center gap-8 opacity-40 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-500 pt-4">
         <img src="https://flagcdn.com/w80/bj.png" alt="Bénin" className="h-6 rounded shadow-lg" />
         <div className="h-6 w-px bg-slate-300 dark:bg-slate-800" />
         <img src="https://flagcdn.com/w80/tg.png" alt="Togo" className="h-6 rounded shadow-lg" />
      </div>

      <style>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          background-size: 200% 100%;
          animation: gradient 3s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default AdventureView;
