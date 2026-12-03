import React, { useEffect, useState, useRef } from 'react';
import {
  HeartHandshake,
  ArrowRight,
  X,
  CheckCircle2,
  Copy,
  Check,
  Leaf,
  Share2,
  Eraser,
  BookMarked,
  Highlighter,
  Maximize2,
  Minimize2,
  Sun,
  Moon,
  BookOpen,
  Columns,
  Layers,
  Languages,
  LogIn,
  User as UserIcon,
} from 'lucide-react';
import { NavigationFooter } from './NavigationFooter';
import type { Verse, CounselingVerseNote, BibleVersion, User } from './types';

export type ReaderTheme = 'light' | 'sepia' | 'dark';

const DEFAULT_READER_VERSIONS: BibleVersion[] = [
  { id: 'acf', name: 'Almeida Corrigida Fiel', abbreviation: 'ACF', type: 'offline' },
  { id: 'nvi', name: 'Nova Versão Internacional', abbreviation: 'NVI', type: 'online' },
  { id: 'ara', name: 'Almeida Revista e Atualizada', abbreviation: 'ARA', type: 'online' },
  { id: 'bkj', name: 'Bíblia King James 1611', abbreviation: 'BKJ', type: 'online' },
];

export const HIGHLIGHT_COLORS = [
  { name: 'Amarelo', hex: '#FEF08A' },
  { name: 'Verde', hex: '#BBF7D0' },
  { name: 'Azul', hex: '#BAE6FD' },
  { name: 'Roxo', hex: '#E9D5FF' },
  { name: 'Rosa', hex: '#FBCFE8' },
] as const;

const FONT_SCALE_CLASSES = [
  'text-base sm:text-lg leading-relaxed',      // 0: Compacto (85%)
  'text-lg sm:text-xl leading-relaxed',        // 1: Normal (100%)
  'text-xl sm:text-2xl leading-relaxed',       // 2: Confortável (115%)
  'text-2xl sm:text-[26px] leading-loose',     // 3: Grande (130%)
  'text-[26px] sm:text-3xl leading-loose',     // 4: Extra Grande (150%)
] as const;

const FONT_SCALE_LABELS = ['85%', '100%', '115%', '130%', '150%'] as const;

interface BibleReaderProps {
  verses: Verse[];
  selectedVerse: number | null;
  onSelectVerse: (verse: number) => void;
  onCloseVerse?: () => void;
  onOpenCommentary?: () => void;
  onOpenLexicon?: () => void;
  isCommentaryOpen?: boolean;
  isLoading: boolean;
  book: string;
  chapter: number;
  onPrevChapter: () => void;
  onNextChapter: () => void;
  hasPrev: boolean;
  hasNext: boolean;
  onCompleteReading: () => void;
  completedToday: boolean;
  isCompleting: boolean;
  onOpenAdmin: () => void;
  isCuratorMode: boolean;
  fontSize?: 'normal' | 'large' | 'extra';
  onOpenCounselingStudy?: (book: string, chapter: number) => void;
  readerTheme?: ReaderTheme;
  onChangeReaderTheme?: (theme: ReaderTheme) => void;
  isFocusMode?: boolean;
  onToggleFocusMode?: () => void;
  onOpenBookSelector?: () => void;
  versions?: BibleVersion[];
  selectedVersion?: string;
  onSelectVersion?: (version: string) => void;
  user?: User | null;
  onOpenAuth?: () => void;
}

