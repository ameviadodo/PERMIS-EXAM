
import { Category, Question, Badge, Difficulty, LicenseType, Level } from './types';

export const BADGES: Badge[] = [
  { id: 'perfect', name: 'Le Perfectionniste', description: 'Obtenir 10/10 à un examen.', icon: '🎯', color: 'from-yellow-400 to-orange-500' },
  { id: 'speedster', name: 'Éclair Routier', description: 'Finir un test avec plus de 100s d\'avance au total.', icon: '⚡', color: 'from-blue-400 to-indigo-600' },
  { id: 'streak_3', name: 'Conducteur Assidu', description: 'Réussir 3 tests consécutifs.', icon: '🔥', color: 'from-orange-500 to-red-600' },
  { id: 'category_master', name: 'Maître des Signes', description: 'Réussir un test 100% Signes sans erreur.', icon: '🛑', color: 'from-red-400 to-pink-600' },
  { id: 'marathon', name: 'Marathonien', description: 'Compléter 10 tests au total.', icon: '🏃', color: 'from-emerald-400 to-teal-600' },
  { id: 'legend', name: 'Légende BJ/TG', description: 'Atteindre le niveau final de l\'aventure.', icon: '👑', color: 'from-purple-500 to-indigo-800' }
];

export const LEVELS: Level[] = [
  { id: 1, title: "L'Apprenti Citadin", description: "Bases et définitions essentielles.", category: Category.GENERAL, requiredXp: 0, rewardXp: 100, icon: "👶" },
  { id: 2, title: "Maître des Panneaux", description: "Décryptez la forêt de signaux.", category: Category.SIGNS, requiredXp: 70, rewardXp: 200, icon: "🛑" },
  { id: 3, title: "Priorité Absolue", description: "Gérez les intersections complexes.", category: Category.PRIORITY, requiredXp: 250, rewardXp: 300, icon: "⚠️" },
  { id: 4, title: "Expert Mécanique", description: "Entretien et sécurité technique.", category: Category.MAINTENANCE, requiredXp: 500, rewardXp: 400, icon: "🔧" },
  { id: 5, title: "Gardien de la Loi", description: "Documents et responsabilités.", category: Category.DOCS, requiredXp: 850, rewardXp: 500, icon: "📄" },
  { id: 6, title: "Légende du Bitume", description: "L'épreuve ultime (Mixte).", category: 'Mixed', requiredXp: 1300, rewardXp: 1000, icon: "🏆" },
];

