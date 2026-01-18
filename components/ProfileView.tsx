
import React, { useRef, useMemo, useState } from 'react';
import { User, CategoryStat, TestRecord } from '../types';
import { BADGES } from '../constants';
import { Trophy, Award, Zap, Shield, Flame, Medal, CheckCircle2, Lock, User as UserIcon, BarChart3, Star, History, Calendar, Target, ChevronRight, HardDrive, Download, Upload, Cloud, PieChart, RefreshCw, LogIn, Save, LogOut, Settings, Trash2, AlertCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface ProfileViewProps {
  user: User;
  onExport: () => void;
  onImport: (file: File) => void;
  onLogout: () => void;
}

const CLIENT_ID = 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com'; 
const SCOPES = 'https://www.googleapis.com/auth/drive.file';
const SAVE_FILE_NAME = 'driving_pro_bj_tg_save.json';
const DRIVE_TOKEN_KEY = 'driving_pro_drive_token';

const ProfileView: React.FC<ProfileViewProps> = ({ user, onExport, onImport, onLogout }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [googleToken, setGoogleToken] = useState<string | null>(() => localStorage.getItem(DRIVE_TOKEN_KEY));
  const [driveStatus, setDriveStatus] = useState<'IDLE' | 'CONNECTED' | 'SYNCING' | 'ERROR'>(
    localStorage.getItem(DRIVE_TOKEN_KEY) ? 'CONNECTED' : 'IDLE'
  );
  const [showFullHistory, setShowFullHistory] = useState(false);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return new Intl.DateTimeFormat('fr-FR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onImport(file);
    }
  };

  const chartData = useMemo(() => {
    if (!user.categoryStats) return [];
    return (Object.entries(user.categoryStats) as [string, CategoryStat][]).map(([name, stats]) => ({
      name,
      total: stats.totalQuestions,
      correct: stats.correctAnswers,
      accuracy: stats.totalQuestions > 0 ? Math.round((stats.correctAnswers / stats.totalQuestions) * 100) : 0
    })).sort((a, b) => b.accuracy - a.accuracy);
  }, [user.categoryStats]);

  const initGoogleDrive = () => {
    if (CLIENT_ID.includes('YOUR_GOOGLE_CLIENT_ID')) {
      alert("Configuration Requise : Pour activer la synchronisation Cloud, un Client ID Google valide est nécessaire.");
      return;
    }
    const tokenClient = (window as any).google.accounts.oauth2.initTokenClient({
      client_id: CLIENT_ID,
      scope: SCOPES,
      callback: (response: any) => {
        if (response.error !== undefined) {
          setDriveStatus('ERROR');
          return;
        }
        const token = response.access_token;
        setGoogleToken(token);
        localStorage.setItem(DRIVE_TOKEN_KEY, token);
        setDriveStatus('CONNECTED');
      },
    });
    tokenClient.requestAccessToken({ prompt: 'consent' });
  };

  const saveToDrive = async () => {
    if (!googleToken) return;
    setDriveStatus('SYNCING');
    try {
      const metadata = { name: SAVE_FILE_NAME, mimeType: 'application/json' };
      const file = new Blob([JSON.stringify(user)], { type: 'application/json' });
      const searchResponse = await fetch(`https://www.googleapis.com/drive/v3/files?q=name='${SAVE_FILE_NAME}' and trashed=false`, {
        headers: { Authorization: `Bearer ${googleToken}` }
      });
      const searchResult = await searchResponse.json();
      let uploadUrl = 'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart';
      let method = 'POST';
      if (searchResult.files && searchResult.files.length > 0) {
        uploadUrl = `https://www.googleapis.com/upload/drive/v3/files/${searchResult.files[0].id}?uploadType=multipart`;
        method = 'PATCH';
      }
      const form = new FormData();
      form.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }));
      form.append('file', file);
      const response = await fetch(uploadUrl, { method, headers: { Authorization: `Bearer ${googleToken}` }, body: form });
      if (!response.ok) throw new Error('Upload failed');
      alert("Progression sauvegardée !");
    } catch (error) {
      console.error(error);
      setDriveStatus('ERROR');
      handleDriveLogout();
    } finally {
      setDriveStatus('CONNECTED');
    }
  };

  const loadFromDrive = async () => {
    if (!googleToken) return;
    setDriveStatus('SYNCING');
    try {
      const searchResponse = await fetch(`https://www.googleapis.com/drive/v3/files?q=name='${SAVE_FILE_NAME}' and trashed=false`, {
        headers: { Authorization: `Bearer ${googleToken}` }
      });
      const searchResult = await searchResponse.json();
      if (searchResult.files && searchResult.files.length > 0) {
        const fileResponse = await fetch(`https://www.googleapis.com/drive/v3/files/${searchResult.files[0].id}?alt=media`, {
          headers: { Authorization: `Bearer ${googleToken}` }
        });
        const data = await fileResponse.json();
        const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
        onImport(new File([blob], SAVE_FILE_NAME, { type: 'application/json' }));
      } else {
        alert("Aucun fichier trouvé sur Drive.");
      }
    } catch (error) {
      console.error(error);
      setDriveStatus('ERROR');
      handleDriveLogout();
    } finally {
      setDriveStatus('CONNECTED');
    }
  };

  const handleDriveLogout = () => {
    setGoogleToken(null);
    localStorage.removeItem(DRIVE_TOKEN_KEY);
    setDriveStatus('IDLE');
  };

  const displayedHistory = showFullHistory ? user.testHistory : user.testHistory.slice(0, 5);

  return (
    <div className="w-full max-w-5xl space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      {/* Header Profile Hero */}
      <div className="bg-white dark:bg-slate-900 rounded-[3rem] p-8 md:p-10 shadow-2xl border border-slate-100 dark:border-slate-800 transition-all flex flex-col md:flex-row items-center gap-10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2" />
        
        <div className="relative">
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-700 flex items-center justify-center text-white shadow-2xl ring-8 ring-blue-50 dark:ring-blue-900/10 shrink-0 transform hover:scale-105 transition-transform duration-500">
            <UserIcon size={64} strokeWidth={1} />
          </div>
          <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-white p-3 rounded-2xl shadow-xl border-4 border-white dark:border-slate-900">
            <Shield size={20} fill="currentColor" />
          </div>
        </div>
        
        <div className="flex-1 text-center md:text-left space-y-4 relative z-10">
          <div>
            <div className="flex flex-col md:flex-row md:items-center gap-4 mb-2">
              <h2 className="text-3xl md:text-4xl font-black text-slate-800 dark:text-slate-100 tracking-tight">
                {user.firstName} {user.lastName}
              </h2>
              <span className="px-5 py-2 bg-blue-600 text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-full shadow-lg shadow-blue-500/20 w-fit mx-auto md:mx-0">
                {user.licenseType || 'Apprenti'}
              </span>
            </div>
            <p className="text-slate-500 dark:text-slate-400 font-bold text-lg">
              Candidat Officiel <span className="text-blue-500">BJ-TG</span>
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-2">
            {[
              { icon: <Flame className="text-orange-500" />, label: `${user.streak} Série`, color: 'bg-orange-50 dark:bg-orange-950/20' },
              { icon: <Shield className="text-emerald-500" />, label: `${user.lives} Vies`, color: 'bg-emerald-50 dark:bg-emerald-950/20' },
              { icon: <Zap className="text-blue-500" />, label: `${user.xp.toLocaleString()} XP`, color: 'bg-blue-50 dark:bg-blue-950/20' }
            ].map((stat, i) => (
              <div key={i} className={`flex items-center gap-3 px-5 py-2.5 ${stat.color} rounded-2xl border border-white dark:border-slate-800 shadow-sm transition-all`}>
                {stat.icon}
                <span className="text-[10px] font-black text-slate-700 dark:text-slate-200 uppercase tracking-widest">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          
          {/* Dashboard Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
             <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-xl space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-4 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-2xl">
                    <History size={28} />
                  </div>
                  <div className="text-right">
                    <p className="text-4xl font-black text-slate-800 dark:text-slate-100">{user.totalTests}</p>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Tests Complétés</p>
                  </div>
                </div>
                <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full">
                   <div className="h-full bg-orange-500 w-full opacity-30" />
                </div>
             </div>

             <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-xl space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-4 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-2xl">
                    <Target size={28} />
                  </div>
                  <div className="text-right">
                    <p className="text-4xl font-black text-slate-800 dark:text-slate-100">
                      {Math.round((user.testHistory.filter(h => h.isPass).length / Math.max(1, user.testHistory.length)) * 100)}%
                    </p>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Taux de Réussite</p>
                  </div>
                </div>
                <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full">
                   <div className="h-full bg-blue-600" style={{ width: `${(user.testHistory.filter(h => h.isPass).length / Math.max(1, user.testHistory.length)) * 100}%` }} />
                </div>
             </div>
          </div>

          {/* Detailed Test History Section */}
          <section className="space-y-6">
            <div className="flex items-center justify-between px-2">
              <div className="flex items-center gap-4">
                <div className="bg-slate-800 dark:bg-slate-700 p-3 rounded-2xl text-white shadow-md">
                  <History size={24} />
                </div>
                <h3 className="text-2xl font-black text-slate-800 dark:text-slate-100 tracking-tight uppercase">Historique Détaillé</h3>
              </div>
              {user.testHistory.length > 5 && (
                <button 
                  onClick={() => setShowFullHistory(!showFullHistory)}
                  className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest flex items-center gap-2"
                >
                  {showFullHistory ? 'Voir moins' : `Voir tout (${user.testHistory.length})`}
                  {showFullHistory ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>
              )}
            </div>

            <div className="space-y-4">
              {user.testHistory && user.testHistory.length > 0 ? (
                displayedHistory.map((record: TestRecord) => (
                  <div key={record.id} className="bg-white dark:bg-slate-900 p-6 rounded-[2.25rem] border border-slate-100 dark:border-slate-800 shadow-sm transition-all hover:scale-[1.01]">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-6">
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-inner ${record.isPass ? 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600' : 'bg-red-50 dark:bg-red-950/30 text-red-600'}`}>
                          {record.isPass ? <CheckCircle2 size={28} /> : <AlertCircle size={28} />}
                        </div>
                        <div className="min-w-0 flex-1">
                          <h4 className="font-black text-slate-800 dark:text-slate-100 text-lg leading-tight truncate">{record.category}</h4>
                          <div className="flex flex-wrap items-center gap-3 mt-1.5">
                            <div className="flex items-center gap-1 text-[9px] text-slate-400 font-black uppercase tracking-widest">
                              <Calendar size={12} />
                              {formatDate(record.date)}
                            </div>
                            {record.xpEarned > 0 && (
                              <div className="flex items-center gap-1 text-[9px] text-blue-600 dark:text-blue-400 font-black uppercase tracking-widest">
                                <Zap size={12} />
                                +{record.xpEarned} XP
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center sm:flex-col sm:items-end gap-4 sm:gap-0 justify-between sm:justify-center border-t sm:border-t-0 pt-4 sm:pt-0 border-slate-50 dark:border-slate-800">
                        <div className="text-left sm:text-right">
                          <p className={`text-2xl font-black ${record.isPass ? 'text-emerald-600' : 'text-red-600'}`}>
                            {record.score}<span className="text-base opacity-40">/{record.total}</span>
                          </p>
                          <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">{record.isPass ? 'ADMIS' : 'ÉCHEC'}</p>
                        </div>
                        
                        {record.badgesEarned && record.badgesEarned.length > 0 && (
                          <div className="flex gap-1.5 mt-2">
                            {record.badgesEarned.map(badgeId => {
                              const badge = BADGES.find(b => b.id === badgeId);
                              return (
                                <div key={badgeId} className="w-7 h-7 bg-blue-100 dark:bg-blue-900/50 rounded-lg flex items-center justify-center text-xs shadow-sm" title={badge?.name}>
                                  {badge?.icon || <Award size={12} />}
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="bg-slate-50/50 dark:bg-slate-800/50 p-12 rounded-[2.5rem] border-2 border-dashed border-slate-100 dark:border-slate-800 text-center">
                  <History className="mx-auto text-slate-200 dark:text-slate-700 mb-6" size={64} />
                  <p className="text-slate-500 font-black uppercase text-sm tracking-widest">Historique Vide</p>
                </div>
              )}
            </div>
          </section>

          {/* Performance Chart */}
          <section className="bg-white dark:bg-slate-900 p-8 md:p-10 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-xl">
            <div className="flex items-center gap-4 mb-10">
              <div className="bg-blue-600 p-3 rounded-2xl text-white shadow-lg">
                <PieChart size={24} />
              </div>
              <h3 className="text-2xl font-black text-slate-800 dark:text-slate-100 tracking-tight uppercase">Performance par Catégorie</h3>
            </div>

            {chartData.length > 0 ? (
              <div className="space-y-10">
                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} layout="vertical" margin={{ left: 10, right: 30, top: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#475569" opacity={0.1} />
                      <XAxis type="number" domain={[0, 100]} hide />
                      <YAxis dataKey="name" type="category" width={110} tick={{ fontSize: 9, fill: '#64748b', fontWeight: '900' }} />
                      <Tooltip 
                        cursor={{ fill: '#f1f5f9', opacity: 0.1 }}
                        contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '16px', color: '#f1f5f9' }}
                      />
                      <Bar dataKey="accuracy" radius={[0, 10, 10, 0]} barSize={22}>
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.accuracy >= 75 ? '#10b981' : entry.accuracy >= 50 ? '#3b82f6' : '#ef4444'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            ) : (
              <div className="text-center py-10">
                <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">Réussissez des tests pour débloquer l'analyse</p>
              </div>
            )}
          </section>
        </div>

        {/* Right Column: Cloud & Actions */}
        <div className="lg:col-span-4 space-y-8">
          
          <div className="bg-slate-900 dark:bg-slate-950 p-8 rounded-[3rem] text-white shadow-2xl relative overflow-hidden group border border-slate-800">
            <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2" />
            
            <div className="relative z-10 space-y-8">
              <div className="flex items-center gap-4">
                <div className={`p-4 rounded-2xl ${driveStatus === 'CONNECTED' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-blue-500/20 text-blue-400'}`}>
                   {driveStatus === 'CONNECTED' ? <Cloud size={32} /> : <RefreshCw size={32} />}
                </div>
                <div>
                  <h3 className="text-xl font-black uppercase tracking-tight">Cloud Sync</h3>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Google Drive</p>
                </div>
              </div>

              <div className="space-y-3 pt-4">
                {driveStatus === 'IDLE' ? (
                  <button onClick={initGoogleDrive} className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-white text-slate-900 font-black rounded-2xl shadow-xl transition-all uppercase tracking-widest text-[10px]">
                    <LogIn size={18} /> Connecter Drive
                  </button>
                ) : driveStatus === 'SYNCING' ? (
                  <div className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-blue-500/20 rounded-2xl border border-blue-500/50">
                    <RefreshCw className="animate-spin text-blue-400" size={18} />
                    <span className="font-black uppercase tracking-widest text-[10px]">Sync en cours...</span>
                  </div>
                ) : (
                  <>
                    <button onClick={saveToDrive} className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-black rounded-2xl shadow-xl transition-all uppercase tracking-widest text-[10px]">
                      <Save size={18} /> Sauvegarder
                    </button>
                    <button onClick={loadFromDrive} className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-2xl shadow-xl transition-all uppercase tracking-widest text-[10px]">
                      <Upload size={18} /> Récupérer
                    </button>
                    <button onClick={handleDriveLogout} className="w-full text-slate-500 hover:text-red-400 font-black uppercase tracking-widest text-[9px] pt-2">
                       Déconnecter
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-8 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-xl space-y-6">
            <h3 className="text-xl font-black text-slate-800 dark:text-slate-100 tracking-tight uppercase px-2">Actions Locales</h3>
            <div className="space-y-3">
              <button onClick={onExport} className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-black rounded-2xl transition-all text-[10px] uppercase tracking-widest">
                <Download size={18} /> Export .JSON
              </button>
              <button onClick={() => fileInputRef.current?.click()} className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-black rounded-2xl transition-all text-[10px] uppercase tracking-widest">
                <Upload size={18} /> Import .JSON
              </button>
              <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept=".json" />
            </div>
          </div>

          <div className="bg-red-50/30 dark:bg-red-950/10 p-8 rounded-[3rem] border border-red-100 dark:border-red-900/20 shadow-xl">
             <button onClick={onLogout} className="w-full flex items-center justify-center gap-3 px-6 py-5 bg-red-600 hover:bg-red-700 text-white font-black rounded-2xl shadow-xl transition-all uppercase tracking-widest text-xs">
                <LogOut size={20} /> Déconnexion App
             </button>
          </div>

        </div>
      </div>

      <div className="flex items-center justify-center gap-10 opacity-30 grayscale pt-10">
         <img src="https://flagcdn.com/w160/bj.png" alt="Bénin" className="h-10 rounded-lg shadow-2xl" />
         <div className="h-12 w-1 bg-slate-200 dark:bg-slate-800 rounded-full" />
         <img src="https://flagcdn.com/w160/tg.png" alt="Togo" className="h-10 rounded-lg shadow-2xl" />
      </div>
    </div>
  );
};

export default ProfileView;
