import React from 'react';
import { 
  Home, 
  Sun, 
  BookOpen, 
  PenLine, 
  Settings, 
  LogOut, 
  UserCheck, 
  User, 
  Sparkles,
   Flame,
  Volume2,
  Compass,
  GraduationCap,
  ScrollText,
  PanelLeftClose,
  PanelLeftOpen,
  X,
  Heart,
  LogIn
} from 'lucide-react';
import { HagahLogo } from './HagahLogo';
import type { User as UserType } from '../types';

interface SidebarProps {
  currentView: string;
  onNavigate: (view: any) => void;
  user: UserType | null;
  onLogout: () => void;
  streak: number;
  completedToday: boolean;
  onOpenAudio?: () => void;
  isAudioAvailable?: boolean;
  onOpenAtlas?: () => void;
  onOpenSupport?: () => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentView,
  onNavigate,
  user,
  onLogout,
  streak,
  completedToday,
  onOpenAtlas,
  onOpenSupport,
  isCollapsed = false,
  onToggleCollapse,
  isMobileOpen = false,
  onCloseMobile,
}) => {
  const isGuest = !user || user.id === 'guest';
  const effectiveCollapsed = isCollapsed && !isMobileOpen;

  const savedLocalName =
    typeof window !== 'undefined' ? (localStorage.getItem('hagah_user_name') || '').trim() : '';
  const rawName =
    !isGuest && user?.name && user.name.trim().toLowerCase() !== 'visitante'
      ? user.name.trim()
      : savedLocalName.toLowerCase() !== 'visitante'
      ? savedLocalName
      : '';
  const firstName = rawName ? rawName.split(' ')[0] : '';

  const menuItems = [
    { id: 'dashboard', label: 'Início', icon: Home },
    { id: 'devotional', label: 'Devocional Hagah', icon: Sun },
    { id: 'reader', label: 'Leitura Bíblica', icon: BookOpen },
    { id: 'exposition', label: 'Exposição Bíblica', subtitle: 'Comentário Capítulo a Capítulo', icon: ScrollText },
    { id: 'thematic-studies', label: 'Jornadas & Temas', subtitle: 'Rotas, Personagens & Atlas', icon: GraduationCap },
    { id: 'atlas', label: 'Atlas Bíblico', icon: Compass, isAtlasAction: true },
    { id: 'journal', label: 'Meu Diário', icon: PenLine },
    { id: 'settings', label: 'Configurações', icon: Settings },
    { id: 'support', label: 'Apoiar o Hagah', subtitle: 'Missão 100% Gratuita', icon: Heart, isSupportAction: true },
  ];

  return (
    <>
      {/* Backdrop Translúcido Escuro no Mobile */}
      <div
        onClick={onCloseMobile}
        className={`md:hidden fixed inset-0 z-50 bg-black/55 backdrop-blur-xs transition-opacity duration-300 ${
          isMobileOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden="true"
      />

      {/* Navigation Drawer Retrátil no Mobile / Sidebar Fixa no Desktop */}
      <aside 
        style={{ backgroundColor: 'var(--sidebar-bg)', borderColor: 'var(--sidebar-border)' }}
        className={`flex flex-col h-screen fixed inset-y-0 left-0 text-slate-200 border-r select-none transition-all duration-300 ease-in-out ${
          isMobileOpen
            ? 'translate-x-0 w-72 z-50 shadow-2xl'
            : `-translate-x-full md:translate-x-0 ${
                effectiveCollapsed ? 'w-72 md:w-20' : 'w-72 md:w-64'
              } z-50 md:z-40`
        }`}
      >
      {/* Top Brand / Logo Oficial + Botão Colapsar */}
      <div 
        style={{ borderColor: 'var(--sidebar-border)' }}
        className={`py-4 flex items-center justify-between border-b transition-all ${
          effectiveCollapsed ? 'px-3 flex-col gap-2' : 'px-5'
        }`}
      >
        <div
          onClick={() => {
            onNavigate('dashboard');
            if (onCloseMobile) onCloseMobile();
          }}
          className="flex items-center cursor-pointer group transition-all"
          title="Ir para o Início"
        >
          <HagahLogo
            variant={effectiveCollapsed ? 'icon' : 'full'}
            className={`${effectiveCollapsed ? 'h-9 w-9' : 'h-10 w-auto'} group-hover:scale-[1.02] transition-transform drop-shadow-sm`}
          />
        </div>

        {isMobileOpen && onCloseMobile ? (
          <button
            type="button"
            onClick={onCloseMobile}
            title="Fechar menu"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer md:hidden"
          >
            <X className="w-5 h-5" />
          </button>
        ) : (
          onToggleCollapse && (
            <button
              type="button"
              onClick={onToggleCollapse}
              title={effectiveCollapsed ? 'Expandir menu lateral' : 'Recolher menu lateral'}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              {effectiveCollapsed ? (
                <PanelLeftOpen className="w-4 h-4" />
              ) : (
                <PanelLeftClose className="w-4 h-4" />
              )}
            </button>
          )
        )}
      </div>

      {/* Badge de Streak Rápido */}
      <div className={effectiveCollapsed ? 'px-2.5 py-3' : 'px-5 py-3'}>
        <div 
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.2)', borderColor: 'var(--sidebar-border)' }}
          className={`flex items-center ${
            effectiveCollapsed ? 'flex-col justify-center gap-1 py-2 px-1' : 'justify-between px-3.5 py-2.5'
          } rounded-xl border shadow-inner`}
          title={`Ofensiva: ${streak} ${streak === 1 ? 'dia' : 'dias'}`}
        >
          <div className="flex items-center gap-2">
            <Flame className={`w-4 h-4 ${completedToday ? 'text-amber-400 fill-amber-400' : streak > 0 ? 'text-amber-500' : 'text-slate-500'}`} />
            {!effectiveCollapsed && <span className="text-xs font-medium text-slate-300">Ofensiva</span>}
          </div>
          <span 
            style={{ backgroundColor: 'var(--primary)' }}
            className={`text-[11px] font-bold text-white ${
              effectiveCollapsed ? 'px-2 py-0.5' : 'px-2.5 py-0.5'
            } rounded-full font-mono shadow-xs`}
          >
            {effectiveCollapsed ? streak : `${streak} ${streak === 1 ? 'dia' : 'dias'}`}
          </span>
        </div>
      </div>

      {/* Links de Navegação */}
      <nav className={`flex-1 ${effectiveCollapsed ? 'px-2.5' : 'px-4'} py-3 space-y-1.5 overflow-y-auto`}>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                if ((item as any).isAtlasAction && onOpenAtlas) {
                  onOpenAtlas();
                } else if ((item as any).isSupportAction && onOpenSupport) {
                  onOpenSupport();
                } else {
                  onNavigate(item.id);
                }
                if (onCloseMobile) onCloseMobile();
              }}
              title={effectiveCollapsed ? item.label : undefined}
              style={isActive ? { backgroundColor: 'var(--primary)' } : undefined}
              className={`w-full flex items-center ${
                effectiveCollapsed ? 'justify-center px-2 py-2.5' : 'gap-3 px-3.5 py-2'
              } rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                isActive
                  ? 'text-white shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-white/10'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {!effectiveCollapsed && (
                <>
                  <div className="flex flex-col text-left min-w-0">
                    <span className="truncate">{item.label}</span>
                    {(item as any).subtitle && (
                      <span className={`text-[10px] font-normal leading-tight truncate ${isActive ? 'text-white/80' : 'text-slate-400'}`}>
                        {(item as any).subtitle}
                      </span>
                    )}
                  </div>
                  {isActive && (
                    <span className="ml-auto w-1.5 h-1.5 rounded-full bg-white shrink-0"></span>
                  )}
                </>
              )}
            </button>
          );
        })}
      </nav>

      {/* Rodapé: Identidade Pessoal & Ações */}
      <div 
        style={{ borderColor: 'var(--sidebar-border)', backgroundColor: 'rgba(0, 0, 0, 0.25)' }}
        className={`${effectiveCollapsed ? 'p-2.5' : 'p-4'} border-t`}
      >
        <div className={`flex items-center ${effectiveCollapsed ? 'flex-col gap-2' : 'justify-between gap-2'}`}>
          <div
            className="flex items-center gap-2.5 min-w-0"
            title={firstName ? `Olá, ${firstName}` : 'Paz do Senhor'}
          >
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-500 text-white flex items-center justify-center font-bold text-xs shadow-sm flex-shrink-0">
              {firstName ? (
                firstName.charAt(0).toUpperCase()
              ) : (
                <User className="w-4 h-4" />
              )}
            </div>
            {!effectiveCollapsed && (
              <div className="min-w-0">
                <p className="text-xs font-bold text-white truncate">
                  {firstName ? `Olá, ${firstName}` : 'Paz do Senhor'}
                </p>
                <p className="text-[10px] text-slate-400 truncate flex items-center gap-1">
                  {!isGuest ? (
                    <span className="text-emerald-400 flex items-center gap-1">
                      <UserCheck className="w-2.5 h-2.5" /> Conta Conectada
                    </span>
                  ) : (
                    <span className="text-blue-300 font-medium">Bem-vindo à Palavra</span>
                  )}
                </p>
              </div>
            )}
          </div>

          {isGuest ? (
            <button
              onClick={onLogout}
              title="Entrar ou Criar Conta"
              className={`flex items-center gap-1.5 ${
                effectiveCollapsed ? 'p-2' : 'px-2.5 py-1.5'
              } rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white transition-colors cursor-pointer shrink-0 shadow-xs`}
            >
              <LogIn className="w-3.5 h-3.5" />
              {!effectiveCollapsed && <span>Entrar</span>}
            </button>
          ) : (
            <button
              onClick={onLogout}
              title="Sair da Conta"
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#152E4A] transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </aside>
    </>
  );
};
