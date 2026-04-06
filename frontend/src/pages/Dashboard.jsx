import { useState } from 'react';
import { Search, Sparkles, Wand2, TrendingUp, Clock, Play } from 'lucide-react';

const mockIdeas = [
  { id: 1, title: '3 Erreurs de débutant', hook: 'Si tu fais encore ça en 2024, arrête tout de suite !', format: 'Liste rapide', duration: '30s' },
  { id: 2, title: 'Comment commencer avec 0€', hook: 'La méthode exacte pour démarrer sans budget.', format: 'Face caméra', duration: '45s' },
  { id: 3, title: 'Mon secret de productivité', hook: 'Ce petit hack a doublé mes revenus.', format: 'Vlog / B-roll', duration: '60s' },
  { id: 4, title: 'Mythe vs Réalité', hook: 'On vous a menti sur ce sujet depuis des années...', format: 'Débunk', duration: '40s' },
  { id: 5, title: 'Le guide ultime', hook: 'Sauvegarde cette vidéo avant qu\'elle ne soit supprimée.', format: 'Tutoriel', duration: '60s' },
  { id: 6, title: 'L\'outil indispensable', hook: 'Cet outil gratuit remplacera tes abonnements.', format: 'Screen record', duration: '30s' },
];

const Dashboard = () => {
  const [niche, setNiche] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasGenerated, setHasGenerated] = useState(false);

  const handleGenerate = (e) => {
    e.preventDefault();
    if (!niche.trim()) return;
    
    setIsGenerating(true);
    // Simulate API Call
    setTimeout(() => {
      setIsGenerating(false);
      setHasGenerated(true);
    }, 2000);
  };

  return (
    <div className="flex flex-col h-full animate-in fade-in duration-500">
      
      <header className="mb-10">
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
          Trouve ton prochain <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-400 to-brand-600">hit viral</span>
        </h1>
        <p className="text-gray-400 text-lg max-w-xl">
          Entre ta niche et laisse notre IA générer 30 idées de contenu ultra-performantes, prêtes à être filmées.
        </p>
      </header>

      {/* Generator Form */}
      <div className="w-full max-w-2xl bg-[#18181b] border border-[#27272a] p-2 rounded-2xl flex items-center shadow-2xl relative z-10 mb-12">
        <div className="absolute -inset-1 bg-gradient-to-r from-brand-500 to-brand-700 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 -z-10"></div>
        <form onSubmit={handleGenerate} className="flex w-full items-center">
          <Search className="w-6 h-6 text-gray-500 ml-4 hidden sm:block" />
          <input
            type="text"
            placeholder="Ex: Fitness pour entrepreneurs, Recettes vegan..."
            value={niche}
            onChange={(e) => setNiche(e.target.value)}
            className="flex-1 bg-transparent border-none outline-none text-white px-4 py-3 text-lg placeholder-gray-600"
            disabled={isGenerating}
          />
          <button
            type="submit"
            disabled={isGenerating || !niche.trim()}
            className="bg-brand-600 hover:bg-brand-500 text-white px-6 py-3 rounded-xl font-semibold flex items-center space-x-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
          >
            {isGenerating ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <Wand2 className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            )}
            <span className="hidden sm:inline">{isGenerating ? 'Analyse...' : 'Générer'}</span>
          </button>
        </form>
      </div>

      {/* Generated Content Section */}
      {hasGenerated && (
        <div className="animate-in slide-in-from-bottom-8 opacity-0 fade-in duration-700 fill-mode-forwards">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold flex items-center">
              <Sparkles className="w-6 h-6 text-brand-400 mr-2" />
              Idées générées pour "{niche}"
            </h2>
            <div className="text-sm px-3 py-1 bg-[#27272a] text-brand-300 rounded-full border border-brand-500/20 font-medium">
              30 idées
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {mockIdeas.map((idea) => (
              <div
                key={idea.id}
                className="group relative bg-[#18181b] border border-[#27272a] hover:border-brand-500/50 rounded-2xl p-5 cursor-pointer transition-all duration-300 hover:shadow-[0_0_30px_-5px_rgba(168,85,247,0.15)] hover:-translate-y-1"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex space-x-2">
                    <span className="flex items-center text-xs font-medium bg-brand-500/10 text-brand-400 px-2.5 py-1 rounded-md">
                      <TrendingUp className="w-3.5 h-3.5 mr-1" />
                      Viral
                    </span>
                    <span className="flex items-center text-xs font-medium bg-[#27272a] text-gray-300 px-2.5 py-1 rounded-md">
                      <Clock className="w-3.5 h-3.5 mr-1" />
                      {idea.duration}
                    </span>
                  </div>
                  <button className="text-gray-500 hover:text-brand-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Play className="w-5 h-5" />
                  </button>
                </div>
                
                <h3 className="text-lg font-bold text-white mb-2 leading-tight">
                  {idea.title}
                </h3>
                
                <div className="mb-4">
                  <p className="text-sm text-gray-400 mb-1">Accroche (Hook) :</p>
                  <p className="text-sm font-medium text-brand-100 bg-brand-950/30 p-2.5 rounded-lg border border-brand-500/10">
                    "{idea.hook}"
                  </p>
                </div>
                
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-xs text-gray-500">{idea.format}</span>
                  <button className="text-sm text-brand-400 font-semibold hover:text-brand-300 transition-colors flex items-center">
                    Créer Script <Wand2 className="w-3.5 h-3.5 ml-1" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 text-center text-gray-500 text-sm">
            <p>24 autres idées ont été générées. <a href="#" className="text-brand-400 hover:underline">Voir le calendrier éditorial.</a></p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
