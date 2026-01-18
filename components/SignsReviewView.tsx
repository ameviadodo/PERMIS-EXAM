
import React, { useState, useRef } from 'react';
// Fix: Import Info as InfoIcon to resolve "Cannot find name 'InfoIcon'" error.
import { ShieldAlert, BookOpen, Camera, Upload, Search, Info as InfoIcon, RefreshCcw, Sparkles, AlertTriangle, ShieldCheck, HelpCircle, ArrowUp, Bike, Cross, User, ArrowRight, RotateCw, WifiOff, Volume2, Utensils, Fuel, Phone, ArrowDownRight, ArrowLeft, Wind, Mountain, Baby, Ban, RefreshCcw as UTurn, Weight, Timer, Snowflake, MapPin, Bus, Navigation, Construction, TrainFront, AlertOctagon, Truck, Ruler, Milestone, Tent, Bed, PhoneCall, Zap, Lightbulb, Image as ImageIcon } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

// Bibliothèque étendue de panneaux de signalisation UEMOA
const SIGNS_LIBRARY = [
  // DANGER
  { id: 'd1', type: 'DANGER', name: 'Virage à droite', description: 'Annonce un virage dangereux à droite à 50m (ville) ou 150m (campagne).', icon: 'turn-right' },
  { id: 'd2', type: 'DANGER', name: 'Cédez le passage', description: 'Obligation de laisser passer les véhicules venant de la rue transversale.', icon: 'yield' },
  { id: 'd3', type: 'DANGER', name: 'Dos-d\'âne', description: 'Annonce une bosse ou un ralentisseur sur la chaussée.', icon: 'bump' },
  { id: 'd4', type: 'DANGER', name: 'Passage pour piétons', description: 'Annonce la proximité d\'un passage protégé pour piétons.', icon: 'pedestrian' },
  { id: 'd5', type: 'DANGER', name: 'Intersection', description: 'Annonce une intersection où s\'applique la priorité à droite.', icon: 'intersection-basic' },
  { id: 'd6', type: 'DANGER', name: 'Animaux domestiques', description: 'Annonce un risque de traversée d\'animaux (souvent bétail).', icon: 'animals' },
  { id: 'd7', type: 'DANGER', name: 'Chaussée glissante', description: 'Annonce une route qui peut devenir glissante (pluie, boue).', icon: 'slippery' },
  { id: 'd8', type: 'DANGER', name: 'Feux tricolores', description: 'Annonce une signalisation lumineuse de circulation.', icon: 'traffic-lights' },
  { id: 'd9', type: 'DANGER', name: 'Rétrécissement', description: 'La chaussée devient plus étroite des deux côtés.', icon: 'narrowing' },
  { id: 'd10', type: 'DANGER', name: 'Vent latéral', description: 'Annonce une zone où souffle souvent un vent latéral violent.', icon: 'side-wind' },
  { id: 'd11', type: 'DANGER', name: 'Chutes de pierres', description: 'Annonce un risque de présence de pierres sur la chaussée.', icon: 'falling-rocks' },
  { id: 'd12', type: 'DANGER', name: 'Enfants', description: 'Annonce la proximité d\'une école ou d\'un terrain de jeux.', icon: 'children' },
  { id: 'd13', type: 'DANGER', name: 'Travaux', description: 'Annonce une zone de chantier. Prudence et vitesse réduite.', icon: 'road-works' },
  { id: 'd14', type: 'DANGER', name: 'Passage à niveau', description: 'Annonce une traversée de voie ferrée sans barrière.', icon: 'train' },
  { id: 'd15', type: 'DANGER', name: 'Danger indéterminé', description: 'Annonce un danger pour lequel il\'existe pas de symbole spécifique.', icon: 'generic-danger' },
  
  // INTERDICTION
  { id: 'i1', type: 'INTERDICTION', name: 'Sens interdit', description: 'Interdit l\'accès à tous les véhicules dans ce sens.', icon: 'no-entry' },
  { id: 'i2', type: 'INTERDICTION', name: 'Arrêt obligatoire (STOP)', description: 'Impose l\'arrêt total du véhicule avant la ligne.', icon: 'stop' },
  { id: 'i3', type: 'INTERDICTION', name: 'Accès interdit aux cycles', description: 'Interdit la circulation des vélos et cycles sans moteur.', icon: 'no-bikes' },
  { id: 'i4', type: 'INTERDICTION', name: 'Interdiction de dépasser', description: 'Interdit de dépasser tous les véhicules à moteur (sauf 2 roues sans side-car).', icon: 'no-overtaking' },
  { id: 'i5', type: 'INTERDICTION', name: 'Usage avertisseur interdit', description: 'Interdiction de klaxonner sauf danger immédiat.', icon: 'no-horn' },
  { id: 'i6', type: 'INTERDICTION', name: 'Interdiction tourner gauche', description: 'Interdit de changer de direction vers la gauche.', icon: 'no-left-turn' },
  { id: 'i7', type: 'INTERDICTION', name: 'Limitation 50 km/h', description: 'Interdiction de dépasser la vitesse de 50 km/h.', icon: 'speed-50' },
  { id: 'i8', type: 'INTERDICTION', name: 'Stationnement interdit', description: 'Interdiction de stationner sur le côté du panneau.', icon: 'no-parking' },
  { id: 'i9', type: 'INTERDICTION', name: 'Demi-tour interdit', description: 'Interdit de faire demi-tour sur cette chaussée.', icon: 'no-u-turn' },
  { id: 'i10', type: 'INTERDICTION', name: 'Accès interdit aux camions', description: 'Interdit l\'accès aux véhicules de transport de marchandises.', icon: 'no-trucks' },
  { id: 'i11', type: 'INTERDICTION', name: 'Limitation de hauteur', description: 'Accès interdit aux véhicules dont la hauteur dépasse 3,5m.', icon: 'height-limit' },
  { id: 'i12', type: 'INTERDICTION', name: 'Fin de limitation de vitesse', description: 'Fin de la zone de limitation de vitesse précédemment signalée.', icon: 'end-speed-50' },
  
  // OBLIGATION
  { id: 'o1', type: 'OBLIGATION', name: 'Direction obligatoire', description: 'Impose de suivre la direction indiquée (tout droit).', icon: 'arrow-up' },
  { id: 'o2', type: 'OBLIGATION', name: 'Piste cyclable', description: 'Voie réservée exclusivement aux cycles.', icon: 'bike-lane' },
  { id: 'o3', type: 'OBLIGATION', name: 'Sens giratoire', description: 'Obligation de suivre le sens de rotation du carrefour.', icon: 'roundabout' },
  { id: 'o4', type: 'OBLIGATION', name: 'Tourner à gauche', description: 'Obligation de tourner à gauche à l\'intersection.', icon: 'turn-left' },
  { id: 'o5', type: 'OBLIGATION', name: 'Passer à droite', description: 'Obligation de contourner l\'obstacle par la droite.', icon: 'pass-right' },
  { id: 'o6', type: 'OBLIGATION', name: 'Vitesse mini (30 km/h)', description: 'Obligation de rouler au moins à la vitesse indiquée.', icon: 'min-speed-30' },
  
  // INDICATION
  { id: 'in1', type: 'INDICATION', name: 'Parking', description: 'Zone de stationnement autorisée.', icon: 'parking' },
  { id: 'in2', type: 'INDICATION', name: 'Hôpital', description: 'Indique la proximité d\'un hôpital ou d\'une clinique.', icon: 'hospital' },
  { id: 'in3', type: 'INDICATION', name: 'Poste de secours', description: 'Poste de premiers secours ou téléphone d\'urgence.', icon: 'first-aid' },
  { id: 'in4', type: 'INDICATION', name: 'Poste d\'essence', description: 'Station-service à proximité.', icon: 'gas-station' },
  { id: 'in5', type: 'INDICATION', name: 'Impasse', description: 'Rue sans issue pour les véhicules à moteur.', icon: 'dead-end' },
  { id: 'in6', type: 'INDICATION', name: 'Sens unique', description: 'Rue où la circulation se fait dans un seul sens.', icon: 'one-way' },
  { id: 'in7', type: 'INDICATION', name: 'Arrêt de bus', description: 'Emplacement réservé aux bus de ligne.', icon: 'bus-stop' },
  { id: 'in8', type: 'INDICATION', name: 'Station de taxi', description: 'Emplacement réservé au stationnement des taxis.', icon: 'taxi' },
  { id: 'in9', type: 'INDICATION', name: 'Hôtel', description: 'Présence d\'un établissement hôtelier à proximité.', icon: 'hotel' },
  { id: 'in10', type: 'INDICATION', name: 'Terrain de camping', description: 'Zone aménagée pour le camping et les caravanes.', icon: 'camping' },
];

