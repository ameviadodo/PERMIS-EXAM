
import React, { useMemo } from 'react';
import { User, Question, QuizResult, Category } from '../types';
import { CheckCircle, XCircle, Download, RotateCcw, Trophy, Target, TrendingUp, FileText, Zap, Clock } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { jsPDF } from 'jspdf';
import { QUIZ_TIMER_SECONDS } from '../constants';

interface ResultsViewProps {
  user: User;
  questions: Question[];
  results: QuizResult[];
  onRetry: () => void;
}

const ResultsView: React.FC<ResultsViewProps> = ({ user, questions, results, onRetry }) => {
  const correctCount = results.filter(r => r.isCorrect).length;
  const percentage = (correctCount / questions.length) * 100;

  // Scoring Logic
  const basePointsPerCorrect = 100;
  const bonusPerSecond = 5;

  const { baseScore, speedBonus, totalPoints, totalTimeSaved } = useMemo(() => {
    let base = 0;
    let bonus = 0;
    let timeSaved = 0;

    results.forEach(res => {
      if (res.isCorrect) {
        base += basePointsPerCorrect;
        const remaining = Math.max(0, QUIZ_TIMER_SECONDS - res.timeTaken);
        bonus += remaining * bonusPerSecond;
        timeSaved += remaining;
      }
    });

    return {
      baseScore: base,
      speedBonus: bonus,
      totalPoints: base + bonus,
      totalTimeSaved: timeSaved
    };
  }, [results]);

  const categoryStats = useMemo(() => {
    const stats: Record<Category, { total: number; correct: number }> = {
      [Category.GENERAL]: { total: 0, correct: 0 },
      [Category.SIGNS]: { total: 0, correct: 0 },
      [Category.RULES]: { total: 0, correct: 0 },
      [Category.PRIORITY]: { total: 0, correct: 0 },
      [Category.MECHANICS]: { total: 0, correct: 0 },
      [Category.FIRST_AID]: { total: 0, correct: 0 },
      [Category.EQUIPMENT]: { total: 0, correct: 0 },
      [Category.MAINTENANCE]: { total: 0, correct: 0 },
      [Category.DOCS]: { total: 0, correct: 0 },
    };

    results.forEach((res, index) => {
      const cat = questions[index].category;
      if (stats[cat]) {
        stats[cat].total++;
        if (res.isCorrect) stats[cat].correct++;
      }
    });

    return Object.entries(stats).map(([name, data]) => ({
      name,
      accuracy: data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0,
      total: data.total
    })).filter(s => s.total > 0);
  }, [results, questions]);

  const strengths = categoryStats.filter(s => s.accuracy >= 70);
  const weaknesses = categoryStats.filter(s => s.accuracy < 70);

  const downloadCSV = () => {
    const headers = ['Question', 'Category', 'Your Answer', 'Correct Answer', 'Status', 'Time Taken (s)'];
    const rows = results.map((r, i) => {
      const q = questions[i];
      const userChoiceText = q.choices.find(c => c.id === r.userChoiceId)?.text || 'None';
      const correctChoiceText = q.choices.find(c => c.id === q.correctChoiceId)?.text || '';
      return [
        `"${q.text.replace(/"/g, '""')}"`,
        q.category,
        `"${userChoiceText.replace(/"/g, '""')}"`,
        `"${correctChoiceText.replace(/"/g, '""')}"`,
        r.isCorrect ? 'Correct' : 'Incorrect',
        r.timeTaken
      ];
    });

    const csvContent = "data:text/csv;charset=utf-8," + 
      [headers, ...rows].map(e => e.join(",")).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `resultats_conduite_${user.lastName}.csv`);
    document.body.appendChild(link);
    link.click();
  };

  const downloadPDF = () => {
    const doc = new jsPDF();
    const margin = 20;
    let y = 20;

    doc.setFontSize(22);
    doc.setTextColor(30, 64, 175);
    doc.text('RAPPORT D\'EXAMEN - DRIVING PRO BJ/TG', margin, y);
    y += 10;
    
    doc.setFontSize(12);
    doc.setTextColor(100);
    doc.text(`Date: ${new Date().toLocaleDateString('fr-FR')}`, margin, y);
    y += 15;

    doc.setFontSize(14);
    doc.setTextColor(0);
    doc.text('INFORMATIONS CANDIDAT', margin, y);
    y += 7;
    doc.setFontSize(11);
    doc.text(`Candidat: ${user.lastName} ${user.firstName}`, margin, y);
    y += 5;
    doc.text(`Réponses Correctes: ${correctCount} / ${questions.length} (${percentage}%)`, margin, y);
    y += 5;
    doc.text(`Score Total (avec bonus temps): ${totalPoints} pts`, margin, y);
    y += 5;
    doc.text(`Status: ${percentage >= 70 ? 'ADMIS (Félicitations !)' : 'NON ADMIS (Besoin de révision)'}`, margin, y);
    y += 15;

    doc.setFontSize(14);
    doc.text('ANALYSE DE PERFORMANCE', margin, y);
    y += 8;
    
    doc.setFontSize(10);
    doc.text('Points Forts:', margin, y);
    y += 5;
    if (strengths.length > 0) {
      strengths.forEach(s => {
        doc.text(`- ${s.name}: ${s.accuracy}% d'exactitude`, margin + 5, y);
        y += 5;
      });
    } else {
      doc.text('- Aucune force identifiée.', margin + 5, y);
      y += 5;
    }
    y += 5;

    doc.text('À Améliorer:', margin, y);
    y += 5;
    if (weaknesses.length > 0) {
      weaknesses.forEach(w => {
        doc.text(`- ${w.name}: ${w.accuracy}% d'exactitude`, margin + 5, y);
        y += 5;
      });
      y += 5;
      doc.setFontSize(9);
      doc.setTextColor(150, 0, 0);
      doc.text(`CONSEIL: Concentrez-vous sur les ${weaknesses[0].name.toLowerCase()} pour votre prochaine session.`, margin, y);
      doc.setTextColor(0);
      doc.setFontSize(10);
    } else {
      doc.text('- Excellente maîtrise de toutes les catégories.', margin + 5, y);
    }
    y += 15;

    doc.setFontSize(14);
    doc.text('DÉTAIL DES RÉPONSES', margin, y);
    y += 10;

    doc.setFontSize(9);
    results.forEach((res, i) => {
      if (y > 270) {
        doc.addPage();
        y = 20;
      }
      const q = questions[i];
      const correctText = q.choices.find(c => c.id === q.correctChoiceId)?.text || '';
      
      doc.setFont('Helvetica', 'bold');
      doc.text(`Q${i + 1}: ${q.text.substring(0, 80)}${q.text.length > 80 ? '...' : ''}`, margin, y);
      y += 5;
      doc.setFont('Helvetica', 'normal');
      
      if (res.isCorrect) {
        doc.setTextColor(0, 128, 0);
        doc.text(`Correct: ${correctText} (${res.timeTaken}s)`, margin + 5, y);
      } else {
        doc.setTextColor(200, 0, 0);
        const userChoice = q.choices.find(c => c.id === res.userChoiceId)?.text || 'Aucune';
        doc.text(`Votre réponse: ${userChoice} (${res.timeTaken}s)`, margin + 5, y);
        y += 4;
        doc.setTextColor(0, 128, 0);
        doc.text(`Réponse correcte: ${correctText}`, margin + 5, y);
      }
      
      doc.setTextColor(100);
      if (q.explanation) {
        y += 4;
        const splitExplanation = doc.splitTextToSize(`Info: ${q.explanation}`, 160);
        doc.text(splitExplanation, margin + 5, y);
        y += (splitExplanation.length * 4);
      }
      
      y += 6;
      doc.setTextColor(0);
    });

    doc.save(`resultat_driving_pro_${user.lastName}.pdf`);
  };

  return (
    <div className="w-full max-w-4xl space-y-8 animate-in fade-in duration-700">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Main Score Display */}
        <div className="md:col-span-2 bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-800 flex flex-col justify-center transition-colors relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
            <div className={`w-32 h-32 rounded-full flex flex-col items-center justify-center shrink-0 border-8 ${percentage >= 70 ? 'border-green-500 bg-green-50 dark:bg-green-950/20 text-green-600 dark:text-green-400' : 'border-red-500 bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400'}`}>
              <span className="text-3xl font-black">{correctCount}</span>
              <span className="text-[10px] font-bold uppercase">/ {questions.length}</span>
            </div>
            
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-4xl font-black text-slate-800 dark:text-slate-100 tracking-tighter">
                {totalPoints.toLocaleString()} <span className="text-blue-600">PTS</span>
              </h2>
              <p className="text-slate-500 dark:text-slate-400 font-medium mt-1">Excellent travail, {user.firstName} !</p>
              
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-blue-100 dark:bg-blue-900/40 rounded-lg text-blue-600 dark:text-blue-400">
                    <Target size={14} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase">Base</p>
                    <p className="text-sm font-bold text-slate-700 dark:text-slate-200">{baseScore}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-yellow-100 dark:bg-yellow-900/40 rounded-lg text-yellow-600 dark:text-yellow-400">
                    <Zap size={14} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase">Bonus Temps</p>
                    <p className="text-sm font-bold text-slate-700 dark:text-slate-200">+{speedBonus}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 col-span-2">
                  <div className="p-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-400">
                    <Clock size={14} />
                  </div>
                  <div className="flex flex-col">
                    <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase">Temps Économisé</p>
                    <p className="text-sm font-bold text-slate-700 dark:text-slate-200">{totalTimeSaved} secondes</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full mt-8 overflow-hidden transition-colors">
            <div 
              className={`h-full transition-all duration-1000 ${percentage >= 70 ? 'bg-green-500' : 'bg-red-500'}`}
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>

        {/* Action Sidebar */}
        <div className="bg-blue-600 dark:bg-blue-800 p-8 rounded-2xl shadow-lg text-white flex flex-col justify-between transition-colors">
          <div>
            <Target className="mb-2 opacity-80" />
            <h3 className="text-lg font-bold">Actions</h3>
            <p className="text-blue-100 text-sm mt-1">Gardez une trace de vos progrès.</p>
          </div>
          <div className="space-y-3 mt-6">
            <button 
              onClick={downloadPDF}
              className="w-full bg-white dark:bg-slate-100 text-blue-600 font-bold py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all hover:bg-blue-50 dark:hover:bg-white"
            >
              <FileText size={18} />
              Télécharger PDF
            </button>
            <button 
              onClick={downloadCSV}
              className="w-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all"
            >
              <Download size={18} />
              Exporter CSV
            </button>
            <button 
              onClick={onRetry}
              className="w-full bg-blue-700/50 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all"
            >
              <RotateCcw size={18} />
              Recommencer
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-md border border-slate-100 dark:border-slate-800 transition-colors">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp size={20} className="text-blue-600 dark:text-blue-400" />
            <h3 className="font-bold text-slate-800 dark:text-slate-100 text-lg">Précision par Catégorie</h3>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryStats} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#475569" opacity={0.1} />
                <XAxis type="number" domain={[0, 100]} hide />
                <YAxis dataKey="name" type="category" width={100} tick={{ fontSize: 10, fill: '#64748b' }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '12px', color: '#f1f5f9' }}
                  itemStyle={{ color: '#3b82f6' }}
                />
                <Bar dataKey="accuracy" radius={[0, 4, 4, 0]} barSize={24}>
                  {categoryStats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.accuracy >= 70 ? '#22c55e' : '#3b82f6'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-md border border-slate-100 dark:border-slate-800 transition-colors">
          <h3 className="font-bold text-slate-800 dark:text-slate-100 text-lg mb-6">Analyse de Performance</h3>
          
          <div className="space-y-6">
            <div>
              <p className="text-xs font-bold text-green-600 dark:text-green-500 uppercase tracking-widest mb-2">Points Forts</p>
              {strengths.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {strengths.map(s => (
                    <span key={s.name} className="px-3 py-1.5 bg-green-50 dark:bg-green-950/30 text-green-700 dark:text-green-400 text-sm font-semibold rounded-lg border border-green-100 dark:border-green-900/30">
                      {s.name}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-400 dark:text-slate-600 italic">Continuez à pratiquer pour identifier vos forces.</p>
              )}
            </div>

            <div>
              <p className="text-xs font-bold text-red-600 dark:text-red-500 uppercase tracking-widest mb-2">À Améliorer</p>
              {weaknesses.length > 0 ? (
                <div className="space-y-2">
                  {weaknesses.map(s => (
                    <div key={s.name} className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-950/30 rounded-xl border border-red-100 dark:border-red-900/30">
                      <span className="text-sm font-bold text-red-800 dark:text-red-300">{s.name}</span>
                      <span className="text-xs font-bold bg-red-200 dark:bg-red-900 text-red-800 dark:text-red-200 px-2 py-0.5 rounded-full">{s.accuracy}%</span>
                    </div>
                  ))}
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">Conseil: Révisez le chapitre sur les {weaknesses[0].name.toLowerCase()} dans le manuel 2011.</p>
                </div>
              ) : (
                <div className="p-3 bg-blue-50 dark:bg-blue-950/30 rounded-xl text-blue-700 dark:text-blue-300 text-sm font-medium">
                  Parfait ! Vous maîtrisez toutes les catégories testées.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-slate-800 dark:text-slate-100 text-xl">Révision des Réponses</h3>
        <div className="grid gap-4">
          {results.map((res, i) => {
            const q = questions[i];
            const correctChoice = q.choices.find(c => c.id === q.correctChoiceId);
            const userChoice = q.choices.find(c => c.id === res.userChoiceId);
            const remaining = QUIZ_TIMER_SECONDS - res.timeTaken;

            return (
              <div key={i} className={`p-6 rounded-2xl border bg-white dark:bg-slate-900 transition-all hover:shadow-md ${res.isCorrect ? 'border-green-100 dark:border-green-900/30' : 'border-red-100 dark:border-red-900/30'}`}>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex-1">
                    <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase">{q.category}</span>
                    <h4 className="font-bold text-slate-800 dark:text-slate-200 mt-1">{q.text}</h4>
                  </div>
                  {res.isCorrect ? (
                    <CheckCircle className="text-green-500 dark:text-green-400 shrink-0" />
                  ) : (
                    <XCircle className="text-red-500 dark:text-red-400 shrink-0" />
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className={`p-3 rounded-lg border ${res.isCorrect ? 'bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-900/30' : 'bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-900/30'}`}>
                    <div className="flex justify-between items-center mb-1">
                      <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase">Votre Réponse</p>
                      {res.isCorrect && (
                        <span className="text-[10px] font-black text-yellow-600 dark:text-yellow-400 flex items-center gap-0.5">
                          <Zap size={10} /> +{remaining * bonusPerSecond} Bonus
                        </span>
                      )}
                    </div>
                    <p className={`font-semibold ${res.isCorrect ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400'}`}>
                      {userChoice ? userChoice.text : 'Pas de réponse'}
                    </p>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 italic">Répondu en {res.timeTaken}s</p>
                  </div>
                  {!res.isCorrect && (
                    <div className="p-3 bg-green-50 dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-900/30">
                      <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase mb-1">Réponse Correcte</p>
                      <p className="font-semibold text-green-700 dark:text-green-400">
                        {correctChoice?.text}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ResultsView;
