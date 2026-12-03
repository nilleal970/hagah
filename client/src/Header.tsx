import React from 'react';
import { BookOpen, Sparkles, ChevronDown, PenLine, Headphones, User, Sun, Compass, Search, Menu, LogIn } from 'lucide-react';
import { StreakBadge } from './StreakBadge';
import { PwaInstallPrompt } from './PwaInstallPrompt';
import { HagahLogo } from './components/HagahLogo';
import type { BibleVersion, User as UserType } from './types';

interface HeaderProps {
  versions: BibleVersion[];
  selectedVersion: string;
  onSelectVersion: (version: string) => void;
  book: string;
  chapter: number;
  onOpenBookSelector: () => void;
  onOpenJournal: () => void;
  onToggleAudio: () => void;
  isAudioOpen: boolean;
  streak: number;
  completedToday: boolean;
  currentView: string;
  onNavigate: (view: any) => void;
  user: UserType | null;
  onOpenAtlas?: () => void;
  onOpenSearch?: () => void;
  onOpenMobileMenu?: () => void;
  onOpenAuth?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  versions,
  selectedVersion,
  onSelectVersion,
  book,
  chapter,
  onOpenBookSelector,
  onOpenJournal,
  onToggleAudio,
  isAudioOpen,
  streak,
  completedToday,
  currentView,
  onNavigate,
  user,
  onOpenAtlas,
  onOpenSearch,
  onOpenMobileMenu,
  onOpenAuth,
}) => {
  const isGuest = !user || user.id === 'guest';
  const savedLocalName =
    typeof window !== 'undefined' ? (localStorage.getItem('hagah_user_name') || '').trim() : '';
  const rawName =
    !isGuest && user?.name && user.name.trim().toLowerCase() !== 'visitante'
      ? user.name.trim()
      : savedLocalName.toLowerCase() !== 'visitante'
      ? savedLocalName
      : '';
  const firstName = rawName ? rawName.split(' ')[0] : '';

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-md px-3 sm:px-6 py-2.5 flex items-center justify-between gap-3 shadow-xs">
      {/* Menu ☰ + Brand no Mobile (Na Sidebar fixa já tem no desktop) */}
      <div className="flex items-center gap-2 md:hidden">
        {onOpenMobileMenu && (
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 transition-colors cursor-pointer"
            aria-label="Abrir menu lateral"
            title="Abrir menu completo"
          >
            <Menu className="w-4.5 h-4.5" />
          </button>
        )}
        <div
          onClick={() => onNavigate('dashboard')}
          className="flex items-center cursor-pointer group select-none"
        >
          <HagahLogo className="h-8 w-auto group-hover:scale-105 transition-transform" />
        </div>
      </div>

      {/* Indicador de visualização atual no Desktop */}
      <div className="hidden md:flex items-center gap-2">
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
          {currentView === 'dashboard' && 'Visão Geral / Início'}
          {currentView === 'devotional' && 'Meditação Diária'}
          {currentView === 'reader' && `Leitura Expositiva - ${book} ${chapter}`}
          {currentView === 'exposition' && `Estudo Expositivo Corrido - ${book} ${chapter}`}
          {currentView === 'thematic-studies' && 'Estudos Bíblicos Temáticos • Jornadas & Atlas'}
          {currentView === 'counseling' && 'Hagah Conselheiro • Aconselhamento Bíblico Integrado'}
          {currentView === 'journal' && 'Caderno Espiritual'}
          {currentView === 'settings' && 'Preferências do Sistema'}
        </span>
      </div>

      {/* Controles da Direita */}
      <div className="flex items-center gap-2 sm:gap-3 ml-auto">
        {/* Botão de Busca Global Unificada (Cmd+K / Ctrl+K) */}
        {onOpenSearch && (
          <button
            type="button"
            onClick={onOpenSearch}
            className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200/80 text-slate-700 border border-slate-200 transition-all cursor-pointer shadow-2xs"
            title="Busca Global Unificada (Ctrl+K / ⌘K)"
          >
            <Search className="w-3.5 h-3.5 text-blue-600" />
            <span className="hidden lg:inline text-slate-500">Buscar...</span>
            <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono font-bold bg-white text-slate-500 border border-slate-200 rounded-md">
              ⌘K
            </kbd>
          </button>
        )}

        {/* Botão Atlas Bíblico */}
        {onOpenAtlas && (
          <button
            onClick={onOpenAtlas}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-500/10 hover:bg-amber-500/20 text-amber-900 border border-amber-500/30 transition-all cursor-pointer shadow-2xs"
            title="Abrir Atlas Geográfico Bíblico"
          >
            <Compass className="w-3.5 h-3.5 text-amber-600" />
            <span className="hidden sm:inline">Atlas Bíblico</span>
          </button>
        )}

        {/* PWA Install Prompt */}
        <PwaInstallPrompt />

        {/* Streak Badge */}
        <StreakBadge streak={streak} completedToday={completedToday} />

        {/* Botão Ouvir Capítulo (Quando no leitor) */}
        {currentView === 'reader' && (
          <button
            onClick={onToggleAudio}
            className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-semibold tracking-wide transition-all border shadow-xs cursor-pointer ${
              isAudioOpen
                ? 'bg-blue-600 text-white border-blue-700'
                : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'
            }`}
            title="Ouvir áudio do capítulo"
          >
            <Headphones className={`w-3.5 h-3.5 ${isAudioOpen ? 'text-blue-100' : 'text-blue-600'}`} />
            <span className="hidden sm:inline">Áudio</span>
          </button>
        )}

        {/* Seletor Rápido de Passagem (No modo leitor) */}
        {currentView === 'reader' && (
          <button
            onClick={onOpenBookSelector}
            className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200/80 text-slate-800 border border-slate-200 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer"
            title="Trocar de livro ou capítulo"
          >
            <span className="truncate max-w-[80px] sm:max-w-none">{book}</span>
            <span className="text-blue-600">{chapter}</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
          </button>
        )}

        {/* Seletor de Versão Bíblica */}
        <div className="relative">
          <select
            value={selectedVersion}
            onChange={(e) => onSelectVersion(e.target.value)}
            className="appearance-none bg-slate-100 hover:bg-slate-200/70 border border-slate-200 text-slate-800 text-xs font-semibold py-1.5 pl-2.5 pr-6 rounded-xl cursor-pointer transition-colors focus:outline-none focus:ring-2 focus:ring-blue-600/30"
            title="Selecione a versão do texto bíblico"
          >
            {versions.length > 0 ? (
              versions.map((ver) => (
                <option key={ver.id} value={ver.id}>
                  {ver.abbreviation.toUpperCase()}
                </option>
              ))
            ) : (
              <>
                <option value="acf">ACF</option>
                <option value="nvi">NVI</option>
                <option value="ara">ARA</option>
                <option value="bkj">BKJ</option>
              </>
            )}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-1.5 text-slate-500 text-xs">
            ▾
          </div>
        </div>

        {/* Identidade Pessoal / Botão Entrar */}
        {firstName ? (
          <button
            type="button"
            onClick={() => onNavigate('settings')}
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-800 border border-slate-200 text-xs font-semibold transition-colors cursor-pointer"
            title={`Olá, ${firstName} — Configurar perfil`}
          >
            <User className="w-3.5 h-3.5 text-blue-600" />
            <span>Olá, {firstName}</span>
          </button>
        ) : isGuest && onOpenAuth ? (
          <button
            type="button"
            onClick={onOpenAuth}
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors cursor-pointer shadow-2xs"
            title="Paz do Senhor — Entrar ou criar conta"
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>Entrar</span>
          </button>
        ) : null}

        {/* Botão Perfil no Mobile */}
        <button
          onClick={() => onNavigate('settings')}
          className="md:hidden p-1.5 rounded-xl bg-slate-100 text-slate-700 border border-slate-200 cursor-pointer"
          title={firstName ? `Olá, ${firstName}` : 'Paz do Senhor — Preferências'}
        >
          <User className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};