const SignIcon: React.FC<{ type: string; icon: string; name: string }> = ({ type, icon, name }) => {
  const renderSymbol = () => {
    switch (icon) {
      // --- DANGER SYMBOLS ---
      case 'turn-right':
        return <path d="M40 75 V55 Q40 42 55 42 H72 M66 35 L76 42 L66 49" fill="none" stroke="black" strokeWidth="7" strokeLinecap="round" strokeJoin="round" />;
      case 'bump':
        return <path d="M25 75 H35 Q40 75 45 65 Q50 55 55 65 Q60 75 65 75 H75" fill="none" stroke="black" strokeWidth="7" strokeLinecap="round" strokeJoin="round" />;
      case 'pedestrian':
        return (
          <g transform="translate(30, 35) scale(0.8)">
            <rect x="5" y="45" width="40" height="6" fill="black" />
            <rect x="10" y="35" width="30" height="6" fill="black" />
            <circle cx="25" cy="10" r="6" fill="black" />
            <path d="M25 18 L25 35 L15 50 M25 35 L35 50 M25 22 L10 30 M25 22 L40 30" stroke="black" strokeWidth="5" fill="none" strokeLinecap="round" />
          </g>
        );
      case 'intersection-basic':
        return <path d="M50 35 V75 M30 55 H70" fill="none" stroke="black" strokeWidth="10" strokeLinecap="round" />;
      case 'animals':
        return (
          <g transform="translate(25, 45) scale(0.7)">
            <path d="M10 20 Q20 10 30 20 Q40 10 50 20 V40 H10 Z" fill="black" />
            <rect x="15" y="40" width="5" height="10" fill="black" />
            <rect x="40" y="40" width="5" height="10" fill="black" />
            <path d="M50 20 L60 10 L65 15 L55 25" fill="black" />
          </g>
        );
      case 'slippery':
        return (
          <g transform="translate(25, 45) scale(0.7)">
            <path d="M10 25 Q35 5 60 25" fill="none" stroke="black" strokeWidth="6" strokeLinecap="round" />
            <path d="M15 40 Q40 20 65 40" fill="none" stroke="black" strokeWidth="4" strokeLinecap="round" />
            <path d="M5 45 L20 35 M50 35 L65 45" fill="none" stroke="black" strokeWidth="4" strokeLinecap="round" />
          </g>
        );
      case 'traffic-lights':
        return (
          <g transform="translate(42, 35)">
            <rect x="0" y="0" width="16" height="45" fill="black" rx="2" />
            <circle cx="8" cy="8" r="5" fill="#ef4444" />
            <circle cx="8" cy="22.5" r="5" fill="#eab308" />
            <circle cx="8" cy="37" r="5" fill="#22c55e" />
          </g>
        );
      case 'narrowing':
        return (
          <g transform="translate(35, 35)">
            <path d="M0 45 L10 10 M30 45 L20 10" fill="none" stroke="black" strokeWidth="8" strokeLinecap="round" />
          </g>
        );
      case 'side-wind':
        return <g transform="translate(32, 32) scale(0.45)"><Wind size={80} className="text-black" strokeWidth={3} /></g>;
      case 'falling-rocks':
        return <g transform="translate(32, 32) scale(0.45)"><Mountain size={80} className="text-black" strokeWidth={3} /></g>;
      case 'children':
        return <g transform="translate(32, 32) scale(0.45)"><Baby size={80} className="text-black" strokeWidth={3} /></g>;
      case 'road-works':
        return <g transform="translate(32, 32) scale(0.45)"><Construction size={80} className="text-black" strokeWidth={3} /></g>;
      case 'train':
        return <g transform="translate(32, 32) scale(0.45)"><TrainFront size={80} className="text-black" strokeWidth={3} /></g>;
      case 'generic-danger':
        return <text x="50" y="75" fontSize="60" fontWeight="900" textAnchor="middle" fill="black">!</text>;

      // --- INTERDICTION SYMBOLS ---
      case 'no-entry':
        return <rect x="22" y="44" width="56" height="12" fill="white" rx="2" />;
      case 'stop':
        return <text x="50" y="63" fontSize="24" fontWeight="900" textAnchor="middle" fill="white" fontFamily="Inter, sans-serif" letterSpacing="-1">STOP</text>;
      case 'no-bikes':
        return (
          <g transform="translate(32, 32) scale(0.45)">
            <Bike size={80} className="text-black" strokeWidth={3} />
            <line x1="-20" y1="80" x2="100" y2="0" stroke="#ef4444" strokeWidth="15" strokeLinecap="round" />
          </g>
        );
      case 'no-overtaking':
        return (
          <g transform="translate(25, 40) scale(0.8)">
            <path d="M5 25 Q5 15 15 15 H35 Q45 15 45 25 V35 H5 Z" fill="black" />
            <path d="M10 15 V10 M40 15 V10" stroke="black" strokeWidth="4" />
            <g transform="translate(45, 0)">
              <path d="M5 25 Q5 15 15 15 H35 Q45 15 45 25 V35 H5 Z" fill="#ef4444" />
              <path d="M10 15 V10 M40 15 V10" stroke="#ef4444" strokeWidth="4" />
            </g>
          </g>
        );
      case 'no-horn':
        return (
          <g transform="translate(25, 35) scale(0.6)">
            <Volume2 size={80} className="text-black" strokeWidth={3} />
            <line x1="-10" y1="90" x2="90" y2="-10" stroke="#ef4444" strokeWidth="15" strokeLinecap="round" />
          </g>
        );
      case 'no-left-turn':
        return (
          <g transform="translate(25, 35) scale(0.7)">
            <path d="M60 70 V30 Q60 15 45 15 H10 M20 5 L5 15 L20 25" fill="none" stroke="black" strokeWidth="10" strokeLinecap="round" strokeJoin="round" />
            <line x1="0" y1="80" x2="80" y2="0" stroke="#ef4444" strokeWidth="12" strokeLinecap="round" />
          </g>
        );
      case 'speed-50':
        return <text x="50" y="68" fontSize="42" fontWeight="900" textAnchor="middle" fill="black" fontFamily="Inter, sans-serif">50</text>;
      case 'no-parking':
        return (
          <g>
            <circle cx="50" cy="50" r="35" fill="#2563eb" />
            <line x1="25" y1="25" x2="75" y2="75" stroke="#ef4444" strokeWidth="10" strokeLinecap="round" />
          </g>
        );
      case 'no-u-turn':
        return (
          <g transform="translate(32, 32) scale(0.45)">
            <UTurn size={80} className="text-black" strokeWidth={3} />
            <line x1="-10" y1="90" x2="90" y2="-10" stroke="#ef4444" strokeWidth="15" strokeLinecap="round" />
          </g>
        );
      case 'no-trucks':
        return <g transform="translate(32, 32) scale(0.45)"><Truck size={80} className="text-black" strokeWidth={3} /><line x1="-10" y1="90" x2="90" y2="-10" stroke="#ef4444" strokeWidth="15" strokeLinecap="round" /></g>;
      case 'height-limit':
        return <g transform="translate(50, 50)"><text x="0" y="10" fontSize="24" fontWeight="900" textAnchor="middle" fill="black">3.5m</text><path d="M-15 -18 L0 -28 L15 -18 M-15 18 L0 28 L15 18" stroke="black" strokeWidth="4" fill="none"/></g>;
      case 'end-speed-50':
        return (
          <g>
            <circle cx="50" cy="50" r="45" fill="white" stroke="#64748b" strokeWidth="2" />
            <text x="50" y="68" fontSize="42" fontWeight="900" textAnchor="middle" fill="#64748b" opacity="0.5">50</text>
            <line x1="20" y1="80" x2="80" y2="20" stroke="#64748b" strokeWidth="6" strokeLinecap="round" />
          </g>
        );

      // --- OBLIGATION SYMBOLS ---
      case 'arrow-up':
        return <path d="M50 80 V25 M35 40 L50 22 L65 40" fill="none" stroke="white" strokeWidth="8" strokeLinecap="round" strokeJoin="round" />;
      case 'bike-lane':
        return <g transform="translate(28, 28) scale(0.55)"><Bike size={80} className="text-white" strokeWidth={2.5} /></g>;
      case 'roundabout':
        return (
          <g transform="translate(25, 25) scale(1.1)">
             <path d="M22.5 5 A17.5 17.5 0 1 1 22.4 5" fill="none" stroke="white" strokeWidth="4" strokeDasharray="10 7" />
             <path d="M30 5 L36 11 L30 17" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" />
             <path d="M15 40 L9 34 L15 28" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" />
          </g>
        );
      case 'turn-left':
        return <path d="M70 50 H25 M40 35 L22 50 L40 65" fill="none" stroke="white" strokeWidth="8" strokeLinecap="round" strokeJoin="round" />;
      case 'pass-right':
        return <path d="M35 35 L65 65 M50 65 H65 V50" fill="none" stroke="white" strokeWidth="8" strokeLinecap="round" strokeJoin="round" />;
      case 'min-speed-30':
        return <text x="50" y="68" fontSize="42" fontWeight="900" textAnchor="middle" fill="white" fontFamily="Inter, sans-serif">30</text>;

      // --- INDICATION SYMBOLS ---
      case 'parking':
        return <text x="50" y="74" fontSize="58" fontWeight="900" textAnchor="middle" fill="white" fontFamily="Inter, sans-serif">P</text>;
      case 'hospital':
        return (
           <g transform="translate(30, 30) scale(0.5)">
             <text x="5" y="65" fontSize="75" fontWeight="900" fill="white" fontFamily="Inter">H</text>
             <path d="M100 20 V80 M70 50 H130" stroke="#ef4444" strokeWidth="18" strokeLinecap="round" />
           </g>
        );
      case 'first-aid':
        return <path d="M50 25 V75 M25 50 H75" stroke="white" strokeWidth="14" strokeLinecap="round" />;
      case 'gas-station':
        return <g transform="translate(32, 32) scale(0.45)"><Fuel size={80} className="text-white" strokeWidth={3} /></g>;
      case 'dead-end':
        return <g transform="translate(50, 50)"><path d="M0 30 V-15" fill="none" stroke="white" strokeWidth="12" /><rect x="-15" y="-25" width="30" height="10" fill="#ef4444" /></g>;
      case 'one-way':
        return <g transform="translate(32, 32) scale(0.45)"><Navigation size={80} className="text-white" strokeWidth={4} /></g>;
      case 'bus-stop':
        return <g transform="translate(32, 32) scale(0.45)"><Bus size={80} className="text-white" strokeWidth={3} /></g>;
      case 'taxi':
        return <g transform="translate(50, 50)"><text x="0" y="10" fontSize="28" fontWeight="900" textAnchor="middle" fill="white">TAXI</text></g>;
      case 'hotel':
        return <g transform="translate(32, 32) scale(0.45)"><Bed size={80} className="text-white" strokeWidth={3} /></g>;
      case 'camping':
        return <g transform="translate(32, 32) scale(0.45)"><Tent size={80} className="text-white" strokeWidth={3} /></g>;
      
      default:
        return <HelpCircle size={40} className="text-slate-200" />;
    }
  };

  // Proportions exactes des panneaux
  switch (type) {
    case 'DANGER':
      if (icon === 'yield') {
        return (
          <div className="relative w-28 h-28 flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full drop-shadow-2xl">
              <path d="M8 20 L92 20 L50 92 Z" fill="white" stroke="#ef4444" strokeWidth="9" strokeJoin="round" />
            </svg>
          </div>
        );
      }
      return (
        <div className="relative w-28 h-28 flex items-center justify-center">
          <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full drop-shadow-2xl">
            <path d="M50 8 L95 85 L5 85 Z" fill="white" stroke="#ef4444" strokeWidth="9" strokeJoin="round" />
            {renderSymbol()}
          </svg>
        </div>
      );
    case 'INTERDICTION':
      const isFullRed = icon === 'no-entry' || icon === 'stop';
      const isEndProhibition = icon.startsWith('end-');
      if (icon === 'stop') {
        return (
          <div className="relative w-28 h-28 flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full drop-shadow-2xl">
              <path d="M30 10 L70 10 L90 30 L90 70 L70 90 L30 90 L10 70 L10 30 Z" fill="#ef4444" stroke="white" strokeWidth="4" />
              {renderSymbol()}
            </svg>
          </div>
        );
      }
      return (
        <div className="relative w-28 h-28 flex items-center justify-center">
          <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full drop-shadow-2xl">
            {!isEndProhibition && <circle cx="50" cy="50" r="45" fill={isFullRed ? "#ef4444" : "white"} stroke="#ef4444" strokeWidth={isFullRed ? "0" : "10"} />}
            {renderSymbol()}
          </svg>
        </div>
      );
    case 'OBLIGATION':
      return (
        <div className="relative w-28 h-28 flex items-center justify-center">
          <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full drop-shadow-2xl">
            <circle cx="50" cy="50" r="46" fill="#2563eb" stroke="white" strokeWidth="4" />
            {renderSymbol()}
          </svg>
        </div>
      );
    case 'INDICATION':
      return (
        <div className="relative w-28 h-28 flex items-center justify-center">
          <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full drop-shadow-2xl">
            <rect x="5" y="5" width="90" height="90" rx="14" fill="#3b82f6" stroke="white" strokeWidth="5" />
            {renderSymbol()}
          </svg>
        </div>
      );
    default:
      return <div className="text-4xl p-6 bg-slate-100 rounded-full">❓</div>;
  }
};

