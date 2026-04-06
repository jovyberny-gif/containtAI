import { Check, Zap, Sparkles } from 'lucide-react';

const Pricing = () => {
  return (
    <div className="animate-in fade-in duration-500 max-w-5xl mx-auto py-12">
      <div className="text-center mb-16 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-brand-500/10 rounded-full blur-3xl transform"></div>
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 relative z-10">
          Des contenus qui convertissent,<br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-400 to-white">
            une tarification évidente.
          </span>
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto relative z-10">
          Passez à la vitesse supérieure et devenez une machine à buzz. Sans engagement, annulez à tout moment.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {/* Free Plan */}
        <div className="bg-[#09090b] border border-[#27272a] rounded-3xl p-8 flex flex-col relative z-10">
          <h2 className="text-2xl font-bold mb-2">Découverte</h2>
          <div className="flex items-baseline mb-6">
            <span className="text-4xl font-extrabold">0€</span>
            <span className="text-gray-500 ml-2">/mois</span>
          </div>
          <p className="text-sm text-gray-400 mb-8 pb-8 border-b border-[#27272a]">
            Parfait pour tester la puissance de notre IA gpt-4 sur votre niche.
          </p>
          
          <ul className="space-y-4 mb-8 flex-1">
            <li className="flex items-start">
              <Check className="w-5 h-5 text-gray-400 mr-3 shrink-0" />
              <span className="text-gray-300">5 générations d'idées par mois</span>
            </li>
            <li className="flex items-start">
              <Check className="w-5 h-5 text-gray-400 mr-3 shrink-0" />
              <span className="text-gray-300">Accès au calendrier éditorial</span>
            </li>
            <li className="flex items-start opacity-40">
              <Check className="w-5 h-5 text-gray-600 mr-3 shrink-0" />
              <span className="text-gray-500">Génération automatique des scripts</span>
            </li>
            <li className="flex items-start opacity-40">
              <Check className="w-5 h-5 text-gray-600 mr-3 shrink-0" />
              <span className="text-gray-500">Support prioritaire 24/7</span>
            </li>
          </ul>
          
          <button className="w-full py-4 text-white border border-[#27272a] hover:bg-[#27272a] font-bold rounded-xl transition-colors">
            Plan Actuel
          </button>
        </div>

        {/* Pro Plan */}
        <div className="bg-[#18181b] border-2 border-brand-500 rounded-3xl p-8 flex flex-col relative transform md:-translate-y-4 shadow-[0_0_50px_-12px_rgba(168,85,247,0.3)] z-20">
          <div className="absolute top-0 right-8 transform -translate-y-1/2">
            <div className="bg-gradient-to-r from-brand-400 to-brand-600 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center shadow-lg uppercase tracking-wider">
              <Sparkles className="w-3 h-3 mr-1" />
              Le plus populaire
            </div>
          </div>
          
          <h2 className="text-2xl font-bold mb-2 flex items-center text-brand-400">
            Créateur Pro
            <Zap className="w-5 h-5 ml-2 fill-brand-400" />
          </h2>
          <div className="flex items-baseline mb-6">
            <span className="text-5xl font-extrabold text-white">9€</span>
            <span className="text-gray-400 ml-2">/mois</span>
          </div>
          <p className="text-sm text-gray-400 mb-8 pb-8 border-b border-[#27272a]">
            L'arsenal complet pour dominer les algorithmes sans perdre de temps.
          </p>
          
          <ul className="space-y-4 mb-8 flex-1">
            <li className="flex items-start">
              <Check className="w-5 h-5 text-brand-400 mr-3 shrink-0" />
              <span className="text-white font-medium">Générations illimitées d'idées</span>
            </li>
            <li className="flex items-start">
              <Check className="w-5 h-5 text-brand-400 mr-3 shrink-0" />
              <span className="text-white font-medium">Création de scripts 60s en 1 clic</span>
            </li>
            <li className="flex items-start">
              <Check className="w-5 h-5 text-brand-400 mr-3 shrink-0" />
              <span className="text-white font-medium">Calendrier éditorial exportable complet</span>
            </li>
            <li className="flex items-start">
              <Check className="w-5 h-5 text-brand-400 mr-3 shrink-0" />
              <span className="text-white font-medium">Support prioritaire</span>
            </li>
          </ul>
          
          <button className="w-full py-4 bg-white text-black hover:bg-gray-200 font-bold rounded-xl transition-all shadow-lg hover:shadow-white/20 transform hover:-translate-y-1">
            Passer Pro pour 9€/mois
          </button>
        </div>
      </div>
      
      <div className="mt-16 text-center text-sm text-gray-500">
        Paiement sécurisé par Stripe. Vous pouvez annuler votre abonnement à tout moment en 1 simple clic.
      </div>
    </div>
  );
};

export default Pricing;
