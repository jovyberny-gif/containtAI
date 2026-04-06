import { Play, Copy, Wand2, RefreshCw } from 'lucide-react';
import { useState } from 'react';

const ScriptGenerator = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="animate-in fade-in duration-500 max-w-4xl mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-extrabold mb-2">Générateur de Script</h1>
        <div className="flex items-center text-sm text-gray-400 breadcrumbs">
          <span>Idée #4</span>
          <span className="mx-2 text-[#27272a]">/</span>
          <span className="text-brand-400 font-medium">Mythe vs Réalité</span>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <div className="bg-[#18181b] border border-[#27272a] rounded-2xl p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
            
            <div className="flex justify-between items-center mb-6">
              <span className="px-3 py-1 bg-brand-500/10 text-brand-400 rounded-lg text-sm font-semibold border border-brand-500/20">
                Durée estimée: 45s - 60s
              </span>
              <div className="flex space-x-2">
                <button className="p-2 text-gray-400 hover:text-white hover:bg-[#27272a] rounded-lg transition-colors">
                  <RefreshCw className="w-5 h-5" />
                </button>
                <button className="p-2 bg-brand-600 hover:bg-brand-500 text-white rounded-lg transition-colors shadow-lg shadow-brand-500/20">
                  <Copy className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="prose prose-invert max-w-none">
              <h3 className="text-brand-300 font-bold text-center border-b border-[#27272a] pb-4 mb-4">
                [Accroche]
              </h3>
              <p className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
                On vous a menti sur la productivité depuis des années. Travailler plus NE VEUT PAS dire accomplir plus.
              </p>
              
              <h3 className="text-gray-500 font-bold text-center border-b border-[#27272a] pb-4 mb-4 mt-8">
                [Corps du script - Valeur]
              </h3>
              <p className="text-gray-300 leading-relaxed">
                <span className="text-brand-400 font-mono text-sm block mb-1">{"->"} Action visuelle : Montre ta todo list remplie, puis barre là avec un stylo rouge.</span>
                Le vrai secret des entrepreneurs qui réussissent, ce n'est pas la "hustle culture" où tu dors 4 heures par nuit. C'est la loi de Pareto, couplée avec le Deep Work.
                <br/><br/>
                80% de tes résultats proviennent de 20% de tes efforts. Et devine quoi ? Ces 20%, tu peux les plier en 3 heures de concentration absolue le matin, sans distraction, téléphone en mode avion.
              </p>

              <h3 className="text-gray-500 font-bold text-center border-b border-[#27272a] pb-4 mb-4 mt-8">
                [Call To Action]
              </h3>
              <p className="font-bold text-white">
                <span className="text-brand-400 font-mono text-sm block mb-1">{"->"} Action visuelle : Pointe l'écran du doigt.</span>
                Arrête de brasser du vent. Sauvegarde cette vidéo pour te rappeler de travailler intelligemment demain matin, et abonne-toi pour plus de hacks.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-[#0A0A0C] border border-[#27272a] rounded-2xl p-6">
            <h3 className="font-bold text-lg mb-4 flex items-center">
              <Wand2 className="w-5 h-5 mr-2 text-brand-400" />
              Téléprompteur Mode
            </h3>
            <p className="text-sm text-gray-400 mb-4">
              Lisez le script directement depuis votre écran avec un défilement automatique.
            </p>
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-full py-3 bg-white text-black font-bold rounded-xl flex justify-center items-center hover:bg-gray-200 transition-colors"
            >
              {isPlaying ? <span className="flex items-center"><div className="w-3 h-3 bg-red-500 rounded-sm mr-2 animate-pulse"/> Pause</span> : <span className="flex items-center"><Play className="w-4 h-4 mr-2" /> Lancer le prompteur</span>}
            </button>
          </div>
          
          <div className="bg-gradient-to-br from-brand-900/20 to-[#09090b] border border-brand-500/20 rounded-2xl p-6">
            <h4 className="font-semibold text-brand-400 mb-2">Astuce de tournage</h4>
            <p className="text-sm text-gray-400">
              Assurez-vous que l'éclairage de votre visage vient de devant. Prenez de l'énergie, parlez 15% plus vite que d'habitude pour garder l'audience captivée sur TikTok.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScriptGenerator;
