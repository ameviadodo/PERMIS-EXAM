
import React, { useState, useEffect } from 'react';
import { User, Category, LicenseType, Difficulty } from '../types';
import { Play, ClipboardCheck, Compass, Bike, Car, Truck, Users, Activity, Check, FileStack, Zap, User as UserIcon } from 'lucide-react';

interface RegistrationProps {
  onStart: (user: User, category: Category | 'All', difficulty: Difficulty | 'All', isMock?: boolean) => void;
  mode?: 'QUIZ' | 'ADVENTURE';
  initialUser?: User;
}

const Registration: React.FC<RegistrationProps> = ({ onStart, mode = 'QUIZ', initialUser }) => {
  const [firstName, setFirstName] = useState(initialUser?.firstName || '');
  const [lastName, setLastName] = useState(initialUser?.lastName || '');
  const [category, setCategory] = useState<Category | 'All'>('All');
  const [licenseType, setLicenseType] = useState<LicenseType>(initialUser?.licenseType || LicenseType.B);
  const [difficulty, setDifficulty] = useState<Difficulty | 'All'>('All');

  const getBaseUser = (): User => ({
    firstName, 
    lastName,
    xp: initialUser?.xp || 0,
    level: initialUser?.level || 1,
    lives: initialUser?.lives || 3,
    unlockedLevels: initialUser?.unlockedLevels || 1,
    trophies: initialUser?.trophies || [],
    badges: initialUser?.badges || [],
    streak: initialUser?.streak || 0,
    totalTests: initialUser?.totalTests || 0,
    licenseType: licenseType,
    categoryStats: initialUser?.categoryStats || {},
    testHistory: initialUser?.testHistory || []
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (firstName && lastName) {
      onStart(getBaseUser(), category, difficulty, false);
    }
  };

  const handleMockExam = () => {
    if (firstName && lastName) {
      onStart(getBaseUser(), 'All', 'All', true);
    } else {
      alert("Veuillez entrer votre nom et prénom avant de lancer l'examen blanc.");
    }
  };

  const getLicenseDetails = (type: LicenseType) => {
    switch (type) {
      case LicenseType.A: return { icon: <Bike size={24} />, desc: "Motos & Side-cars" };
      case LicenseType.B: return { icon: <Car size={24} />, desc: "Voitures Légères" };
      case LicenseType.C: return { icon: <Truck size={24} />, desc: "Poids Lourds" };
      case LicenseType.D: return { icon: <Users size={24} />, desc: "Transport en Commun" };
      case LicenseType.F: return { icon: <Activity size={24} />, desc: "Handicap Physique" };
      default: return { icon: <Car size={24} />, desc: "Inconnu" };
    }
  };

  const isAdventure = mode === 'ADVENTURE';

  return (
    <div className="w-full max-w-2xl animate-in fade-in slide-in-from-bottom-4 duration-500 px-4 mb-20">
      <div className={`bg-white dark:bg-slate-900 p-8 sm:p-10 rounded-[2.5rem] shadow-2xl border transition-colors ${isAdventure ? 'border-orange-100 dark:border-orange-900/30' : 'border-blue-100 dark:border-blue-900/30'}`}>
        
        <div className="text-center mb-10">
          <div className={`inline-flex items-center justify-center p-5 rounded-2xl mb-6 ${isAdventure ? 'bg-orange-50 dark:bg-orange-950/30 text-orange-600 dark:text-orange-400' : 'bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400'}`}>
            {isAdventure ? <Compass size={48} /> : <ClipboardCheck size={48} />}
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-800 dark:text-slate-100 tracking-tight">
            {initialUser ? 'Bon retour, ' + initialUser.firstName : (isAdventure ? 'Commencer le parcours' : 'Identité du Candidat')}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium max-w-md mx-auto">
            {initialUser 
              ? 'Prêt pour une nouvelle session d\'entraînement ? Vérifiez vos options ci-dessous.'
              : (isAdventure 
                ? 'Lancez votre progression pour devenir un pro de la route.' 
                : 'Configurez votre profil pour un entraînement ciblé ou tentez l\'examen blanc.')}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500 ml-1">Nom de famille</label>
              <input
                required
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-bold text-slate-700 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-600"
                placeholder="Ex: GNANDI"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500 ml-1">Prénoms</label>
              <input
                required
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-bold text-slate-700 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-600"
                placeholder="Ex: Koffi"
              />
            </div>
          </div>

          {!isAdventure && (
            <div className="space-y-8 animate-in fade-in duration-500">
              
              <div className="p-6 bg-gradient-to-br from-slate-900 to-slate-800 dark:from-slate-800 dark:to-slate-950 rounded-3xl border border-slate-700 shadow-xl overflow-hidden relative group">
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <FileStack className="text-blue-400" size={24} />
                    <h3 className="text-white font-black uppercase tracking-tight">Examen Blanc Officiel</h3>
                  </div>
                  <p className="text-slate-400 text-xs mb-6 leading-relaxed">
                    Test complet de <span className="text-white font-bold">20 questions</span> aléatoires. Simule les conditions réelles (tous types de permis).
                  </p>
                  <button
                    type="button"
                    onClick={handleMockExam}
                    className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-black uppercase tracking-widest text-xs rounded-xl flex items-center justify-center gap-3 transition-all shadow-lg shadow-blue-500/20 active:scale-95"
                  >
                    <Zap size={16} fill="currentColor" />
                    Lancer l'Examen Blanc
                  </button>
                </div>
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2" />
              </div>

              <div className="relative py-4">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100 dark:border-slate-800"></div></div>
                <div className="relative flex justify-center text-[10px] uppercase font-black tracking-widest text-slate-400 bg-white dark:bg-slate-900 px-4">Entraînement par Catégorie de Permis</div>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {Object.values(LicenseType).map((type) => {
                    const isSelected = licenseType === type;
                    const details = getLicenseDetails(type);
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setLicenseType(type)}
                        className={`relative p-5 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 group text-left ${
                          isSelected 
                            ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-500/20 z-10 scale-[1.02]' 
                            : 'bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:border-blue-200 dark:hover:border-blue-900/30'
                        }`}
                      >
                        <div className={`p-3 rounded-xl transition-colors ${isSelected ? 'bg-white/20' : 'bg-slate-50 dark:bg-slate-900 group-hover:bg-blue-50 dark:group-hover:bg-blue-950/20'}`}>
                          {details.icon}
                        </div>
                        <div className="text-center">
                          <p className="text-[11px] font-black uppercase tracking-tighter leading-tight">
                            {type.split('(')[0].trim()}
                          </p>
                          <p className={`text-[9px] font-medium uppercase opacity-70 ${isSelected ? 'text-white' : 'text-slate-400'}`}>
                            {details.desc}
                          </p>
                        </div>
                        {isSelected && (
                          <div className="absolute top-3 right-3 w-5 h-5 bg-white text-blue-600 rounded-full flex items-center justify-center shadow-md animate-in zoom-in-50">
                            <Check size={12} strokeWidth={4} />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500 ml-1">Module d'Étude</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as Category | 'All')}
                    className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-bold text-slate-700 dark:text-slate-200 appearance-none cursor-pointer"
                  >
                    <option value="All">Tout le programme {licenseType.split('(')[0].trim()}</option>
                    <option value={Category.GENERAL}>Générale</option>
                    <option value={Category.SIGNS}>Signes de la route</option>
                    <option value={Category.RULES}>Règles de conduite</option>
                    <option value={Category.PRIORITY}>Priorités</option>
                    <option value={Category.MECHANICS}>Mécanique</option>
                    <option value={Category.EQUIPMENT}>Équipement</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500 ml-1">Difficulté</label>
                  <select
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value as Difficulty | 'All')}
                    className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-bold text-slate-700 dark:text-slate-200 appearance-none cursor-pointer"
                  >
                    <option value="All">Toute difficulté</option>
                    {Object.values(Difficulty).map((diff) => (
                      <option key={diff} value={diff}>{diff}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}

          <div className="pt-4">
            <button
              type="submit"
              className={`w-full text-white font-black uppercase tracking-[0.15em] py-5 rounded-[1.5rem] shadow-2xl flex items-center justify-center gap-4 transition-all transform hover:scale-[1.02] active:scale-[0.98] ${
                isAdventure 
                  ? 'bg-orange-600 hover:bg-orange-700 shadow-orange-500/30' 
                  : 'bg-blue-600 hover:bg-blue-700 shadow-blue-500/30'
              }`}
            >
              <Play size={24} fill="currentColor" />
              {isAdventure ? 'Démarrer le parcours' : 'Lancer l\'entraînement'}
            </button>
            <p className="text-center text-[10px] text-slate-400 dark:text-slate-600 font-bold uppercase tracking-widest mt-6 flex items-center justify-center gap-2 leading-relaxed">
               <Check size={12} className="text-emerald-500" strokeWidth={3} />
               Filtre actif : {licenseType.split('(')[0].trim()} - Questions UEMOA
            </p>
          </div>
        </form>
      </div>
      
      <div className="mt-10 flex items-center justify-center gap-8 opacity-40 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-500">
         <img src="https://flagcdn.com/w80/bj.png" alt="Bénin" className="h-8 sm:h-10 rounded-lg shadow-xl" />
         <div className="h-10 w-px bg-slate-300 dark:bg-slate-800" />
         <img src="https://flagcdn.com/w80/tg.png" alt="Togo" className="h-8 sm:h-10 rounded-lg shadow-xl" />
      </div>
    </div>
  );
};

export default Registration;
