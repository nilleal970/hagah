import React from 'react';
import { Home, Sun, BookOpen, Compass, Menu } from 'lucide-react';

interface BottomNavProps {
  currentView: string;
  onNavigate: (view: any) => void;
  onOpenAtlas?: () => void;
  onOpenMobileMenu?: () => void;
  isMobileMenuOpen?: boolean;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  currentView,
  onNavigate,
  onOpenAtlas,
  onOpenMobileMenu,
  isMobileMenuOpen = false,
}) => {
  const directShortcuts = [
    { id: 'dashboard', label: 'Início', icon: Home },
    { id: 'devotional', label: 'Devocional', icon: Sun },
    { id: 'reader', label: 'Leitura', icon: BookOpen },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 bg-[#0B1E32]/95 backdrop-blur-md border-t border-[#152E4A] z-40 px-1.5 py-1 grid grid-cols-5 items-center select-none shadow-lg">
      {directShortcuts.map((item) => {
        const Icon = item.icon;
        const isActive = currentView === item.id && !isMobileMenuOpen;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            className={`flex flex-col items-center justify-center py-1 px-1 rounded-xl transition-all cursor-pointer ${
              isActive
                ? 'text-blue-400 font-bold scale-105'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <div
              className={`p-1 rounded-lg ${
                isActive ? 'bg-blue-600/20 text-blue-400' : ''
              }`}
            >
              <Icon className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
            </div>
            <span className="text-[10px] mt-0.5 tracking-tight truncate max-w-full text-center">
              {item.label}
            </span>
          </button>
        );
      })}

      {/* Atalho Direto: Atlas Bíblico */}
      <button
        type="button"
        onClick={() => {
          if (onOpenAtlas) onOpenAtlas();
        }}
        className="flex flex-col items-center justify-center py-1 px-1 rounded-xl text-slate-400 hover:text-amber-300 transition-all cursor-pointer"
      >
        <div className="p-1 rounded-lg">
          <Compass className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-amber-400" />
        </div>
        <span className="text-[10px] mt-0.5 tracking-tight truncate max-w-full text-center">
          Atlas
        </span>
      </button>

      {/* Botão Menu: Abre o Navigation Drawer Lateral (Sidebar) */}
      <button
        type="button"
        onClick={() => {
          if (onOpenMobileMenu) onOpenMobileMenu();
        }}
        className={`flex flex-col items-center justify-center py-1 px-1 rounded-xl transition-all cursor-pointer ${
          isMobileMenuOpen
            ? 'text-blue-400 font-bold scale-105'
            : 'text-slate-400 hover:text-slate-200'
        }`}
      >
        <div
          className={`p-1 rounded-lg ${
            isMobileMenuOpen ? 'bg-blue-600/20 text-blue-400' : ''
          }`}
        >
          <Menu className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
        </div>
        <span className="text-[10px] mt-0.5 tracking-tight truncate max-w-full text-center">
          Menu
        </span>
      </button>
    </nav>
  );
};