const SignsReviewView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'LIBRARY' | 'AI_ANALYSIS'>('LIBRARY');
  const [selectedCategory, setSelectedCategory] = useState<string>('TOUS');
  const [analyzing, setAnalyzing] = useState(false);
  const [retryAttempt, setRetryAttempt] = useState(0);
  const [aiResult, setAiResult] = useState<{name: string, meaning: string, action: string} | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const cameraInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);

  const categories = ['TOUS', 'DANGER', 'INTERDICTION', 'OBLIGATION', 'INDICATION'];
  
  const filteredSigns = selectedCategory === 'TOUS' 
    ? SIGNS_LIBRARY 
    : SIGNS_LIBRARY.filter(s => s.type === selectedCategory);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
        setAiResult(null);
        setErrorMessage(null);
        setRetryAttempt(0);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeWithAI = async (attempt = 0) => {
    if (!previewImage) return;
    
    const MAX_RETRIES = 3;
    setAnalyzing(true);
    setRetryAttempt(attempt);
    if (attempt === 0) {
        setAiResult(null);
        setErrorMessage(null);
    }

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const base64Data = previewImage.split(',')[1];
      
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [
          {
            parts: [
              { inlineData: { data: base64Data, mimeType: 'image/jpeg' } },
              { text: `Agis en tant qu'expert du code de la route UEMOA (Bénin/Togo). Identifie ce panneau.
              Réponds UNIQUEMENT au format JSON avec ces clés : 
              "name" (Nom court du panneau), 
              "meaning" (Signification en une phrase simple de max 15 mots), 
              "action" (Conseil de sécurité de max 10 mots). 
              Le ton doit être direct et facile à mémoriser.` }
            ]
          }
        ],
        config: {
            responseMimeType: "application/json"
        }
      });

      const parsed = JSON.parse(response.text || "{}");
      setAiResult(parsed);
      setAnalyzing(false);
      setRetryAttempt(0);
    } catch (error: any) {
      console.error(`Gemini API Error (Attempt ${attempt + 1}):`, error);

      if (attempt < MAX_RETRIES) {
        const delay = Math.pow(2, attempt) * 1000;
        setTimeout(() => analyzeWithAI(attempt + 1), delay);
        return;
      }

      let userMessage = "Erreur technique. Réessayez.";
      if (!navigator.onLine) userMessage = "Hors-ligne. Vérifiez votre connexion.";
      
      setErrorMessage(userMessage);
      setAnalyzing(false);
      setRetryAttempt(0);
    }
  };

  return (
    <div className="w-full max-w-4xl space-y-6 animate-in fade-in duration-500 pb-12">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-black text-slate-800 dark:text-slate-100 flex items-center justify-center gap-3">
          <ShieldAlert className="text-red-600 dark:text-red-400" size={32} />
          Révision des Panneaux
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">Standards UEMOA - Bénin & Togo</p>
      </div>

      <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl w-full max-w-md mx-auto mb-10 shadow-inner transition-all border border-slate-200 dark:border-slate-700">
        <button 
          onClick={() => setActiveTab('LIBRARY')}
          className={`flex-1 py-3.5 rounded-xl text-sm font-black flex items-center justify-center gap-2 transition-all uppercase tracking-widest ${activeTab === 'LIBRARY' ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-md scale-[1.02]' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
        >
          <BookOpen size={18} />
          Bibliothèque
        </button>
        <button 
          onClick={() => setActiveTab('AI_ANALYSIS')}
          className={`flex-1 py-3.5 rounded-xl text-sm font-black flex items-center justify-center gap-2 transition-all uppercase tracking-widest ${activeTab === 'AI_ANALYSIS' ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-md scale-[1.02]' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
        >
          <Sparkles size={18} />
          Scanner AI
        </button>
      </div>

      {activeTab === 'LIBRARY' ? (
        <div className="space-y-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] transition-all border-2 ${selectedCategory === cat ? 'bg-blue-600 border-blue-600 text-white shadow-xl shadow-blue-500/20' : 'bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-100 dark:border-slate-700 hover:border-blue-200 dark:hover:border-blue-900/30'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredSigns.map(sign => (
              <div key={sign.id} className="bg-white dark:bg-slate-900 p-8 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-2xl transition-all group flex flex-col items-center text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1.5 opacity-20" style={{ 
                  backgroundColor: sign.type === 'DANGER' ? '#ef4444' : sign.type === 'INTERDICTION' ? '#ef4444' : sign.type === 'OBLIGATION' ? '#2563eb' : '#3b82f6' 
                }} />
                
                <h4 className="font-black text-slate-800 dark:text-slate-100 mb-8 uppercase text-xs tracking-tight min-h-[3rem] flex items-center leading-tight">
                  {sign.name}
                </h4>
                
                <div className="mb-10 transform group-hover:scale-110 group-hover:rotate-1 transition-all duration-500">
                  <SignIcon type={sign.type} icon={sign.icon} name={sign.name} />
                </div>
                
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed italic px-4">
                  {sign.description}
                </p>
                
                <div className="mt-auto pt-6 border-t border-slate-50 dark:border-slate-800 w-full mt-8 flex justify-center">
                  <span className={`text-[9px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest shadow-sm border ${
                    sign.type === 'DANGER' ? 'bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-400 border-amber-100 dark:border-amber-900/30' :
                    sign.type === 'INTERDICTION' ? 'bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-400 border-red-100 dark:border-red-900/30' :
                    sign.type === 'OBLIGATION' ? 'bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-400 border-blue-100 dark:border-blue-900/30' :
                    'bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 border-slate-100 dark:border-slate-700'
                  }`}>
                    {sign.type}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="max-w-2xl mx-auto space-y-8 animate-in slide-in-from-bottom-6 duration-700">
          <div className="bg-white dark:bg-slate-900 p-10 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 blur-3xl rounded-full" />
            
            <div className="text-center mb-10">
              <div className="bg-blue-600 w-20 h-20 rounded-[1.5rem] flex items-center justify-center mx-auto mb-6 text-white shadow-xl rotate-3">
                <Camera size={40} />
              </div>
              <h3 className="text-2xl font-black text-slate-800 dark:text-slate-100 tracking-tight uppercase">Scanner Flash AI</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 font-medium">Analyse instantanée pour mémoriser vite</p>
            </div>

            <div className="space-y-8">
              {!previewImage ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Option 1: Caméra */}
                  <label className="flex flex-col items-center justify-center h-56 border-4 border-dashed border-slate-100 dark:border-slate-800 rounded-[3.5rem] cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all group shadow-inner">
                    <Camera className="w-14 h-14 mb-4 text-slate-200 dark:text-slate-700 group-hover:scale-110 group-hover:text-blue-400 transition-all duration-300" />
                    <p className="mb-1 text-sm text-slate-500 dark:text-slate-400 font-black uppercase tracking-widest">Prendre Photo</p>
                    <p className="text-[10px] text-slate-400 font-medium tracking-tight">Utiliser la caméra</p>
                    <input ref={cameraInputRef} type="file" className="hidden" accept="image/*" capture="environment" onChange={handleImageUpload} />
                  </label>

                  {/* Option 2: Galerie / Importation */}
                  <label className="flex flex-col items-center justify-center h-56 border-4 border-dashed border-slate-100 dark:border-slate-800 rounded-[3.5rem] cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all group shadow-inner">
                    <ImageIcon className="w-14 h-14 mb-4 text-slate-200 dark:text-slate-700 group-hover:scale-110 group-hover:text-indigo-400 transition-all duration-300" />
                    <p className="mb-1 text-sm text-slate-500 dark:text-slate-400 font-black uppercase tracking-widest">Importer Image</p>
                    <p className="text-[10px] text-slate-400 font-medium tracking-tight">Depuis votre galerie</p>
                    <input ref={galleryInputRef} type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                  </label>
                </div>
              ) : (
                <div className="relative group">
                  <img src={previewImage} alt="Preview" className="w-full h-72 object-cover rounded-[3.5rem] border-4 border-white dark:border-slate-800 shadow-2xl transition-transform group-hover:scale-[1.01]" />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-[3.5rem] flex items-center justify-center">
                    <button 
                      onClick={() => {setPreviewImage(null); setAiResult(null); setErrorMessage(null);}}
                      className="bg-white/90 text-red-600 p-4 rounded-full shadow-2xl hover:scale-110 transition-all flex items-center gap-2 font-black uppercase text-xs tracking-widest"
                    >
                      <RefreshCcw size={20} />
                      Changer l'image
                    </button>
                  </div>
                </div>
              )}

              <button
                disabled={!previewImage || analyzing}
                onClick={() => analyzeWithAI(0)}
                className={`w-full py-5 rounded-[2rem] font-black uppercase tracking-widest text-sm flex items-center justify-center gap-4 transition-all transform ${
                  !previewImage || analyzing 
                    ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed shadow-none' 
                    : 'bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-2xl shadow-blue-500/30 hover:scale-[1.02] active:scale-95'
                }`}
              >
                {analyzing ? (
                   <>
                     <RotateCw className="animate-spin" size={20} />
                     {retryAttempt > 0 ? `Réessai ${retryAttempt}/3...` : "Analyse Expert..."}
                   </>
                ) : (
                   <>
                     <Zap size={20} fill="currentColor" className="animate-pulse" />
                     Identifier & Mémoriser
                   </>
                )}
              </button>
            </div>
          </div>

          {errorMessage && (
             <div className="p-6 bg-red-50 dark:bg-red-950/20 border-2 border-red-200 dark:border-red-900/30 rounded-3xl text-center text-red-600 dark:text-red-400 font-bold animate-in zoom-in-95">
                <AlertTriangle className="mx-auto mb-2" />
                {errorMessage}
             </div>
          )}

          {aiResult && (
            <div className="bg-white dark:bg-slate-900 rounded-[3rem] border-2 border-blue-500/10 dark:border-blue-400/10 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-500">
               {/* Fiche Flash Haut : Nom */}
               <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-8 text-white text-center">
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] opacity-80 mb-2">Identification Réussie</p>
                  <h4 className="text-3xl font-black uppercase tracking-tight leading-tight">
                    {aiResult.name}
                  </h4>
               </div>

               {/* Corps de la Fiche Flash */}
               <div className="p-10 space-y-8 relative">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 blur-2xl rounded-full" />
                  
                  {/* Signification */}
                  <div className="flex gap-6 relative z-10">
                     <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/50 rounded-2xl flex items-center justify-center text-blue-600 shrink-0 shadow-sm">
                        <InfoIcon size={28} />
                     </div>
                     <div className="space-y-1">
                        <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Signification</p>
                        <p className="text-lg font-bold text-slate-800 dark:text-slate-100 leading-tight">
                           {aiResult.meaning}
                        </p>
                     </div>
                  </div>

                  {/* Action / Conseil */}
                  <div className="flex gap-6 relative z-10">
                     <div className="w-14 h-14 bg-amber-100 dark:bg-amber-900/50 rounded-2xl flex items-center justify-center text-amber-600 shrink-0 shadow-sm">
                        <Lightbulb size={28} />
                     </div>
                     <div className="space-y-1">
                        <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Conseil Pro</p>
                        <p className="text-lg font-bold text-slate-800 dark:text-slate-100 leading-tight italic">
                           {aiResult.action}
                        </p>
                     </div>
                  </div>

                  {/* Bouton de validation de mémorisation */}
                  <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
                     <button 
                        onClick={() => {setAiResult(null); setPreviewImage(null);}}
                        className="w-full py-4 bg-slate-50 dark:bg-slate-800/50 hover:bg-emerald-50 dark:hover:bg-emerald-950/20 text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 font-black uppercase text-[10px] tracking-widest rounded-2xl transition-all flex items-center justify-center gap-2"
                     >
                        <ShieldCheck size={16} />
                        J'ai bien retenu ce panneau
                     </button>
                  </div>
               </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SignsReviewView;
