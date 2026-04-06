import { Calendar as CalendarIcon, CheckCircle2, Circle } from 'lucide-react';

const mockDays = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  status: i < 3 ? 'completed' : i === 3 ? 'today' : 'upcoming',
  title: i === 3 ? 'Mythe vs Réalité sur le jeûne' : i < 3 ? `Idée de contenu ${i + 1}` : '...',
  format: i === 3 ? 'Reel' : 'Post',
}));

const CalendarView = () => {
  return (
    <div className="animate-in fade-in duration-500">
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold mb-2 flex items-center">
            <CalendarIcon className="w-8 h-8 text-brand-500 mr-3" />
            Calendrier Éditorial
          </h1>
          <p className="text-gray-400">Ton plan d'action sur 30 jours généré par l'IA.</p>
        </div>
        <button className="bg-[#27272a] hover:bg-[#18181b] border border-[#27272a] text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
          Exporter (CSV)
        </button>
      </header>

      <div className="bg-[#18181b] border border-[#27272a] rounded-2xl p-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-4">
          {mockDays.map((date) => (
            <div
              key={date.day}
              className={`p-4 rounded-xl border flex flex-col h-32 transition-all cursor-pointer hover:border-brand-500/50 ${
                date.status === 'today'
                  ? 'bg-brand-500/10 border-brand-500 shadow-[0_0_15px_-3px_rgba(168,85,247,0.3)]'
                  : date.status === 'completed'
                  ? 'bg-[#09090b] border-[#27272a] opacity-70'
                  : 'bg-[#27272a]/30 border-[#27272a] hover:bg-[#27272a]'
              }`}
            >
              <div className="flex justify-between items-center mb-2">
                <span className={`text-sm font-bold ${date.status === 'today' ? 'text-brand-400' : 'text-gray-400'}`}>
                  Jour {date.day}
                </span>
                {date.status === 'completed' ? (
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                ) : date.status === 'today' ? (
                  <Circle className="w-4 h-4 text-brand-400 fill-brand-400/20" />
                ) : null}
              </div>
              <div className="flex-1">
                {date.status !== 'upcoming' ? (
                  <p className="text-xs font-medium text-white line-clamp-3">{date.title}</p>
                ) : (
                  <div className="w-full h-full flex items-center justify-center opacity-20">
                    <CalendarIcon className="w-6 h-6 text-gray-500" />
                  </div>
                )}
              </div>
              {date.status !== 'upcoming' && (
                <div className="mt-2 text-[10px] text-gray-500 font-semibold bg-[#09090b] px-2 py-1 rounded inline-block w-max">
                  {date.format}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CalendarView;
