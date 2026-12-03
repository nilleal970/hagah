import React from 'react';
import { Sparkles, ArrowRight, BookMarked, X } from 'lucide-react';
import type { CrossReference } from '../types';

interface ConnectionsBadgeProps {
  connections: CrossReference[];
  onOpenCard: () => void;
}

export const ConnectionsBadge: React.FC<ConnectionsBadgeProps> = ({
  connections,
  onOpenCard,
}) => {
  if (!connections || connections.length === 0) return null;

  const count = connections.length;
  const primary = connections[0];

  const typeLabels: Record<string, string> = {
    cumprimento_profetico: 'Cumprimento Profético',
    tipo_sombra: 'Tipo & Sombra',
    citacao_direta: 'Citação Direta',
    eco_teologico: 'Eco Teológico',
  };

  const badgeText = typeLabels[primary.connection_type] || 'Conexão Bíblica';

  return (
    <div className="my-2.5 animate-in fade-in slide-in-from-top-1 duration-200">
      <button
        onClick={onOpenCard}
        className="w-full sm:w-auto inline-flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-gradient-to-r from-amber-500/15 via-amber-500/10 to-amber-600/5 border border-amber-500/40 hover:border-amber-500 text-amber-900 text-xs font-semibold shadow-xs hover:shadow-md transition-all cursor-pointer group"
      >
        <span className="w-6 h-6 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold text-xs shadow-xs group-hover:scale-105 transition-transform">
          🔗
        </span>
        <div className="text-left flex flex-col">
          <span className="text-[10px] tracking-wider uppercase text-amber-700 font-bold flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-600" />
            {badgeText} {count > 1 ? `(+${count - 1})` : ''}
          </span>
          <span className="text-xs text-amber-950 font-bold font-serif-bible truncate max-w-[280px] sm:max-w-[360px]">
            {primary.title}: {primary.target_book} {primary.target_chapter}:{primary.target_verse}
          </span>
        </div>
        <ArrowRight className="w-4 h-4 text-amber-700 ml-auto group-hover:translate-x-0.5 transition-transform" />
      </button>
    </div>
  );
};

interface ConnectionDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  connections: CrossReference[];
  currentBook: string;
  currentChapter: number;
  currentVerse: number;
  onNavigateToVerse?: (book: string, chapter: number, verse: number) => void;
}

export const ConnectionDetailModal: React.FC<ConnectionDetailModalProps> = ({
  isOpen,
  onClose,
  connections,
  currentBook,
  currentChapter,
  currentVerse,
  onNavigateToVerse,
}) => {
  if (!isOpen || connections.length === 0) return null;

  const typeConfig: Record<string, { label: string; color: string }> = {
    cumprimento_profetico: { label: 'Cumprimento Profético', color: 'bg-emerald-500/20 text-emerald-900 border-emerald-400' },
    tipo_sombra: { label: 'Tipo & Sombra Messiânica', color: 'bg-indigo-500/20 text-indigo-900 border-indigo-400' },
    citacao_direta: { label: 'Citação Direta', color: 'bg-blue-500/20 text-blue-900 border-blue-400' },
    eco_teologico: { label: 'Eco Teológico Intertextual', color: 'bg-amber-500/20 text-amber-900 border-amber-400' },
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="w-full max-w-xl bg-white rounded-3xl border border-amber-200/80 shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-amber-50 to-orange-50/50 border-b border-amber-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-amber-500 text-white flex items-center justify-center font-bold shadow-xs">
              🔗
            </div>
            <div>
              <h3 className="font-serif-bible text-lg font-bold text-slate-900">
                Conexões Intertextuais
              </h3>
              <p className="text-xs text-slate-500">
                Hiperlinks canônicos encontrados para {currentBook} {currentChapter}:{currentVerse}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Lista de Conexões */}
        <div className="p-6 overflow-y-auto space-y-4">
          {connections.map((conn) => {
            const cfg = typeConfig[conn.connection_type] || {
              label: conn.connection_type,
              color: 'bg-amber-100 text-amber-800 border-amber-300',
            };

            const isSource =
              conn.source_book.toLowerCase() === currentBook.toLowerCase() &&
              conn.source_chapter === currentChapter &&
              conn.source_verse === currentVerse;

            const otherBook = isSource ? conn.target_book : conn.source_book;
            const otherChapter = isSource ? conn.target_chapter : conn.source_chapter;
            const otherVerse = isSource ? conn.target_verse : conn.source_verse;

            return (
              <div
                key={conn.id}
                className="p-4 rounded-2xl bg-amber-50/40 border border-amber-200/70 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-lg border ${cfg.color}`}>
                    {cfg.label}
                  </span>
                  
                  <div className="flex items-center gap-2 text-xs font-serif-bible font-bold text-slate-800">
                    <span>{conn.source_book} {conn.source_chapter}:{conn.source_verse}</span>
                    <span className="text-amber-600 font-sans">➔</span>
                    <span className="text-blue-700">{conn.target_book} {conn.target_chapter}:{conn.target_verse}</span>
                  </div>
                </div>

                <h4 className="font-serif-bible text-base font-bold text-slate-900">
                  {conn.title}
                </h4>

                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-sans">
                  {conn.explanation}
                </p>

                {onNavigateToVerse && (
                  <div className="pt-2 flex justify-end">
                    <button
                      onClick={() => {
                        onNavigateToVerse(otherBook, otherChapter, otherVerse);
                        onClose();
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-amber-600 text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <span>Abrir {otherBook} {otherChapter}:{otherVerse}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