export const QUESTIONS: Question[] = [
  // --- SIGNALISATION (SIGNS) ---
  {
    id: 1,
    category: Category.SIGNS,
    difficulty: Difficulty.EASY,
    text: "Quelles sont les quatre grandes familles de signalisations routières ?",
    choices: [
      { id: "a", text: "Verticale, Horizontale, Lumineuse et Signes des agents" },
      { id: "b", text: "Panneaux, Feux, Stop et Priorité" },
      { id: "c", text: "Lignes blanches, Flèches, Bornes et Balises" }
    ],
    correctChoiceId: "a",
    explanation: "La signalisation est divisée en quatre : Verticale (panneaux), Horizontale (marquage au sol), Lumineuse (feux) et les ordres donnés par les agents de police."
  },
  {
    id: 2,
    category: Category.SIGNS,
    difficulty: Difficulty.EASY,
    text: "Que signifie un panneau circulaire à fond bleu avec une flèche blanche ?",
    choices: [
      { id: "a", text: "Une indication de direction conseillée" },
      { id: "b", text: "Une obligation de suivre cette direction" },
      { id: "c", text: "Une interdiction de tourner" }
    ],
    correctChoiceId: "b",
    explanation: "Le cercle bleu indique une obligation. La flèche impose la direction à suivre."
  },
  {
    id: 5,
    category: Category.SIGNS,
    difficulty: Difficulty.MEDIUM,
    text: "À quelle distance est placé un panneau de danger hors agglomération ?",
    choices: [
      { id: "a", text: "50 mètres" },
      { id: "b", text: "100 mètres" },
      { id: "c", text: "150 mètres" }
    ],
    correctChoiceId: "c",
    explanation: "Hors agglomération, le danger est signalé 150m à l'avance à cause de la vitesse plus élevée."
  },
  {
    id: 1010,
    category: Category.SIGNS,
    difficulty: Difficulty.EASY,
    text: "Un panneau octogonal rouge écrit 'STOP' impose quoi ?",
    choices: [
      { id: "a", text: "Ralentir fortement" },
      { id: "b", text: "Marquer un temps d'arrêt complet à la ligne" },
      { id: "c", text: "Passer si la voie est libre" }
    ],
    correctChoiceId: "b",
    explanation: "Même sans trafic visible, l'arrêt des roues doit être total."
  },
  {
    id: 1017,
    category: Category.SIGNS,
    difficulty: Difficulty.HARD,
    text: "Une ligne continue au milieu de la route autorise-t-elle le dépassement ?",
    choices: [
      { id: "a", text: "Oui, si on va vite" },
      { id: "b", text: "Jamais, elle est infranchissable" },
      { id: "c", text: "Seulement pour doubler un vélo" }
    ],
    correctChoiceId: "b",
    explanation: "La ligne continue est l'équivalent d'un mur invisible. Son franchissement est une infraction grave."
  },
  {
    id: 1025,
    category: Category.SIGNS,
    difficulty: Difficulty.MEDIUM,
    text: "Que signifie un panonceau (petit panneau sous le panneau principal) représentant une flèche vers le haut ?",
    choices: [
      { id: "a", text: "Il indique que le panneau s'applique sur toute la longueur de la rue" },
      { id: "b", text: "Il indique que le danger ou la règle commence à partir du panneau" },
      { id: "c", text: "Il indique une direction obligatoire" }
    ],
    correctChoiceId: "b",
    explanation: "Une flèche verticale sur un panonceau indique l'étendue ou le point de départ de l'application de la signalisation."
  },

  // --- RÈGLES DE CONDUITE (RULES) ---
  {
    id: 10,
    category: Category.RULES,
    difficulty: Difficulty.EASY,
    text: "Quelle est la vitesse maximale autorisée en agglomération au Bénin/Togo ?",
    choices: [
      { id: "a", text: "40 km/h" },
      { id: "b", text: "50 km/h" },
      { id: "c", text: "60 km/h" }
    ],
    correctChoiceId: "b",
    explanation: "La limite standard en ville est de 50 km/h pour protéger les piétons et réduire les risques d'accidents mortels."
  },
  {
    id: 12,
    category: Category.RULES,
    difficulty: Difficulty.MEDIUM,
    text: "Peut-on dépasser par la droite ?",
    choices: [
      { id: "a", text: "Jamais" },
      { id: "b", text: "Oui, si le véhicule devant tourne à gauche et a laissé assez de place" },
      { id: "c", text: "Oui, sur l'autoroute si on va plus vite" }
    ],
    correctChoiceId: "b",
    explanation: "Le dépassement par la droite est exceptionnellement autorisé si le véhicule devant a signalé son intention de tourner à gauche et s'est déporté."
  },
  {
    id: 15,
    category: Category.RULES,
    difficulty: Difficulty.HARD,
    text: "Lors d'un freinage d'urgence avec un système ABS, que faut-il faire ?",
    choices: [
      { id: "a", text: "Pomper sur la pédale de frein pour éviter le blocage" },
      { id: "b", text: "Appuyer fort et maintenir la pression sur la pédale" },
      { id: "c", text: "Freiner uniquement avec le frein à main" }
    ],
    correctChoiceId: "b",
    explanation: "L'ABS gère seul le pompage. Pour son efficacité, il faut maintenir une pression maximale sur la pédale sans relâcher."
  },
  {
    id: 16,
    category: Category.RULES,
    difficulty: Difficulty.MEDIUM,
    text: "Quel est l'impact de l'alcool sur le champ visuel du conducteur ?",
    choices: [
      { id: "a", text: "Il l'élargit" },
      { id: "b", text: "Il le rétrécit (vision en tunnel)" },
      { id: "c", text: "Il n'a aucun impact" }
    ],
    correctChoiceId: "b",
    explanation: "L'alcool diminue la vision périphérique, forçant le conducteur à ne voir que ce qui est droit devant lui, augmentant le risque aux intersections."
  },

  // --- PRIORITÉS (PRIORITY) ---
  {
    id: 25,
    category: Category.PRIORITY,
    difficulty: Difficulty.EASY,
    text: "À une intersection sans signalisation, qui a la priorité ?",
    choices: [
      { id: "a", text: "Le plus gros véhicule" },
      { id: "b", text: "Le véhicule venant de la droite" },
      { id: "c", text: "Le véhicule qui circule sur l'axe le plus large" }
    ],
    correctChoiceId: "b",
    explanation: "En l'absence de panneaux, la règle de la priorité à droite s'applique par défaut dans l'espace UEMOA."
  },
  {
    id: 28,
    category: Category.PRIORITY,
    difficulty: Difficulty.HARD,
    text: "Dans un carrefour à sens giratoire sans panneau de priorité, qui passe en premier ?",
    choices: [
      { id: "a", text: "Ceux qui sont déjà engagés dans l'anneau" },
      { id: "b", text: "Ceux qui arrivent de l'extérieur (priorité à droite)" },
      { id: "c", text: "Ceux qui vont tout droit" }
    ],
    correctChoiceId: "b",
    explanation: "Sans panneau 'Cédez le passage' à l'entrée, c'est la priorité à droite classique qui s'applique, donc ceux qui arrivent de l'extérieur sont prioritaires."
  },

  // --- MÉCANIQUE ET ENTRETIEN (MECHANICS / MAINTENANCE) ---
  {
    id: 300,
    category: Category.MECHANICS,
    difficulty: Difficulty.EASY,
    text: "Si le voyant de batterie s'allume en roulant, cela signifie :",
    choices: [
      { id: "a", text: "La batterie est pleine" },
      { id: "b", text: "L'alternateur ne charge plus la batterie" },
      { id: "c", text: "Il faut changer les bougies" }
    ],
    correctChoiceId: "b",
    explanation: "Ce voyant indique un défaut de charge. La voiture finira par s'arrêter dès que la batterie sera vide."
  },
  {
    id: 305,
    category: Category.MECHANICS,
    difficulty: Difficulty.HARD,
    text: "Qu'est-ce que l'aquaplanage (ou hydroplanage) ?",
    choices: [
      { id: "a", text: "Une technique pour laver ses pneus en roulant" },
      { id: "b", text: "La perte d'adhérence totale due à une pellicule d'eau entre le pneu et la route" },
      { id: "c", text: "Le refroidissement du moteur par l'eau de pluie" }
    ],
    correctChoiceId: "b",
    explanation: "L'eau ne peut plus être évacuée par les rainures du pneu, le véhicule flotte et devient incontrôlable."
  },
  {
    id: 5005,
    category: Category.MAINTENANCE,
    difficulty: Difficulty.MEDIUM,
    text: "Un pneu sous-gonflé provoque principalement :",
    choices: [
      { id: "a", text: "Une baisse de la consommation de carburant" },
      { id: "b", text: "Un risque d'éclatement et une usure prématurée des bords" },
      { id: "c", text: "Une meilleure tenue de route sous la pluie" }
    ],
    correctChoiceId: "b",
    explanation: "Le sous-gonflage fait chauffer le pneu anormalement, augmentant considérablement le risque d'éclatement."
  },

  // --- SECOURISME (FIRST AID) ---
  {
    id: 450,
    category: Category.FIRST_AID,
    difficulty: Difficulty.EASY,
    text: "Quelle est la première chose à faire en arrivant sur un accident ?",
    choices: [
      { id: "a", text: "Appeler les secours immédiatement" },
      { id: "b", text: "Protéger les lieux pour éviter un sur-accident" },
      { id: "c", text: "Extraire les blessés des véhicules" }
    ],
    correctChoiceId: "b",
    explanation: "Protéger, Alerter, Secourir (P.A.S). La sécurité est la priorité pour ne pas aggraver la situation."
  },

  // --- DOCUMENTS ET ADMINISTRATIF (DOCS) ---
  {
    id: 805,
    category: Category.DOCS,
    difficulty: Difficulty.MEDIUM,
    text: "Au Bénin/Togo, quel document prouve que le véhicule est techniquement apte à circuler ?",
    choices: [
      { id: "a", text: "La carte grise" },
      { id: "b", text: "Le certificat de visite technique" },
      { id: "c", text: "Le permis de conduire" }
    ],
    correctChoiceId: "b",
    explanation: "La visite technique est obligatoire et périodique pour garantir la sécurité de tous les usagers."
  },

  // --- ÉQUIPEMENT (EQUIPMENT) ---
  {
    id: 900,
    category: Category.EQUIPMENT,
    difficulty: Difficulty.EASY,
    text: "Le triangle de pré-signalisation doit être placé à quelle distance minimum d'un véhicule en panne ?",
    choices: [
      { id: "a", text: "10 mètres" },
      { id: "b", text: "30 mètres" },
      { id: "c", text: "100 mètres" }
    ],
    correctChoiceId: "b",
    explanation: "Il doit être visible à une distance suffisante (30m minimum) pour que les autres usagers puissent ralentir."
  },

  // --- SPÉCIFIQUE TRANSPORT EN COMMUN (CATÉGORIE D) ---
  {
    id: 3005,
    category: Category.RULES,
    difficulty: Difficulty.MEDIUM,
    licenseTypes: [LicenseType.D],
    text: "Quelle est la limite légale d'alcoolémie pour un conducteur de transport en commun (période probatoire exclue) ?",
    choices: [
      { id: "a", text: "0,5 g/l de sang" },
      { id: "b", text: "0,2 g/l de sang" },
      { id: "c", text: "0,0 g/l de sang" }
    ],
    correctChoiceId: "b",
    explanation: "La tolérance est beaucoup plus basse pour les professionnels du transport de personnes pour garantir une sécurité maximale."
  },
  {
    id: 3010,
    category: Category.DOCS,
    difficulty: Difficulty.HARD,
    licenseTypes: [LicenseType.D],
    text: "Qu'est-ce qu'une 'feuille de route' pour un chauffeur de car interurbain ?",
    choices: [
      { id: "a", text: "Un plan de la ville" },
      { id: "b", text: "Un document listant les passagers, le trajet et les horaires" },
      { id: "c", text: "Un permis spécial de circuler la nuit" }
    ],
    correctChoiceId: "b",
    explanation: "Elle permet le suivi administratif et sécuritaire du voyage et des personnes transportées."
  },
  {
    id: 3015,
    category: Category.EQUIPMENT,
    difficulty: Difficulty.MEDIUM,
    licenseTypes: [LicenseType.D],
    text: "Dans un bus, où doit se trouver obligatoirement la boîte de premiers secours ?",
    choices: [
      { id: "a", text: "Dans le coffre à bagages" },
      { id: "b", text: "À un endroit visible et facilement accessible par le conducteur ou les passagers" },
      { id: "c", text: "Sous le siège du chauffeur uniquement" }
    ],
    correctChoiceId: "b",
    explanation: "En cas d'urgence, chaque seconde compte. Son emplacement doit être signalé et libre d'accès."
  },

  // --- SPÉCIFIQUE HANDICAP (CATÉGORIE F) ---
  {
    id: 4010,
    category: Category.DOCS,
    difficulty: Difficulty.MEDIUM,
    licenseTypes: [LicenseType.F],
    text: "Pour obtenir ou renouveler un permis F, quel examen est impératif ?",
    choices: [
      { id: "a", text: "Un test de vitesse pure" },
      { id: "b", text: "Une visite devant une commission médicale agréée" },
      { id: "c", text: "Un examen de vue simple chez l'opticien" }
    ],
    correctChoiceId: "b",
    explanation: "La commission évalue l'aptitude physique et définit les aménagements nécessaires sur le véhicule."
  },
  {
    id: 4015,
    category: Category.MECHANICS,
    difficulty: Difficulty.HARD,
    licenseTypes: [LicenseType.F],
    text: "Quelle modification est courante sur une moto pour handicapé (Permis F appliqué aux deux/trois roues) ?",
    choices: [
      { id: "a", text: "L'ajout de stabilisateurs latéraux ou transformation en tricycle" },
      { id: "b", text: "Le retrait des rétroviseurs" },
      { id: "c", text: "L'augmentation du volume sonore du klaxon" }
    ],
    correctChoiceId: "a",
    explanation: "Les transformations permettent d'assurer l'équilibre et le contrôle total du véhicule malgré le handicap."
  },
  {
    id: 4020,
    category: Category.EQUIPMENT,
    difficulty: Difficulty.EASY,
    licenseTypes: [LicenseType.F],
    text: "Une boule sur le volant est-elle autorisée pour un conducteur valide ?",
    choices: [
      { id: "a", text: "Oui, c'est plus pratique pour les créneaux" },
      { id: "b", text: "Non, sauf si elle est mentionnée comme aménagement obligatoire sur le permis de conduire" },
      { id: "c", text: "Seulement sur les camions" }
    ],
    correctChoiceId: "b",
    explanation: "Tout aménagement spécial doit être homologué et justifié par une mention restrictive sur le permis de conduire."
  },

  // --- POIDS LOURDS (CATÉGORIE C) REVISITÉ ---
  {
    id: 2010,
    category: Category.RULES,
    difficulty: Difficulty.HARD,
    licenseTypes: [LicenseType.C],
    text: "Quelle est la distance de freinage d'un camion chargé à 80km/h par rapport à une voiture ?",
    choices: [
      { id: "a", text: "À peu près la même" },
      { id: "b", text: "Environ 2 fois plus longue" },
      { id: "c", text: "Elle est plus courte grâce aux freins puissants" }
    ],
    correctChoiceId: "b",
    explanation: "L'inertie due à la masse imposante du chargement augmente drastiquement la distance nécessaire pour arrêter le véhicule."
  },
  {
    id: 2015,
    category: Category.MECHANICS,
    difficulty: Difficulty.MEDIUM,
    licenseTypes: [LicenseType.C],
    text: "Que signifie un 'voyant de desserrage de frein de parc' qui reste allumé ?",
    choices: [
      { id: "a", text: "Le camion est prêt à rouler" },
      { id: "b", text: "Les freins arrière sont toujours bloqués par manque de pression d'air" },
      { id: "c", text: "Il n'y a plus de plaquettes de frein" }
    ],
    correctChoiceId: "b",
    explanation: "Sur les poids lourds, les freins sont maintenus serrés par des ressorts et libérés par l'air comprimé. Sans assez d'air, le véhicule ne peut pas avancer."
  }
];

export const QUIZ_TIMER_SECONDS = 30;
