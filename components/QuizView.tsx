
import React, { useState, useEffect, useRef } from 'react';
import { Question, QuizResult, Category } from '../types';
import { QUIZ_TIMER_SECONDS } from '../constants';
import { Clock, ArrowRight, Info, AlertTriangle, StopCircle, Info as InfoIcon, ArrowUp, MoveRight, CornerUpLeft, Ban, ShieldCheck, Bike, Truck, Zap, Droplets, Thermometer, Footprints, AlertCircle, CircleSlash, ArrowDownLeft, Car } from 'lucide-react';

interface QuizViewProps {
  questions: Question[];
  onFinish: (results: QuizResult[]) => void;
}

const RoadSituation: React.FC<{ question: Question }> = ({ question }) => {
  const { id, category, text } = question;

  const renderSign = () => {
    // Détermination visuelle basée sur le texte, la catégorie et l'ID
    const textLower = text.toLowerCase();
    
    // 1. DANGER (Triangle rouge)
    if (category === Category.SIGNS && (textLower.includes('danger') || textLower.includes('triangle') || id === 3 || id === 5)) {
      const isBump = textLower.includes('dos-d\'âne');
      const isTurn = textLower.includes('virage');
      
      return (
        <div className="relative flex flex-col items-center animate-in zoom-in-50 duration-500">
          <svg width="180" height="160" viewBox="0 0 120 110" className="drop-shadow-2xl">
            {/* Bordure rouge épaisse */}
            <path d="M60 10 L115 100 L5 100 Z" fill="#ef4444" />
            {/* Fond blanc interne */}
            <path d="M60 25 L100 92 L20 92 Z" fill="white" />
            {/* Symbole interne */}
            {isBump ? (
              <path d="M35 80 C 45 80, 45 65, 55 65 C 65 65, 65 80, 75 80" fill="none" stroke="black" strokeWidth="5" strokeLinecap="round" />
            ) : isTurn ? (
              <path d="M45 80 L45 65 Q 45 55, 65 55 L75 55" fill="none" stroke="black" strokeWidth="6" strokeLinecap="round" />
            ) : (
              <rect x="56" y="45" width="8" height="25" fill="black" rx="2" />
            )}
            {!isBump && !isTurn && <circle cx="60" cy="80" r="5" fill="black" />}
          </svg>
          <div className="mt-4 px-4 py-1.5 bg-white/90 dark:bg-slate-800/90 rounded-full border border-slate-200 dark:border-slate-700 shadow-sm">
             <p className="text-[10px] font-black text-red-600 uppercase tracking-[0.2em]">Signal Danger</p>
          </div>
        </div>
      );
    }

    // 2. INTERDICTION (Cercle rouge)
    if (category === Category.SIGNS && (textLower.includes('interdiction') || textLower.includes('interdit') || id === 4 || id === 1010)) {
      const isStop = textLower.includes('stop');
      const isBike = textLower.includes('vélo') || textLower.includes('cycle');
      
      if (isStop) {
        return (
          <div className="relative flex flex-col items-center animate-in zoom-in-50 duration-500">
            <svg width="150" height="150" viewBox="0 0 100 100" className="drop-shadow-2xl">
              <path d="M30 5 L70 5 L95 30 L95 70 L70 95 L30 95 L5 70 L5 30 Z" fill="#ef4444" stroke="white" strokeWidth="4" />
              <text x="50" y="62" fontSize="24" fontWeight="900" textAnchor="middle" fill="white" fontFamily="Inter, sans-serif">STOP</text>
            </svg>
            <div className="mt-4 px-4 py-1.5 bg-red-600 text-white rounded-full shadow-lg">
               <p className="text-[10px] font-black uppercase tracking-[0.2em]">Arrêt Obligatoire</p>
            </div>
          </div>
        );
      }

      return (
        <div className="relative flex flex-col items-center animate-in zoom-in-50 duration-500">
          <div className="w-36 h-36 rounded-full border-[12px] border-red-600 bg-white flex items-center justify-center shadow-2xl relative">
            {isBike ? (
               <div className="relative">
                 <Bike size={64} className="text-slate-800" />
                 <div className="absolute top-1/2 left-0 w-full h-2 bg-red-600 -rotate-45" />
               </div>
            ) : (
               <div className="w-full h-4 bg-red-600 rotate-45" />
            )}
          </div>
          <div className="mt-4 px-4 py-1.5 bg-white/90 dark:bg-slate-800/90 rounded-full border border-red-200 dark:border-red-900 shadow-sm">
             <p className="text-[10px] font-black text-red-600 uppercase tracking-[0.2em]">Interdiction</p>
          </div>
        </div>
      );
    }

    // 3. OBLIGATION (Cercle bleu)
    if (category === Category.SIGNS && (textLower.includes('obligation') || textLower.includes('bleu') || id === 2)) {
      return (
        <div className="relative flex flex-col items-center animate-in zoom-in-50 duration-500">
          <div className="w-36 h-36 rounded-full border-[6px] border-white bg-blue-600 flex items-center justify-center shadow-2xl relative">
            <ArrowUp size={80} strokeWidth={3} className="text-white" />
          </div>
          <div className="mt-4 px-4 py-1.5 bg-blue-600 text-white rounded-full shadow-lg">
             <p className="text-[10px] font-black uppercase tracking-[0.2em]">Obligation</p>
          </div>
        </div>
      );
    }

    // 4. PRIORITÉ (Losange jaune)
    if (category === Category.SIGNS && (textLower.includes('priorité') || textLower.includes('losange') || id === 1015)) {
      return (
        <div className="relative flex flex-col items-center animate-in zoom-in-50 duration-500">
          <div className="w-32 h-32 bg-white border-[8px] border-slate-900 rotate-45 shadow-2xl flex items-center justify-center">
             <div className="w-20 h-20 bg-yellow-400 border-[2px] border-slate-900" />
          </div>
          <div className="mt-10 px-4 py-1.5 bg-yellow-400 text-slate-900 rounded-full border-2 border-slate-900 shadow-sm">
             <p className="text-[10px] font-black uppercase tracking-[0.2em]">Route Prioritaire</p>
          </div>
        </div>
      );
    }

    // 5. PARKING / INDICATION (Carré bleu)
    if (category === Category.SIGNS && (textLower.includes('parking') || id === 1020)) {
      return (
        <div className="relative flex flex-col items-center animate-in zoom-in-50 duration-500">
          <div className="w-36 h-36 bg-blue-600 rounded-3xl border-[6px] border-white shadow-2xl flex items-center justify-center">
            <span className="text-8xl font-black text-white">P</span>
          </div>
          <div className="mt-4 px-4 py-1.5 bg-blue-600 text-white rounded-full shadow-lg">
             <p className="text-[10px] font-black uppercase tracking-[0.2em]">Indication</p>
          </div>
        </div>
      );
    }

    // 6. PRIORITÉS (Intersection diagram)
    if (category === Category.PRIORITY || id === 25) {
      return (
        <div className="relative w-64 h-64 bg-slate-300 dark:bg-slate-900 rounded-[3rem] overflow-hidden border-8 border-white dark:border-slate-800 shadow-2xl">
           <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-full h-20 bg-slate-700 dark:bg-slate-950" />
              <div className="absolute h-full w-20 bg-slate-700 dark:bg-slate-950" />
              <div className="absolute w-full h-1 border-t-2 border-dashed border-white/20" />
              <div className="absolute h-full w-1 border-l-2 border-dashed border-white/20" />
           </div>
           <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-10 h-16 bg-blue-600 rounded-lg border-2 border-blue-400 shadow-xl flex items-center justify-center text-white font-black">A</div>
           <div className="absolute right-4 top-1/2 -translate-y-1/2 w-16 h-10 bg-red-600 rounded-lg border-2 border-red-400 shadow-xl flex items-center justify-center text-white font-black">B</div>
           <div className="absolute top-2 left-2 bg-white/20 backdrop-blur-sm rounded-lg px-2 py-1">
              <p className="text-[8px] font-black text-white uppercase italic">Intersection</p>
           </div>
        </div>
      );
    }

    // 7. MÉCANIQUE (Voyants)
    if (category === Category.MECHANICS || id === 300) {
      const isTemp = textLower.includes('température') || textLower.includes('eau');
      return (
        <div className="flex flex-col items-center gap-6 animate-pulse">
          <div className="w-40 h-40 rounded-full border-8 border-slate-900 bg-slate-950 flex items-center justify-center shadow-inner relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent pointer-events-none" />
            {isTemp ? (
              <Thermometer size={80} className="text-red-500" strokeWidth={2} />
            ) : (
              <Zap size={80} className="text-yellow-500" strokeWidth={2} />
            )}
          </div>
          <div className="px-6 py-2 bg-slate-900 rounded-full border border-slate-700 shadow-xl">
             <p className={`text-xs font-black uppercase tracking-widest ${isTemp ? 'text-red-500' : 'text-yellow-500'}`}>Témoin Alert</p>
          </div>
        </div>
      );
    }

    // DEFAULT: SCÈNE DE ROUTE GÉNÉRIQUE
    return (
      <div className="relative w-full max-w-sm h-56 bg-sky-100 dark:bg-slate-950 rounded-[3rem] overflow-hidden border-8 border-white dark:border-slate-800 shadow-2xl group">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-400 via-blue-100 to-sky-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-950" />
        <div className="absolute bottom-0 w-full h-[45%] bg-slate-700 dark:bg-slate-900" />
        
        <svg className="absolute bottom-0 w-full h-[45%]" viewBox="0 0 100 50" preserveAspectRatio="none">
          <path d="M42 0 L58 0 L100 50 L0 50 Z" fill="#334155" />
          <line x1="50" y1="0" x2="50" y2="50" stroke="white" strokeWidth="1" strokeDasharray="4,6" opacity="0.6" />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="p-6 bg-white/30 dark:bg-black/40 backdrop-blur-md rounded-[2.5rem] border border-white/40 dark:border-white/10 flex flex-col items-center shadow-2xl transition-transform group-hover:scale-110">
             <Car className="text-white drop-shadow-xl mb-2" size={48} strokeWidth={1.5} />
             <span className="text-[10px] font-black text-white dark:text-slate-300 uppercase tracking-[0.3em]">Code Route BJ-TG</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col items-center justify-center py-6 w-full animate-in zoom-in-75 duration-500">
      {renderSign()}
    </div>
  );
};

const QuizView: React.FC<QuizViewProps> = ({ questions, onFinish }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [timeLeft, setTimeLeft] = useState(QUIZ_TIMER_SECONDS);
  const [results, setResults] = useState<QuizResult[]>([]);
  const timerRef = useRef<number | null>(null);

  const currentQuestion = questions[currentIndex];

  const handleNext = () => {
    if (!isAnswered && selectedChoiceId) {
      setIsAnswered(true);
      if (timerRef.current) window.clearInterval(timerRef.current);
      return;
    }

    const isCorrect = selectedChoiceId === currentQuestion.correctChoiceId;
    const newResult: QuizResult = {
      questionId: currentQuestion.id,
      userChoiceId: selectedChoiceId || '',
      isCorrect,
      timeTaken: QUIZ_TIMER_SECONDS - timeLeft
    };

    const updatedResults = [...results, newResult];
    setResults(updatedResults);

    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedChoiceId(null);
      setIsAnswered(false);
      setTimeLeft(QUIZ_TIMER_SECONDS);
    } else {
      onFinish(updatedResults);
    }
  };

  useEffect(() => {
    if (isAnswered) return;

    timerRef.current = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleNext();
          return QUIZ_TIMER_SECONDS;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
    };
  }, [currentIndex, isAnswered]);

  return (
    <div className="w-full max-w-2xl animate-in fade-in zoom-in-95 duration-300 px-4">
      <div className="mb-6 flex items-center justify-between">
        <div className="space-y-1">
          <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
            Question {currentIndex + 1} / {questions.length}
          </p>
          <div className="flex gap-1.5 h-2 w-48 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden transition-colors">
            {questions.map((_, i) => (
              <div 
                key={i} 
                className={`flex-1 transition-all duration-500 rounded-full ${i <= currentIndex ? (results[i]?.isCorrect ? 'bg-green-500' : (i === currentIndex ? 'bg-blue-600 animate-pulse' : 'bg-red-400')) : 'bg-transparent'}`}
              />
            ))}
          </div>
        </div>

        <div className={`flex items-center gap-2 px-4 py-2 rounded-2xl border-2 transition-all shadow-sm ${
          timeLeft <= 10 ? 'border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 scale-110' : 'border-blue-100 dark:border-blue-900/50 bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400'
        }`}>
          <Clock size={18} className={timeLeft <= 5 ? 'animate-bounce' : ''} />
          <span className="font-mono font-black text-xl">{timeLeft}s</span>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] shadow-2xl border border-slate-100 dark:border-slate-800 relative overflow-hidden transition-colors">
        {isAnswered && (
          <div className={`absolute top-0 left-0 w-2 h-full ${selectedChoiceId === currentQuestion.correctChoiceId ? 'bg-green-500' : 'bg-red-500'}`} />
        )}

        <div className="flex justify-between items-center mb-6">
          <span className="inline-block px-4 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-[10px] font-black rounded-full uppercase tracking-wider">
            {currentQuestion.category}
          </span>
          {isAnswered && (
             <span className={`text-xs font-bold px-3 py-1 rounded-full ${selectedChoiceId === currentQuestion.correctChoiceId ? 'bg-green-100 dark:bg-green-950/50 text-green-700 dark:text-green-400' : 'bg-red-100 dark:bg-red-950/50 text-red-700 dark:text-red-400'}`}>
               {selectedChoiceId === currentQuestion.correctChoiceId ? 'CORRECT' : 'INCORRECT'}
             </span>
          )}
        </div>

        <h3 className="text-2xl font-black text-slate-800 dark:text-slate-100 leading-tight mb-8">
          {currentQuestion.text}
        </h3>

        <div className="mb-10 min-h-[240px] flex items-center justify-center bg-slate-50/50 dark:bg-slate-800/50 rounded-[3rem] border-2 border-dashed border-slate-100 dark:border-slate-800 transition-colors shadow-inner overflow-hidden">
           <RoadSituation question={currentQuestion} />
        </div>

        <div className="space-y-4">
          {currentQuestion.choices.map((choice) => {
            const isSelected = selectedChoiceId === choice.id;
            const isCorrect = choice.id === currentQuestion.correctChoiceId;
            
            let variantClass = "border-slate-100 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 translate-y-0";
            if (isAnswered) {
              if (isCorrect) variantClass = "border-green-500 dark:border-green-600 bg-green-50 dark:bg-green-950/20 ring-4 ring-green-100 dark:ring-green-950/30 scale-[1.02] z-10 shadow-lg";
              else if (isSelected) variantClass = "border-red-500 dark:border-red-600 bg-red-50 dark:bg-red-950/20 opacity-80 ring-4 ring-red-100 dark:ring-red-950/30";
              else variantClass = "border-slate-100 dark:border-slate-800 opacity-40 scale-95";
            } else if (isSelected) {
              variantClass = "border-blue-600 dark:border-blue-500 bg-blue-50 dark:bg-blue-950/20 shadow-xl shadow-blue-100 dark:shadow-blue-950/10 -translate-y-1";
            }

            return (
              <button
                key={choice.id}
                disabled={isAnswered}
                onClick={() => setSelectedChoiceId(choice.id)}
                className={`w-full text-left p-5 rounded-2xl border-2 transition-all flex items-center justify-between group active:scale-[0.98] ${variantClass}`}
              >
                <div className="flex items-center gap-5">
                  <span className={`w-10 h-10 flex items-center justify-center rounded-xl font-black text-sm transition-all shadow-sm ${
                    isSelected ? (isAnswered ? (isCorrect ? 'bg-green-600 text-white' : 'bg-red-600 text-white') : 'bg-blue-600 text-white') : 'bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 text-slate-500 dark:text-slate-400'
                  }`}>
                    {choice.id.toUpperCase()}
                  </span>
                  <span className={`font-bold text-lg ${isSelected ? 'text-blue-900 dark:text-blue-200' : 'text-slate-700 dark:text-slate-300'}`}>
                    {choice.text}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {isAnswered && currentQuestion.explanation && (
          <div className="mt-8 p-6 bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/30 rounded-[2rem] flex gap-4 animate-in slide-in-from-top-4 duration-500">
            <div className="bg-blue-100 dark:bg-blue-900/50 p-2 rounded-full shrink-0 h-fit">
              <InfoIcon className="text-blue-600 dark:text-blue-400" size={20} />
            </div>
            <div>
              <p className="text-xs font-black text-blue-400 dark:text-blue-500 uppercase tracking-widest mb-1">Le saviez-vous ?</p>
              <p className="text-sm text-blue-900 dark:text-blue-200 font-medium leading-relaxed">
                {currentQuestion.explanation}
              </p>
            </div>
          </div>
        )}

        <div className="mt-10 pt-6 border-t border-slate-50 dark:border-slate-800 flex justify-end">
          <button
            onClick={handleNext}
            disabled={!selectedChoiceId}
            className={`px-10 py-4 rounded-2xl font-black uppercase tracking-widest text-sm flex items-center gap-3 transition-all transform hover:scale-105 active:scale-95 ${
              selectedChoiceId 
                ? 'bg-blue-600 dark:bg-blue-700 text-white shadow-2xl shadow-blue-200 dark:shadow-blue-950/20 hover:bg-blue-700 dark:hover:bg-blue-800' 
                : 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed'
            }`}
          >
            {!isAnswered ? 'Valider' : (currentIndex < questions.length - 1 ? 'Suivant' : 'Résultats')}
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuizView;
