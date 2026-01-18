
export enum Category {
  GENERAL = 'Connaissance générale',
  SIGNS = 'Signes de la route',
  RULES = 'Règles de la route',
  PRIORITY = 'Priorités',
  MECHANICS = 'Mécanique',
  FIRST_AID = 'Secourisme',
  EQUIPMENT = 'Equipement',
  MAINTENANCE = 'Entretien',
  DOCS = 'Documents Administratifs'
}

export enum LicenseType {
  A = 'Catégorie A (Motos)',
  B = 'Catégorie B (Véhicules Légers)',
  C = 'Catégorie C (Poids Lourds)',
  D = 'Catégorie D (Transport en Commun)',
  F = 'Catégorie F (Handicap Physiques)'
}

export enum Difficulty {
  EASY = 'Facile',
  MEDIUM = 'Moyen',
  HARD = 'Difficile'
}

export interface Choice {
  id: string;
  text: string;
}

export interface Question {
  id: number;
  category: Category;
  difficulty: Difficulty;
  text: string;
  choices: Choice[];
  correctChoiceId: string;
  image?: string;
  explanation?: string;
  licenseTypes?: LicenseType[]; // Si undefined, s'applique à tous les permis
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
}

export interface TestRecord {
  id: string;
  date: string;
  score: number;
  total: number;
  category: string;
  isPass: boolean;
  xpEarned: number;
  badgesEarned: string[]; // IDs des badges obtenus lors de CE test
}

export interface CategoryStat {
  totalQuestions: number;
  correctAnswers: number;
}

export interface User {
  firstName: string;
  lastName: string;
  xp: number;
  level: number;
  lives: number;
  unlockedLevels: number;
  trophies: string[];
  badges: string[]; // IDs of earned badges
  streak: number;
  totalTests: number;
  licenseType?: LicenseType;
  testHistory: TestRecord[];
  categoryStats: Record<string, CategoryStat>;
}

export interface QuizResult {
  questionId: number;
  userChoiceId: string;
  isCorrect: boolean;
  timeTaken: number;
}

export interface Level {
  id: number;
  title: string;
  description: string;
  category: Category | 'Mixed';
  requiredXp: number;
  rewardXp: number;
  icon: string;
}