export const BibleReader: React.FC<BibleReaderProps> = ({
  verses,
  selectedVerse,
  onSelectVerse,
  onCloseVerse,
  onOpenCommentary,
  onOpenLexicon,
  isCommentaryOpen,
  isLoading,
  book,
  chapter,
  onPrevChapter,
  onNextChapter,
  hasPrev,
  hasNext,
  onCompleteReading,
  completedToday,
  isCompleting,
  onOpenAdmin,
  isCuratorMode,
  fontSize = 'normal',
  onOpenCounselingStudy,
  readerTheme: externalTheme,
  onChangeReaderTheme,
  isFocusMode = false,
  onToggleFocusMode,
  onOpenBookSelector,
  versions,
  selectedVersion = 'acf',
  onSelectVersion,
  user,
  onOpenAuth,
}) => {
  const availableVersions =
    versions && versions.length > 0 ? versions : DEFAULT_READER_VERSIONS;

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
  const [counselingNotes, setCounselingNotes] = useState<CounselingVerseNote[]>([]);
  const [activeCounselingNote, setActiveCounselingNote] = useState<CounselingVerseNote | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const [isAppearanceMenuOpen, setIsAppearanceMenuOpen] = useState<boolean>(false);
  const appearanceMenuRef = useRef<HTMLDivElement | null>(null);

  // Tema de Leitura persistido em `hagah_reader_theme` ('light' | 'sepia' | 'dark')
  const [internalTheme, setInternalTheme] = useState<ReaderTheme>(() => {
    const saved = localStorage.getItem('hagah_reader_theme') as ReaderTheme | null;
    if (saved === 'light' || saved === 'sepia' || saved === 'dark') return saved;
    return 'light';
  });

  const activeTheme: ReaderTheme = externalTheme || internalTheme;

  const handleSelectTheme = (newTheme: ReaderTheme) => {
    setInternalTheme(newTheme);
    try {
      localStorage.setItem('hagah_reader_theme', newTheme);
    } catch {}
    if (onChangeReaderTheme) {
      onChangeReaderTheme(newTheme);
    }
  };

  // Escala da Fonte persistida em `hagah_reader_fontsize` (0..4)
  const [fontScaleIndex, setFontScaleIndex] = useState<number>(() => {
    const saved = localStorage.getItem('hagah_reader_fontsize');
    if (saved !== null) {
      const parsed = parseInt(saved, 10);
      if (!Number.isNaN(parsed) && parsed >= 0 && parsed <= 4) {
        return parsed;
      }
    }
    if (fontSize === 'large') return 2;
    if (fontSize === 'extra') return 3;
    return 1;
  });

  const handleDecreaseFont = () => {
    setFontScaleIndex((prev) => {
      const next = Math.max(0, prev - 1);
      try {
        localStorage.setItem('hagah_reader_fontsize', String(next));
      } catch {}
      return next;
    });
  };

  const handleIncreaseFont = () => {
    setFontScaleIndex((prev) => {
      const next = Math.min(FONT_SCALE_CLASSES.length - 1, prev + 1);
      try {
        localStorage.setItem('hagah_reader_fontsize', String(next));
      } catch {}
      return next;
    });
  };

  // Fechar dropdown 'Aa' ao clicar fora
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        appearanceMenuRef.current &&
        !appearanceMenuRef.current.contains(e.target as Node)
      ) {
        setIsAppearanceMenuOpen(false);
      }
    };
    if (isAppearanceMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isAppearanceMenuOpen]);

  // Estado de grifos coloridos vinculados a `${book}_${chapter}_${verse}`
  const [highlights, setHighlights] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('hagah_highlights');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Feedback visual de compartilhamento / cópia
  const [shareToast, setShareToast] = useState<string | null>(null);

  // Estado da Comparação Paralela de Versões Bíblicas
  const [isCompareOpen, setIsCompareOpen] = useState<boolean>(false);
  const [isCompareLoading, setIsCompareLoading] = useState<boolean>(false);
  const [compareVerseNum, setCompareVerseNum] = useState<number | null>(null);
  const [compareData, setCompareData] = useState<{
    reference: string;
    versions: { code: string; name: string; text: string }[];
  } | null>(null);
  const [copiedVersionCode, setCopiedVersionCode] = useState<string | null>(null);

  const handleOpenCompare = async (vNum: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setCompareVerseNum(vNum);
    setIsCompareOpen(true);
    setIsCompareLoading(true);
    setCompareData(null);

    try {
      const res = await fetch(
        `/api/bible/compare?book=${encodeURIComponent(book)}&chapter=${chapter}&verse=${vNum}`
      );
      if (res.ok) {
        const data = await res.json();
        setCompareData(data);
      }
    } catch (err) {
      console.error('Erro ao buscar comparação de versões:', err);
    } finally {
      setIsCompareLoading(false);
    }
  };

  const copyTextWithFallback = async (textToCopy: string) => {
    try {
      await navigator.clipboard.writeText(textToCopy);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = textToCopy;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
  };

  const handleCopySingleComparedVersion = async (ver: {
    code: string;
    name: string;
    text: string;
  }) => {
    const refLabel = compareData?.reference || `${book} ${chapter}:${compareVerseNum}`;
    const formatted = `"${ver.text}"\n(${refLabel} - ${ver.code})\n\n📖 Hagah Bíblia | app.hagahbiblia.com.br`;
    await copyTextWithFallback(formatted);
    setCopiedVersionCode(ver.code);
    setShareToast(`Versão ${ver.code} copiada para a área de transferência!`);
    setTimeout(() => {
      setCopiedVersionCode((prev) => (prev === ver.code ? null : prev));
      setShareToast(null);
    }, 2500);
  };

  const handleCopyAllComparedVersions = async () => {
    if (!compareData || compareData.versions.length === 0) return;
    const lines = compareData.versions
      .map((v) => `[${v.code}] "${v.text}"`)
      .join('\n\n');
    const formatted = `${compareData.reference} — Comparação de Versões\n\n${lines}\n\n📖 Hagah Bíblia | app.hagahbiblia.com.br`;
    await copyTextWithFallback(formatted);
    setCopiedVersionCode('ALL');
    setShareToast('Todas as versões copiadas para a área de transferência!');
    setTimeout(() => {
      setCopiedVersionCode((prev) => (prev === 'ALL' ? null : prev));
      setShareToast(null);
    }, 2500);
  };

  const getVerseKey = (vNum: number) => `${book}_${chapter}_${vNum}`;

  const getHighlightColor = (vNum: number): string | undefined => {
    const key = getVerseKey(vNum);
    return highlights[key] || localStorage.getItem(key) || undefined;
  };

  const handleSetHighlight = (vNum: number, hexColor: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const key = getVerseKey(vNum);
    const updated = { ...highlights, [key]: hexColor };
    setHighlights(updated);
    try {
      localStorage.setItem('hagah_highlights', JSON.stringify(updated));
      localStorage.setItem(key, hexColor);
    } catch (err) {
      console.error('Erro ao salvar destaque:', err);
    }
  };

  const handleRemoveHighlight = (vNum: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const key = getVerseKey(vNum);
    const updated = { ...highlights };
    delete updated[key];
    setHighlights(updated);
    try {
      localStorage.setItem('hagah_highlights', JSON.stringify(updated));
      localStorage.removeItem(key);
    } catch (err) {
      console.error('Erro ao remover destaque:', err);
    }
  };

  const handleShareVerse = async (v: Verse, e: React.MouseEvent) => {
    e.stopPropagation();
    const formattedText = `"${v.text}"\n(${book} ${chapter}:${v.verse})\n\n📖 Hagah Bíblia | app.hagahbiblia.com.br`;

    const copyToClipboard = async () => {
      try {
        await navigator.clipboard.writeText(formattedText);
      } catch {
        const textarea = document.createElement('textarea');
        textarea.value = formattedText;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setShareToast('Copiado para a área de transferência!');
      setTimeout(() => setShareToast(null), 3000);
    };

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `${book} ${chapter}:${v.verse} - Hagah Bíblia`,
          text: formattedText,
        });
        return;
      } catch (err: any) {
        if (err?.name === 'AbortError') return;
        await copyToClipboard();
      }
    } else {
      await copyToClipboard();
    }
  };

  const handleCopyVerseFormatted = async (v: Verse, e: React.MouseEvent) => {
    e.stopPropagation();
    const formattedText = `"${v.text}"\n(${book} ${chapter}:${v.verse})\n\n📖 Hagah Bíblia | app.hagahbiblia.com.br`;
    try {
      await navigator.clipboard.writeText(formattedText);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = formattedText;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setShareToast('Copiado para a área de transferência!');
    setTimeout(() => setShareToast(null), 3000);
  };

  // Carregar notas de aconselhamento para o livro e capítulo atual
  useEffect(() => {
    fetch(`/api/counseling/verses/${encodeURIComponent(book)}/${chapter}`)
      .then((res) => (res.ok ? res.json() : []))
      .then((data: CounselingVerseNote[]) => {
        setCounselingNotes(data);
        if (selectedVerse) {
          const match = data.find((n) => n.verse === selectedVerse);
          if (match) {
            setActiveCounselingNote(match);
          }
        }
      })
      .catch((err) => {
        console.error('Erro ao buscar notas de aconselhamento:', err);
        setCounselingNotes([]);
      });
  }, [book, chapter]);

  useEffect(() => {
    if (selectedVerse && counselingNotes.length > 0) {
      const match = counselingNotes.find((n) => n.verse === selectedVerse);
      if (match) {
        setActiveCounselingNote(match);
      }
    }
  }, [selectedVerse, counselingNotes]);

  const textSizeClass = FONT_SCALE_CLASSES[fontScaleIndex] || FONT_SCALE_CLASSES[1];

  const handleOpenNote = (note: CounselingVerseNote, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setActiveCounselingNote(note);
    onSelectVerse(note.verse);
    setIsDrawerOpen(true);
  };

  const handleCopyNote = () => {
    if (!activeCounselingNote) return;
    const textToCopy = `[Hagah Conselheiro - ${book} ${chapter}:${activeCounselingNote.verse}]\n${activeCounselingNote.title || ''}\n\n${activeCounselingNote.note}\n\nAplicação: ${activeCounselingNote.practical_application || ''}`;
    navigator.clipboard.writeText(textToCopy);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  // Paleta dinâmica por tema ('light' | 'sepia' | 'dark')
  const themeContainerClasses =
    activeTheme === 'dark'
      ? 'bg-[#0F172A] text-slate-100'
      : activeTheme === 'sepia'
      ? 'bg-[#F6EFE2] text-[#3E2F1C]'
      : 'bg-white text-slate-900';

  const headerBorderClasses =
    activeTheme === 'dark'
      ? 'border-slate-800'
      : activeTheme === 'sepia'
      ? 'border-[#DFD1B8]'
      : 'border-slate-200/80';

  const subtitleTextClasses =
    activeTheme === 'dark'
      ? 'text-slate-400'
      : activeTheme === 'sepia'
      ? 'text-[#7A6348]'
      : 'text-slate-500';

  const controlBtnClasses =
    activeTheme === 'dark'
      ? 'bg-slate-800/90 hover:bg-slate-700 text-slate-200 border-slate-700'
      : activeTheme === 'sepia'
      ? 'bg-[#EDE2CC] hover:bg-[#E4D5B7] text-[#3E2F1C] border-[#D5C3A1]'
      : 'bg-slate-100 hover:bg-slate-200/80 text-slate-700 border-slate-200';

  const floatingBarClasses =
    activeTheme === 'dark'
      ? 'bg-slate-900 border-slate-700 text-slate-100 shadow-2xl'
      : activeTheme === 'sepia'
      ? 'bg-[#FAF4E8] border-[#D5C3A1] text-[#3E2F1C] shadow-lg'
      : 'bg-white border-slate-200 text-slate-900 shadow-lg';

  return (
    <div className={`relative min-h-full transition-colors duration-300 ${themeContainerClasses}`}>
      {/* Feedback Visual de Compartilhamento / Cópia */}
      {shareToast && (
        <div className="fixed bottom-20 md:bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-900 text-white text-xs font-semibold shadow-xl border border-slate-700 animate-in fade-in slide-in-from-bottom-2 duration-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{shareToast}</span>
        </div>
      )}

      <div className="w-full max-w-4xl mx-auto py-8 sm:py-12 px-6 sm:px-12">
        {/* Barra de Controles de Ergonomia e Cabeçalho da Leitura */}
        <div className={`mb-8 pb-6 border-b transition-colors ${headerBorderClasses}`}>
          <div className="flex items-center justify-between gap-2 mb-4">
            {/* Lado Esquerdo: Atalho de Livro/Capítulo (útil especialmente no Modo Foco) */}
            <div className="flex items-center gap-2">
              {isFocusMode && onOpenBookSelector && (
                <button
                  type="button"
                  onClick={onOpenBookSelector}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${controlBtnClasses}`}
                  title="Trocar livro ou capítulo"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>
                    {book} {chapter}
                  </span>
                </button>
              )}
              <span
                className={`text-xs font-semibold tracking-widest uppercase ${
                  activeTheme === 'dark'
                    ? 'text-amber-400'
                    : activeTheme === 'sepia'
                    ? 'text-amber-800'
                    : 'text-blue-600'
                }`}
              >
                Leitura Bíblica Expositiva
              </span>
              <span
                className={`hidden md:inline-flex items-center gap-1.5 text-[11px] font-sans font-semibold px-2.5 py-0.5 rounded-full border ${
                  activeTheme === 'dark'
                    ? 'bg-slate-800/80 border-slate-700 text-slate-300'
                    : activeTheme === 'sepia'
                    ? 'bg-[#EDE0C9] border-[#D4C3A3] text-[#4E3D28]'
                    : 'bg-slate-100 border-slate-200 text-slate-700'
                }`}
              >
                <UserIcon className="w-3 h-3 opacity-70" />
                <span>{firstName ? `Olá, ${firstName}` : 'Paz do Senhor'}</span>
                {isGuest && !firstName && onOpenAuth && (
                  <button
                    type="button"
                    onClick={onOpenAuth}
                    className="ml-1 underline font-bold text-blue-600 dark:text-amber-300 cursor-pointer"
                  >
                    Entrar
                  </button>
                )}
              </span>
              {counselingNotes.length > 0 && (
                <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 border border-emerald-500/30">
                  <Leaf className="w-3 h-3" />
                  {counselingNotes.length}{' '}
                  {counselingNotes.length === 1 ? 'Nota Pastoral' : 'Notas Pastorais'}
                </span>
              )}
            </div>

            {/* Lado Direito: Seletor de Versão (ACF, NVI, ARA, BKJ), Botão 'Aa' e Modo Foco */}
            <div className="relative flex items-center gap-2" ref={appearanceMenuRef}>
              {onSelectVersion && (
                <div className="relative font-sans">
                  <select
                    value={selectedVersion}
                    onChange={(e) => onSelectVersion(e.target.value)}
                    className={`appearance-none text-xs font-bold py-1.5 pl-2.5 pr-6 rounded-xl border cursor-pointer transition-colors focus:outline-none ${controlBtnClasses}`}
                    title="Selecionar versão bíblica (ACF, NVI, ARA, BKJ)"
                  >
                    {availableVersions.map((ver) => (
                      <option
                        key={ver.id}
                        value={ver.id}
                        className="bg-white text-slate-900"
                      >
                        {ver.abbreviation.toUpperCase()} — {ver.name}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-1.5 opacity-60 text-[10px]">
                    ▾
                  </div>
                </div>
              )}

              {onToggleFocusMode && (
                <button
                  type="button"
                  onClick={onToggleFocusMode}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                    isFocusMode
                      ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold shadow-xs'
                      : controlBtnClasses
                  }`}
                  title={isFocusMode ? 'Sair do Modo Foco (Tela Cheia)' : 'Ativar Modo Foco (Tela Cheia)'}
                >
                  {isFocusMode ? (
                    <>
                      <Minimize2 className="w-3.5 h-3.5" />
                      <span>Sair do Foco</span>
                    </>
                  ) : (
                    <>
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Modo Foco</span>
                    </>
                  )}
                </button>
              )}

              <button
                type="button"
                onClick={() => setIsAppearanceMenuOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-serif font-bold tracking-wide border transition-all cursor-pointer shadow-2xs ${
                  isAppearanceMenuOpen
                    ? 'ring-2 ring-amber-500/50 border-amber-500'
                    : ''
                } ${controlBtnClasses}`}
                title="Controles de Leitura: Tema, Tamanho da Fonte e Modo Foco"
                aria-expanded={isAppearanceMenuOpen}
              >
                <span className="text-sm leading-none">Aa</span>
                <span className="hidden sm:inline font-sans text-[11px] font-semibold">
                  Aparência
                </span>
              </button>

              {/* MENU DROPDOWN ELEGANTE 'Aa' */}
              {isAppearanceMenuOpen && (
                <div
                  className={`absolute right-0 top-full mt-2 w-72 sm:w-80 rounded-2xl border p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-150 font-sans ${floatingBarClasses}`}
                >
                  <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-current/10">
                    <span className="text-xs font-bold uppercase tracking-wider opacity-80">
                      Ergonomia & Experiência Visual
                    </span>
                    <button
                      type="button"
                      onClick={() => setIsAppearanceMenuOpen(false)}
                      className="p-1 rounded-lg opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* 1. Temas de Fundo: Claro, Sépia, Escuro */}
                  <div className="space-y-2 mb-4">
                    <span className="text-[11px] font-semibold opacity-75 block">
                      Tema de Fundo
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => handleSelectTheme('light')}
                        className={`flex flex-col items-center justify-center gap-1 py-2.5 px-2 rounded-xl border text-xs font-semibold transition-all cursor-pointer bg-white text-slate-900 ${
                          activeTheme === 'light'
                            ? 'border-blue-600 ring-2 ring-blue-500/30 shadow-xs'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <Sun className="w-4 h-4 text-amber-500" />
                        <span>Claro</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleSelectTheme('sepia')}
                        className={`flex flex-col items-center justify-center gap-1 py-2.5 px-2 rounded-xl border text-xs font-semibold transition-all cursor-pointer bg-[#F4ECD8] text-[#433422] ${
                          activeTheme === 'sepia'
                            ? 'border-amber-700 ring-2 ring-amber-600/30 shadow-xs'
                            : 'border-[#D8C8A8] hover:border-amber-600/60'
                        }`}
                      >
                        <BookOpen className="w-4 h-4 text-amber-800" />
                        <span>Sépia</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleSelectTheme('dark')}
                        className={`flex flex-col items-center justify-center gap-1 py-2.5 px-2 rounded-xl border text-xs font-semibold transition-all cursor-pointer bg-[#0F172A] text-slate-100 ${
                          activeTheme === 'dark'
                            ? 'border-amber-400 ring-2 ring-amber-400/30 shadow-xs'
                            : 'border-slate-700 hover:border-slate-500'
                        }`}
                      >
                        <Moon className="w-4 h-4 text-amber-300" />
                        <span>Escuro</span>
                      </button>
                    </div>
                  </div>

                  {/* 2. Escala da Fonte: A- e A+ */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold opacity-75">
                        Escala da Fonte
                      </span>
                      <span className="text-[11px] font-mono font-bold opacity-80">
                        {FONT_SCALE_LABELS[fontScaleIndex]}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleDecreaseFont}
                        disabled={fontScaleIndex <= 0}
                        className={`flex-1 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${controlBtnClasses}`}
                        title="Diminuir tamanho da fonte (A-)"
                      >
                        A-
                      </button>

                      <div className="flex items-center gap-1 px-2">
                        {FONT_SCALE_CLASSES.map((_, idx) => (
                          <span
                            key={idx}
                            className={`w-2 h-2 rounded-full transition-all ${
                              idx === fontScaleIndex
                                ? 'bg-amber-500 scale-125'
                                : 'bg-current opacity-25'
                            }`}
                          />
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={handleIncreaseFont}
                        disabled={fontScaleIndex >= FONT_SCALE_CLASSES.length - 1}
                        className={`flex-1 py-2 rounded-xl border text-sm font-bold transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${controlBtnClasses}`}
                        title="Aumentar tamanho da fonte (A+)"
                      >
                        A+
                      </button>
                    </div>
                  </div>

                  {/* 3. Modo Foco (Tela Cheia) */}
                  {onToggleFocusMode && (
                    <div className="pt-3 border-t border-current/10 flex items-center justify-between gap-3">
                      <div>
                        <span className="text-xs font-bold block">
                          Modo Foco (Tela Cheia)
                        </span>
                        <span className="text-[10px] opacity-70 block">
                          Oculta barras laterais e menus auxiliares
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          onToggleFocusMode();
                          setIsAppearanceMenuOpen(false);
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                          isFocusMode
                            ? 'bg-amber-500 text-slate-950'
                            : 'bg-blue-600 hover:bg-blue-700 text-white'
                        }`}
                      >
                        {isFocusMode ? (
                          <>
                            <Minimize2 className="w-3.5 h-3.5" />
                            <span>Ativo</span>
                          </>
                        ) : (
                          <>
                            <Maximize2 className="w-3.5 h-3.5" />
                            <span>Ativar</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="text-center">
            <h1 className="font-serif-bible text-3xl sm:text-4xl font-bold tracking-tight">
              {book} {chapter}
            </h1>
            <p className={`text-xs mt-2 ${subtitleTextClasses}`}>
              Toque em qualquer versículo para destacar, compartilhar ou abrir o Comentário & Caderno
            </p>
          </div>
        </div>

        {/* Estado de Carregamento com Skeletons */}
        {isLoading ? (
          <div className="space-y-4 py-4 animate-pulse">
            <div className="h-5 bg-current/10 rounded-md w-full" />
            <div className="h-5 bg-current/10 rounded-md w-11/12" />
            <div className="h-5 bg-current/10 rounded-md w-4/5" />
            <div className="h-5 bg-current/10 rounded-md w-full" />
            <div className="h-5 bg-current/10 rounded-md w-10/12" />
          </div>
        ) : verses.length === 0 ? (
          <div className="text-center py-12 px-6 rounded-2xl bg-amber-500/10 border border-amber-500/30">
            <p className="font-serif-bible text-lg font-medium mb-1">
              Nenhum versículo encontrado
            </p>
            <p className={`text-xs max-w-sm mx-auto ${subtitleTextClasses}`}>
              Não foram localizados versículos para {book} {chapter}.
            </p>
          </div>
        ) : (
          /* Lista de Versículos */
          <div className={`space-y-3 font-serif-bible ${textSizeClass}`}>
            {verses.map((v) => {
              const isSelected = selectedVerse === v.verse;
              const hasCommentary = v.has_commentary === 1;
              const verseCounselingNote = counselingNotes.find((n) => n.verse === v.verse);
              const highlightColor = getHighlightColor(v.verse);

              // Ajusta cor de hover/seleção conforme o tema quando não há grifo colorido
              const unselectedThemeClass =
                activeTheme === 'dark'
                  ? 'hover:bg-slate-800/70 border-transparent'
                  : activeTheme === 'sepia'
                  ? 'hover:bg-[#EDE2CC]/70 border-transparent'
                  : 'hover:bg-slate-100/70 border-transparent';

              const selectedNoHighlightClass =
                activeTheme === 'dark'
                  ? 'bg-slate-800/95 border-amber-500/50 ring-1 ring-amber-400/30'
                  : activeTheme === 'sepia'
                  ? 'bg-[#EADBC0]/90 border-amber-700/40 ring-1 ring-amber-700/30'
                  : 'bg-blue-50/90 border-blue-200 ring-1 ring-blue-400/30';

              const verseTextColorClass = highlightColor
                ? 'text-slate-900 font-medium'
                : activeTheme === 'dark'
                ? isSelected
                  ? 'text-white font-medium'
                  : 'text-slate-200'
                : activeTheme === 'sepia'
                ? isSelected
                  ? 'text-[#281C0E] font-medium'
                  : 'text-[#3E2F1C]'
                : isSelected
                ? 'text-slate-950 font-medium'
                : 'text-slate-800';

              return (
                <div key={v.id} className="relative">
                  <div
                    onClick={() => {
                      onSelectVerse(v.verse);
                      if (verseCounselingNote) {
                        setActiveCounselingNote(verseCounselingNote);
                        setIsDrawerOpen(true);
                      }
                    }}
                    style={
                      highlightColor
                        ? { backgroundColor: highlightColor }
                        : undefined
                    }
                    className={`group flex items-start gap-3.5 p-3.5 rounded-2xl cursor-pointer border transition-all duration-200 ${
                      isSelected
                        ? highlightColor
                          ? 'border-blue-500 shadow-xs ring-2 ring-blue-500/30'
                          : selectedNoHighlightClass
                        : highlightColor
                        ? 'border-black/10 shadow-2xs hover:brightness-98'
                        : unselectedThemeClass
                    }`}
                  >
                    {/* Botão de Número com Ponto de Comentário e Marcador Pastoral */}
                    <div className="relative flex-shrink-0 mt-1.5 flex items-center gap-1">
                      <button
                        type="button"
                        className={`text-xs font-sans font-bold px-2 py-0.5 rounded-lg transition-colors ${
                          isSelected
                            ? 'bg-blue-600 text-white shadow-xs'
                            : highlightColor
                            ? 'bg-black/15 text-slate-900'
                            : activeTheme === 'dark'
                            ? 'text-slate-400 group-hover:text-amber-300 group-hover:bg-slate-700'
                            : activeTheme === 'sepia'
                            ? 'text-[#8C7252] group-hover:text-amber-900 group-hover:bg-[#DFD1B8]'
                            : 'text-slate-400 group-hover:text-blue-600 group-hover:bg-blue-50'
                        }`}
                        aria-label={`Versículo ${v.verse}`}
                      >
                        {v.verse}
                      </button>

                      {/* Ponto sutil indicando se tem comentário pronto */}
                      {hasCommentary && !verseCounselingNote && (
                        <span
                          className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                            activeTheme === 'dark' ? 'bg-amber-400' : 'bg-blue-600'
                          }`}
                          title="Possui comentário exegético indexado"
                        />
                      )}

                      {/* Marcador Pastoral Estilizado */}
                      {verseCounselingNote && (
                        <button
                          type="button"
                          onClick={(e) => handleOpenNote(verseCounselingNote, e)}
                          className="p-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-300/60 shadow-2xs transition-transform hover:scale-110 cursor-pointer"
                          title={`Nota de Aconselhamento: ${verseCounselingNote.title || 'Clique para ver'}`}
                        >
                          <Leaf className="w-3.5 h-3.5 fill-emerald-500/20 text-emerald-600" />
                        </button>
                      )}
                    </div>

                    <span
                      className={`flex-1 min-w-0 w-full break-normal hyphens-none leading-relaxed transition-colors ${verseTextColorClass}`}
                    >
                      {v.text}
                    </span>
                  </div>

                  {/* Barra Flutuante Rápida do Versículo (Grifos Coloridos + Compartilhar + Comentário) */}
                  {isSelected && (
                    <div
                      onClick={(e) => e.stopPropagation()}
                      className={`mt-2 mb-3 p-2.5 rounded-2xl border flex flex-wrap items-center justify-between gap-2 font-sans animate-in fade-in slide-in-from-top-1 duration-150 z-20 ${floatingBarClasses}`}
                    >
                      {/* Opções de Cores para Grifar */}
                      <div className="flex items-center gap-1.5">
                        <span className="text-[11px] font-semibold opacity-70 flex items-center gap-1 mr-1">
                          <Highlighter className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Destacar:</span>
                        </span>

                        {HIGHLIGHT_COLORS.map((color) => {
                          const isCurrentColor = highlightColor === color.hex;
                          return (
                            <button
                              key={color.hex}
                              type="button"
                              onClick={(e) => handleSetHighlight(v.verse, color.hex, e)}
                              style={{ backgroundColor: color.hex }}
                              title={`Grifar em ${color.name} (${color.hex})`}
                              aria-label={`Grifar em ${color.name}`}
                              className={`w-6 h-6 rounded-full border transition-transform cursor-pointer hover:scale-110 flex items-center justify-center ${
                                isCurrentColor
                                  ? 'border-slate-900 ring-2 ring-amber-500 scale-110'
                                  : 'border-slate-400/80'
                              }`}
                            >
                              {isCurrentColor && <Check className="w-3 h-3 text-slate-900" />}
                            </button>
                          );
                        })}

                        {/* Botão para Remover Destaque */}
                        <button
                          type="button"
                          onClick={(e) => handleRemoveHighlight(v.verse, e)}
                          disabled={!highlightColor}
                          title="Remover destaque"
                          className={`inline-flex items-center gap-1 px-2 py-1 rounded-xl text-[11px] font-medium border transition-colors cursor-pointer ${
                            highlightColor
                              ? 'text-rose-600 bg-rose-500/10 hover:bg-rose-500/20 border-rose-500/30'
                              : 'opacity-30 border-current/20 cursor-not-allowed'
                          }`}
                        >
                          <Eraser className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Remover</span>
                        </button>
                      </div>

                      {/* Ações: Comentário, Comparar & Compartilhar */}
                      <div className="flex items-center gap-1.5 ml-auto">
                        {onOpenCommentary && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onOpenCommentary();
                            }}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                              isCommentaryOpen
                                ? 'bg-amber-500/20 text-amber-600 border-amber-500/40'
                                : controlBtnClasses
                            }`}
                            title="Abrir Comentário & Caderno"
                          >
                            <BookMarked className="w-3.5 h-3.5 text-amber-600" />
                            <span>Comentário</span>
                          </button>
                        )}

                        {onOpenLexicon && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onOpenLexicon();
                            }}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${controlBtnClasses}`}
                            title="Abrir Léxico Bíblico & Termos Originais (Hebraico/Grego & Strong)"
                          >
                            <Languages className="w-3.5 h-3.5 text-amber-700" />
                            <span>Léxico</span>
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={(e) => handleOpenCompare(v.verse, e)}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${controlBtnClasses}`}
                          title="Comparar este versículo em todas as versões bíblicas"
                        >
                          <Columns className="w-3.5 h-3.5 text-blue-500" />
                          <span>Comparar</span>
                        </button>

                        <button
                          type="button"
                          onClick={(e) => handleCopyVerseFormatted(v, e)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${controlBtnClasses}`}
                          title="Copiar versículo com rodapé Hagah Bíblia"
                        >
                          <Copy className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Copiar</span>
                        </button>

                        <button
                          type="button"
                          onClick={(e) => handleShareVerse(v, e)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-2xs transition-colors cursor-pointer"
                          title="Compartilhar versículo"
                        >
                          <Share2 className="w-3.5 h-3.5" />
                          <span>Compartilhar</span>
                        </button>

                        {onCloseVerse && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onCloseVerse();
                            }}
                            className="p-1.5 rounded-xl opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
                            title="Fechar seleção"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Rodapé de Navegação e Hábito */}
        <NavigationFooter
          onPrevChapter={onPrevChapter}
          onNextChapter={onNextChapter}
          hasPrev={hasPrev}
          hasNext={hasNext}
          onCompleteReading={onCompleteReading}
          completedToday={completedToday}
          isCompleting={isCompleting}
          book={book}
          chapter={chapter}
        />

        {/* Link Discreto de Curadoria no Rodapé */}
        <div className="mt-8 text-center">
          <button
            onClick={onOpenAdmin}
            className="text-[11px] opacity-50 hover:opacity-90 transition-opacity uppercase tracking-widest font-medium cursor-pointer"
          >
            {isCuratorMode ? '🛠️ Curadoria (Ativa)' : '🛠️ Modo Curadoria'}
          </button>
        </div>
      </div>

      {/* GAVETA / PAINEL LATERAL EXPANSÍVEL: NOTA DE ACONSELHAMENTO DO VERSÍCULO */}
      {isDrawerOpen && activeCounselingNote && (
        <div className="fixed inset-0 z-50 flex items-center justify-center sm:justify-end p-3 sm:p-6 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg bg-white rounded-3xl border border-emerald-500/30 shadow-2xl overflow-hidden flex flex-col text-slate-900 animate-in slide-in-from-right-4 duration-300 max-h-[90vh]">
            <div className="px-6 py-4 bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950 text-white flex items-center justify-between border-b border-emerald-800/40">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400">
                  <Leaf className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-300 block">
                    Bíblia do Conselheiro
                  </span>
                  <h3 className="font-serif-bible font-bold text-base text-white">
                    {book} {chapter}:{activeCounselingNote.verse}
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={handleCopyNote}
                  className="p-1.5 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  title="Copiar nota de aconselhamento"
                >
                  {isCopied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => setIsDrawerOpen(false)}
                  className="p-1.5 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  title="Fechar"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-5 overflow-y-auto custom-scrollbar flex-1">
              {activeCounselingNote.title && (
                <div>
                  <h4 className="font-serif-bible text-xl font-bold text-slate-900 leading-snug">
                    {activeCounselingNote.title}
                  </h4>
                </div>
              )}

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
                  <HeartHandshake className="w-3.5 h-3.5 text-emerald-600" /> Cuidado Pastoral & Direção da Palavra
                </span>
                <p className="font-serif text-sm sm:text-base text-slate-700 leading-relaxed">
                  {activeCounselingNote.note}
                </p>
              </div>

              {activeCounselingNote.practical_application && (
                <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Aplicação Prática / Aconselhamento
                  </span>
                  <p className="text-xs sm:text-sm text-emerald-950 font-medium leading-relaxed">
                    {activeCounselingNote.practical_application}
                  </p>
                </div>
              )}
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-200/80 flex items-center justify-between gap-3">
              <span className="text-[11px] text-slate-500">
                Gostaria de ver o diagnóstico completo deste capítulo?
              </span>
              {onOpenCounselingStudy && (
                <button
                  onClick={() => {
                    setIsDrawerOpen(false);
                    onOpenCounselingStudy(book, chapter);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-xs transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>Ver Estudo Macro</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODAL DE COMPARAÇÃO PARALELA DE VERSÕES BÍBLICAS */}
      {isCompareOpen && (
        <div
          onClick={() => setIsCompareOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/45 backdrop-blur-xs animate-in fade-in duration-200 font-sans"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-2xl max-h-[85vh] rounded-3xl border shadow-2xl overflow-hidden flex flex-col transition-colors duration-300 animate-in zoom-in-95 duration-200 ${
              activeTheme === 'dark'
                ? 'bg-slate-900 border-slate-700 text-slate-100'
                : activeTheme === 'sepia'
                ? 'bg-[#F6EFE2] border-[#D4C3A3] text-[#2C2013]'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            {/* Cabeçalho do Modal de Comparação */}
            <div
              className={`px-6 py-4 border-b flex flex-wrap items-center justify-between gap-3 ${
                activeTheme === 'dark'
                  ? 'bg-slate-950/70 border-slate-800'
                  : activeTheme === 'sepia'
                  ? 'bg-[#EFE4CE] border-[#DFD1B8]'
                  : 'bg-slate-50/90 border-slate-200/80'
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center border ${
                    activeTheme === 'dark'
                      ? 'bg-amber-500/15 border-amber-400/30 text-amber-300'
                      : activeTheme === 'sepia'
                      ? 'bg-amber-800/15 border-amber-800/30 text-amber-900'
                      : 'bg-blue-50 border-blue-200 text-blue-600'
                  }`}
                >
                  <Layers className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest opacity-65 block">
                    Estudo Comparativo de Traduções
                  </span>
                  <h3 className="font-serif-bible font-bold text-lg sm:text-xl leading-tight">
                    {compareData?.reference || `${book} ${chapter}:${compareVerseNum}`} — Comparação de Versões
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-2 ml-auto">
                {compareData && compareData.versions.length > 0 && (
                  <button
                    type="button"
                    onClick={handleCopyAllComparedVersions}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                      copiedVersionCode === 'ALL'
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : activeTheme === 'dark'
                        ? 'bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border-amber-500/40'
                        : activeTheme === 'sepia'
                        ? 'bg-amber-800 hover:bg-amber-900 text-white border-amber-900'
                        : 'bg-blue-600 hover:bg-blue-700 text-white border-blue-600'
                    }`}
                    title="Copiar todas as versões"
                  >
                    {copiedVersionCode === 'ALL' ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Todas Copiadas!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copiar Todas</span>
                      </>
                    )}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setIsCompareOpen(false)}
                  className={`p-2 rounded-xl border transition-colors cursor-pointer ${controlBtnClasses}`}
                  aria-label="Fechar comparação"
                  title="Fechar"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Corpo do Modal: Lista de Versões em Cards */}
            <div className="p-6 overflow-y-auto flex-1 space-y-4">
              {isCompareLoading ? (
                <div className="py-14 flex flex-col items-center justify-center space-y-3 opacity-75">
                  <div className="w-7 h-7 border-2 border-amber-500/30 border-t-amber-600 rounded-full animate-spin" />
                  <p className="text-xs font-medium">
                    Consultando traduções bíblicas paralelas...
                  </p>
                </div>
              ) : !compareData || compareData.versions.length === 0 ? (
                <div className="py-12 text-center space-y-2 opacity-75">
                  <p className="font-serif-bible text-base font-semibold">
                    Não foi possível carregar as versões para este versículo.
                  </p>
                </div>
              ) : (
                compareData.versions.map((ver) => {
                  const isVerCopied = copiedVersionCode === ver.code;
                  return (
                    <div
                      key={ver.code}
                      className={`p-4 sm:p-5 rounded-2xl border transition-all ${
                        activeTheme === 'dark'
                          ? 'bg-slate-800/80 border-slate-700/80 hover:border-slate-600'
                          : activeTheme === 'sepia'
                          ? 'bg-[#FAF5EB] border-[#DFD1B8] hover:border-amber-700/40'
                          : 'bg-slate-50/70 border-slate-200/90 hover:border-blue-200'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <div className="flex items-center gap-2">
                          <span
                            className={`px-2.5 py-0.5 rounded-lg text-xs font-extrabold tracking-wider uppercase ${
                              activeTheme === 'dark'
                                ? 'bg-amber-500/20 text-amber-300 border border-amber-400/30'
                                : activeTheme === 'sepia'
                                ? 'bg-amber-900 text-[#FAF5EB]'
                                : 'bg-blue-600 text-white'
                            }`}
                          >
                            {ver.code}
                          </span>
                          <span className="text-xs font-semibold opacity-75">
                            {ver.name}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleCopySingleComparedVersion(ver)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                            isVerCopied
                              ? 'bg-emerald-600 text-white border-emerald-600'
                              : controlBtnClasses
                          }`}
                          title={`Copiar versão ${ver.code}`}
                        >
                          {isVerCopied ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>Copiado</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copiar</span>
                            </>
                          )}
                        </button>
                      </div>

                      <p
                        className={`font-serif-bible ${textSizeClass} leading-relaxed ${
                          activeTheme === 'dark'
                            ? 'text-slate-100'
                            : activeTheme === 'sepia'
                            ? 'text-[#2C2013]'
                            : 'text-slate-800'
                        }`}
                      >
                        "{ver.text}"
                      </p>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
