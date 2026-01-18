
import React, { useState, useEffect } from 'react';
import { User, Question, Category, QuizResult, Level, LicenseType, Difficulty, TestRecord, CategoryStat } from './types';
import { QUESTIONS, QUIZ_TIMER_SECONDS } from './constants';
import Registration from './components/Registration';
import QuizView from './components/QuizView';
import ResultsView from './components/ResultsView';
import DefinitionsView from './components/DefinitionsView';
import AdventureView from './components/AdventureView';
import ProfileView from './components/ProfileView';
import SignsReviewView from './components/SignsReviewView';
import Header from './components/Header';

const STORAGE_KEY = 'driving_pro_user_data';

function App() {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  });
  const [quizState, setQuizState] = useState<'IDLE' | 'STARTED' | 'FINISHED'>('IDLE');
  const [currentQuestions, setCurrentQuestions] = useState<Question[]>([]);
  const [results, setResults] = useState<QuizResult[]>([]);
  const [view, setView] = useState<'QUIZ' | 'DEFINITIONS' | 'ADVENTURE' | 'PROFILE' | 'SIGNS_REVIEW'>('QUIZ');
  const [activeLevel, setActiveLevel] = useState<Level | null>(null);
  const [lastSelectedCategory, setLastSelectedCategory] = useState<string>('Mixte');
  
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark' || 
        (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    }
  }, [user]);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  const exportData = () => {
    if (!user) return;
    const dataStr = JSON.stringify(user, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = `sauvegarde_conduite_${user.lastName}.json`;
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const importData = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const json = JSON.parse(e.target?.result as string);
        if (json.lastName && json.testHistory) {
          setUser(json);
          alert("Données importées avec succès !");
        } else {
          throw new Error("Format invalide");
        }
      } catch (err) {
        alert("Erreur lors de l'importation. Le fichier est peut-être corrompu.");
      }
    };
    reader.readAsText(file);
  };

  const shuffleArray = <T,>(array: T[]): T[] => {
    const newArr = [...array];
    for (let i = newArr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
    }
    return newArr;
  };

  const startQuiz = (userData: User, category: Category | 'All', difficulty: Difficulty | 'All' = 'All', isMockExam: boolean = false) => {
    if (user && (user.lastName === userData.lastName)) {
      setUser({
        ...user,
        firstName: userData.firstName,
        lastName: userData.lastName,
        licenseType: userData.licenseType
      });
    } else {
      setUser({
        ...userData,
        badges: userData.badges || [],
        streak: userData.streak || 0,
        totalTests: userData.totalTests || 0,
        testHistory: userData.testHistory || [],
        categoryStats: userData.categoryStats || {}
      });
    }
    
    setLastSelectedCategory(isMockExam ? 'Examen Blanc' : (category === 'All' ? 'Mixte' : category));
    
    let pool = [...QUESTIONS];
    const activeLicenseType = userData.licenseType || user?.licenseType;
    if (!isMockExam && activeLicenseType) {
      pool = pool.filter(q => !q.licenseTypes || q.licenseTypes.includes(activeLicenseType));
    }
    
    if (!isMockExam) {
      if (category !== 'All') pool = pool.filter(q => q.category === category);
      if (difficulty !== 'All') pool = pool.filter(q => q.difficulty === difficulty);
    }

    const shuffledPool = shuffleArray(pool);
    const selectedCount = isMockExam ? Math.min(shuffledPool.length, 20) : Math.min(shuffledPool.length, 10);
    const finalSet = shuffledPool.slice(0, selectedCount);

    if (finalSet.length === 0) {
      alert("Désolé, aucune question ne correspond à cette combinaison.");
      return;
    }

    setCurrentQuestions(finalSet);
    setResults([]);
    setQuizState('STARTED');
  };

  const startAdventureLevel = (level: Level) => {
    if (!user) return;
    setActiveLevel(level);
    startQuiz({ ...user }, level.category === 'Mixed' ? 'All' : level.category);
  };

  const finishQuiz = (finalResults: QuizResult[]) => {
    setResults(finalResults);
    setQuizState('FINISHED');

    if (!user) return;

    const correctCount = finalResults.filter(r => r.isCorrect).length;
    const isPass = (correctCount / currentQuestions.length) >= 0.7;
    const totalTimeSaved = finalResults.reduce((acc, r) => acc + (r.isCorrect ? QUIZ_TIMER_SECONDS - r.timeTaken : 0), 0);
    const isPerfect = correctCount === currentQuestions.length;
    
    const existingBadges = new Set(user.badges);
    const sessionBadges: string[] = [];
    
    let newStreak = isPass ? user.streak + 1 : 0;
    let newUnlocked = user.unlockedLevels;
    let newLives = user.lives;
    const newTotalTests = user.totalTests + 1;

    const checkBadge = (id: string) => {
      if (!existingBadges.has(id)) {
        existingBadges.add(id);
        sessionBadges.push(id);
      }
    };

    if (isPerfect) checkBadge('perfect');
    if (totalTimeSaved >= 100) checkBadge('speedster');
    if (newStreak >= 3) checkBadge('streak_3');
    if (newTotalTests >= 10) checkBadge('marathon');
    
    const isOnlySigns = currentQuestions.every(q => q.category === Category.SIGNS);
    if (isOnlySigns && isPerfect) checkBadge('category_master');

    let sessionXpEarned = 0;
    if (activeLevel) {
      if (isPass) {
        sessionXpEarned = activeLevel.rewardXp + (correctCount * 10);
        newUnlocked = Math.max(user.unlockedLevels, activeLevel.id + 1);
        if (activeLevel.id === 6) checkBadge('legend');
      } else {
        newLives = Math.max(0, user.lives - 1);
      }
    } else {
      if (isPass) sessionXpEarned = (correctCount * 5);
    }

    const updatedCategoryStats = { ...(user.categoryStats || {}) };
    finalResults.forEach((res, index) => {
      const q = currentQuestions[index];
      const cat = q.category;
      if (!updatedCategoryStats[cat]) updatedCategoryStats[cat] = { totalQuestions: 0, correctAnswers: 0 };
      updatedCategoryStats[cat].totalQuestions += 1;
      if (res.isCorrect) updatedCategoryStats[cat].correctAnswers += 1;
    });

    const testRecord: TestRecord = {
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString(),
      score: correctCount,
      total: currentQuestions.length,
      category: activeLevel ? activeLevel.title : lastSelectedCategory,
      isPass,
      xpEarned: sessionXpEarned,
      badgesEarned: sessionBadges
    };

    setUser({
      ...user,
      xp: user.xp + sessionXpEarned,
      unlockedLevels: newUnlocked,
      lives: newLives,
      streak: newStreak,
      totalTests: newTotalTests,
      badges: Array.from(existingBadges),
      testHistory: [testRecord, ...user.testHistory].slice(0, 50),
      categoryStats: updatedCategoryStats
    });
    
    setActiveLevel(null);
  };

  const resetQuiz = () => {
    setQuizState('IDLE');
    setResults([]);
    setActiveLevel(null);
  };

  const logout = () => {
    if (confirm("Voulez-vous vraiment supprimer vos données locales et vous déconnecter ?")) {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem('driving_pro_drive_token');
      setUser(null);
      resetQuiz();
      setView('QUIZ');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300 flex flex-col">
      <Header 
        user={user} 
        quizState={quizState} 
        view={view as any} 
        setView={setView as any} 
        onReset={logout}
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
      />
      
      <main className="flex-1 container mx-auto px-4 py-8 flex flex-col items-center">
        {view === 'DEFINITIONS' && <DefinitionsView />}
        {view === 'SIGNS_REVIEW' && <SignsReviewView />}
        
        {view === 'ADVENTURE' && (
          !user ? (
            <Registration onStart={startQuiz} mode="ADVENTURE" />
          ) : (
            quizState === 'STARTED' ? (
              <QuizView questions={currentQuestions} onFinish={finishQuiz} />
            ) : quizState === 'FINISHED' ? (
              <ResultsView user={user} questions={currentQuestions} results={results} onRetry={() => setQuizState('IDLE')} />
            ) : (
              <AdventureView user={user} onStartLevel={startAdventureLevel} />
            )
          )
        )}

        {view === 'QUIZ' && (
          <>
            {quizState === 'IDLE' && <Registration onStart={startQuiz} mode="QUIZ" initialUser={user || undefined} />}
            {quizState === 'STARTED' && <QuizView questions={currentQuestions} onFinish={finishQuiz} />}
            {quizState === 'FINISHED' && user && (
              <ResultsView user={user} questions={currentQuestions} results={results} onRetry={resetQuiz} />
            )}
          </>
        )}

        {view === 'PROFILE' && (
          !user ? (
            <Registration onStart={startQuiz} mode="QUIZ" />
          ) : (
            <ProfileView 
              user={user} 
              onExport={exportData} 
              onImport={importData}
              onLogout={logout}
            />
          )
        )}
      </main>

      <footer className="py-6 text-center text-slate-400 dark:text-slate-600 text-xs border-t dark:border-slate-900 bg-white dark:bg-slate-900 mt-auto">
        &copy; {new Date().getFullYear()} Benin-Togo Driving Pro. Guide Officiel BJ/TG.
      </footer>
    </div>
  );
}

export default App;
