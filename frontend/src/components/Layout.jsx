import { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Calendar, FileText, Sparkles, Menu, X, Zap } from 'lucide-react';

const Layout = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: <LayoutDashboard className="w-5 h-5" /> },
    { name: 'Calendrier', path: '/calendar', icon: <Calendar className="w-5 h-5" /> },
    { name: 'Générateur', path: '/generator', icon: <FileText className="w-5 h-5" /> },
  ];

  return (
    <div className="flex h-screen bg-[#09090b] text-[#fafafa] font-sans selection:bg-brand-500/30">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 border-r border-[#27272a] bg-[#09090b] z-20">
        <div className="p-6 flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center shadow-lg shadow-brand-500/30">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
            ContentAI
          </span>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                  isActive
                    ? 'bg-[#18181b] text-brand-400 border border-[#27272a]'
                    : 'text-gray-400 hover:text-white hover:bg-[#18181b]/50'
                }`}
              >
                {item.icon}
                <span className="font-medium">{item.name}</span>
              </Link>
            )
          })}
        </nav>

        <div className="p-4">
          <div className="bg-gradient-to-br from-[#18181b] to-[#09090b] border border-[#27272a] rounded-2xl p-4 flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-brand-500/10 rounded-full blur-2xl transform translate-x-1/2 -translate-y-1/2"></div>
            <div className="flex items-center space-x-2 text-brand-400 mb-2">
              <Zap className="w-4 h-4" />
              <span className="text-sm font-semibold text-brand-300">Plan Gratuit</span>
            </div>
            <p className="text-xs text-gray-400 mb-3">5/5 générations restantes</p>
            <div className="w-full bg-[#27272a] rounded-full h-1.5 mb-4">
              <div className="bg-gradient-to-r from-brand-400 to-brand-600 h-1.5 rounded-full" style={{ width: '0%' }}></div>
            </div>
            <Link to="/pricing" className="block text-center w-full py-2 bg-[#fafafa] text-[#09090b] text-sm font-bold rounded-lg hover:bg-gray-200 transition-colors">
              Passer Pro
            </Link>
          </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 border-b border-[#27272a] bg-[#0A0A0C]/80 backdrop-blur-md absolute top-0 left-0 w-full z-30">
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 rounded bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center">
            <Sparkles className="w-3 h-3 text-white" />
          </div>
          <span className="text-lg font-bold">ContentAI</span>
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-gray-400 hover:text-white">
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-20 bg-[#09090b]/95 backdrop-blur-sm pt-20 px-4">
          <nav className="space-y-4">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center space-x-4 p-4 rounded-2xl ${
                  location.pathname === item.path
                    ? 'bg-[#18181b] border border-[#27272a] text-brand-400'
                    : 'text-gray-400'
                }`}
              >
                {item.icon}
                <span className="font-semibold text-lg">{item.name}</span>
              </Link>
            ))}
          </nav>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#18181b]/50 via-[#09090b] to-[#09090b] pt-16 md:pt-0">
        <div className="flex-1 overflow-y-auto p-4 md:p-8 lg:p-12 relative z-10 w-full max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
