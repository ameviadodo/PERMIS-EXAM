
import React from 'react';
import { BookOpen, ChevronRight, Info } from 'lucide-react';

const SECTIONS = [
  {
    title: "Quelques Définitions",
    items: [
      { term: "Le code de la route", definition: "Ensemble des conventions et protocoles destinés à faciliter une circulation routière sûre et rapide." },
      { term: "La route", definition: "Passage aménagé ouvert à la circulation publique. En ville, elle devient une rue." },
      { term: "L'autoroute", definition: "Route à deux chaussées séparées par un terre-plein central, sans intersection, accès limité." },
      { term: "Agglomération", definition: "Espace sur lequel sont groupés des immeubles bâtis rapprochés." }
    ]
  },
  {
    title: "Signalisations",
    items: [
      { term: "Panneaux de danger", definition: "Forme triangulaire, listel rouge. Implantés à 50m en ville et 150m en campagne." },
      { term: "Prescriptions absolues", definition: "Interdiction (Rond rouge), Obligation (Rond bleu), Fin d'obligation (Barré rouge), Fin d'interdiction (Barré noir)." },
      { term: "Balises", definition: "Dispositifs implantés pour signaler la position d'un obstacle ou un virage (virage, intersection, délinéateurs)." }
    ]
  },
  {
    title: "Véhicules Prioritaires",
    items: [
      { term: "Types", definition: "Police, Gendarmerie, Sapeurs-pompiers, SAMU/SMUR." },
      { term: "Condition", definition: "Un véhicule est prioritaire uniquement lorsqu'il est en mission et fait usage de ses avertisseurs sonores/lumineux." }
    ]
  },
  {
    title: "Catégories de Permis",
    items: [
      { term: "Permis B", definition: "Véhicules <= 3,5 tonnes, max 8 places (hors conducteur). Âge min: 18 ans." },
      { term: "Permis A1", definition: "Vélomoteur/Cyclomoteur <= 75cm3. Âge min: 16 ans." },
      { term: "Permis C", definition: "Transport de marchandises > 3,5 tonnes (PTAC jusqu'à 18 tonnes)." },
      { term: "Permis F", definition: "Spécialement destiné aux handicapés physiques." }
    ]
  }
];

const DefinitionsView: React.FC = () => {
  return (
    <div className="w-full max-w-4xl space-y-6 animate-in fade-in duration-500">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-black text-slate-800 dark:text-slate-100 flex items-center justify-center gap-3">
          <BookOpen className="text-blue-600 dark:text-blue-400" size={32} />
          Guide Théorique
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">Manuel du candidat - Édition 2011</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SECTIONS.map((section, idx) => (
          <div key={idx} className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden transition-colors">
            <div className="bg-slate-50 dark:bg-slate-800/50 px-6 py-4 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider text-sm">{section.title}</h3>
            </div>
            <div className="p-6 space-y-4">
              {section.items.map((item, i) => (
                <div key={i} className="group">
                  <div className="flex items-start gap-3">
                    <div className="mt-1 bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 p-1 rounded-md">
                      <Info size={14} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-700 dark:text-slate-300 text-sm mb-1">{item.term}</h4>
                      <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{item.definition}</p>
                    </div>
                  </div>
                  {i < section.items.length - 1 && <div className="mt-4 border-b border-slate-50 dark:border-slate-800" />}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DefinitionsView;
