import React, { useState, useEffect } from 'react';
import {
  Volume2,
  Square,
  X,
  History,
  BookMarked,
  Compass,
  Sparkles,
  Edit3,
  Check,
  Wand2,
  PenLine,
  Trash2,
  Plus,
  Languages,
} from 'lucide-react';
import type { Commentary, Verse, UserNote, CrossReference, LexiconEntry } from './types';
import { ConnectionsBadge } from './components/ConnectionsView';

export type CommentaryTab = 'commentary' | 'lexicon' | 'notes';

interface CommentaryPanelProps {
  commentary: Commentary | null;
  activeVerseData: Verse | null;
  isLoading: boolean;
  onClose?: () => void;
  isMobileModal?: boolean;
  isCuratorMode: boolean;
  onUpdateCommentary: (updated: Commentary) => void;
  onGenerateSingle: (book: string, chapter: number, verse: number) => Promise<void>;
  isGeneratingSingle: boolean;
  notes: UserNote[];
  onSaveNote: (book: string, chapter: number, verse: number | null, text: string) => Promise<void>;
  onDeleteNote: (id: number) => Promise<void>;
  connections?: CrossReference[];
  onOpenConnections?: () => void;
  readerTheme?: 'light' | 'sepia' | 'dark';
  initialTab?: CommentaryTab;
  onTabChange?: (tab: CommentaryTab) => void;
}

export const CommentaryPanel: React.FC<CommentaryPanelProps> = ({
  commentary,
  activeVerseData,
  isLoading,
  onClose,
  isMobileModal = false,
  isCuratorMode,
  onUpdateCommentary,
  onGenerateSingle,
  isGeneratingSingle,
  notes,
  onSaveNote,
  onDeleteNote,
  connections = [],
  onOpenConnections,
  readerTheme = 'light',
  initialTab = 'commentary',
  onTabChange,
}) => {
  const isDark = readerTheme === 'dark';
  const isSepia = readerTheme === 'sepia';
  const [activeTab, setActiveTab] = useState<CommentaryTab>(initialTab);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Estado do Léxico Bíblico (Hebraico / Grego & Strong)
  const [lexiconEntries, setLexiconEntries] = useState<LexiconEntry[]>([]);
  const [isLexiconLoading, setIsLexiconLoading] = useState<boolean>(false);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const handleSelectTab = (tab: CommentaryTab) => {
    setActiveTab(tab);
    if (onTabChange) {
      onTabChange(tab);
    }
  };

  useEffect(() => {
    if (!activeVerseData) {
      setLexiconEntries([]);
      return;
    }

    let cancelled = false;
    setIsLexiconLoading(true);

    fetch(
      `/api/bible/lexicon?book=${encodeURIComponent(activeVerseData.book)}&chapter=${activeVerseData.chapter}&verse=${activeVerseData.verse}`
    )
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (!cancelled) {
          const list = Array.isArray(data) ? data : data?.entries || [];
          setLexiconEntries(list);
        }
      })
      .catch(() => {
        if (!cancelled) setLexiconEntries([]);
      })
      .finally(() => {
        if (!cancelled) setIsLexiconLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [activeVerseData?.book, activeVerseData?.chapter, activeVerseData?.verse]);

  // Campos de edição do comentário (Modo Curador)
  const [historyText, setHistoryText] = useState('');
  const [exegeticalText, setExegeticalText] = useState('');
  const [practicalText, setPracticalText] = useState('');

  // Campo de nova anotação pessoal
  const [newNoteText, setNewNoteText] = useState('');
  const [isSavingNote, setIsSavingNote] = useState(false);

  useEffect(() => {
    if (commentary) {
      setHistoryText(commentary.historical_context);
      setExegeticalText(commentary.exegetical_meaning);
      setPracticalText(commentary.practical_application);
    }
    setIsEditing(false);
  }, [commentary?.id]);

  useEffect(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
  }, [activeVerseData?.verse]);

  const handleToggleSpeech = () => {
    if (!('speechSynthesis' in window)) {
      alert('Seu navegador não suporta a Web Speech API.');
      return;
    }

    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      return;
    }

    if (!commentary || !activeVerseData) return;

    const narrative =
      `Versículo ${activeVerseData.verse}. ${activeVerseData.text}. ` +
      `Contexto histórico: ${commentary.historical_context}. ` +
      `Significado exegético: ${commentary.exegetical_meaning}. ` +
      `Aplicação prática: ${commentary.practical_application}.`;

    const utterance = new SpeechSynthesisUtterance(narrative);
    utterance.lang = 'pt-BR';
    utterance.rate = 1.0;
    utterance.pitch = 1.0;

    utterance.onend = () => setIsPlaying(false);
    utterance.onerror = () => setIsPlaying(false);

    window.speechSynthesis.speak(utterance);
    setIsPlaying(true);
  };

  const handleSaveEdit = async () => {
    if (!commentary) return;
    setIsSaving(true);

    try {
      const res = await fetch(`/api/commentary/${commentary.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          historical_context: historyText,
          exegetical_meaning: exegeticalText,
          practical_application: practicalText,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.commentary) {
          onUpdateCommentary(data.commentary);
          setIsEditing(false);
        }
      }
    } catch (err) {
      console.error('Erro ao salvar comentário:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteText.trim() || !activeVerseData) return;

    setIsSavingNote(true);
    try {
      await onSaveNote(
        activeVerseData.book,
        activeVerseData.chapter,
        activeVerseData.verse,
        newNoteText.trim()
      );
      setNewNoteText('');
    } finally {
      setIsSavingNote(false);
    }
  };

  // Filtra as notas relacionadas ao versículo ativo ou notas gerais do capítulo
  const verseNotes = notes.filter((n) => n.verse === activeVerseData?.verse);

  if (!activeVerseData) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 text-center text-stone-400">
        <div className="w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center mb-4 text-stone-400">
          <BookMarked className="w-6 h-6" />
        </div>
        <h3 className="font-serif-bible text-xl font-semibold text-stone-700 mb-1">
          Comentário & Caderno
        </h3>
        <p className="text-xs text-stone-500 max-w-xs">
          Selecione qualquer versículo para acessar o comentário exegético ou registrar suas reflexões espirituais.
        </p>
      </div>
    );
  }

  return (
    <div
      className={`h-auto max-h-[85vh] overflow-hidden flex flex-col transition-colors duration-300 ${
        isDark
          ? 'bg-slate-900 text-slate-100'
          : isSepia
          ? 'bg-[#F3E9D8] text-[#3B2E1E]'
          : 'bg-[#FAF8F5] text-stone-900'
      } ${isMobileModal ? 'p-5' : 'p-6'}`}
    >
      {/* Barra Superior do Card */}
      <div
        className={`flex items-center justify-between pb-3 border-b mb-3 ${
          isDark
            ? 'border-slate-800'
            : isSepia
            ? 'border-[#DFD1B8]'
            : 'border-stone-200/80'
        }`}
      >
        <div className="flex items-center gap-2">
          <span className="bg-amber-800 text-white font-bold text-xs px-2.5 py-1 rounded-md">
            v. {activeVerseData.verse}
          </span>
          <span
            className={`font-serif-bible font-bold text-base ${
              isDark ? 'text-slate-100' : isSepia ? 'text-[#2C2013]' : 'text-stone-900'
            }`}
          >
            {activeVerseData.book} {activeVerseData.chapter}:{activeVerseData.verse}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Botão de Edição no Modo Curador */}
          {isCuratorMode && commentary && !isEditing && activeTab === 'commentary' && (
            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-amber-50 text-amber-900 border border-amber-300 hover:bg-amber-100 transition-colors"
              title="Editar comentário manualmente"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Editar</span>
            </button>
          )}

          {isCuratorMode && isEditing && activeTab === 'commentary' && (
            <button
              onClick={handleSaveEdit}
              disabled={isSaving}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-emerald-700 text-white hover:bg-emerald-800 transition-colors"
            >
              <Check className="w-3.5 h-3.5" />
              <span>{isSaving ? 'Salvando...' : 'Salvar'}</span>
            </button>
          )}

          {/* Áudio Play/Stop */}
          {commentary && !isEditing && activeTab === 'commentary' && (
            <button
              onClick={handleToggleSpeech}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                isPlaying
                  ? 'bg-rose-100 text-rose-800 border border-rose-200'
                  : isDark
                  ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                  : isSepia
                  ? 'bg-[#E9DEC8] hover:bg-[#DECDB0] text-[#4E3D28] border border-[#D4C3A3]'
                  : 'bg-stone-100 hover:bg-stone-200/80 text-stone-700 border border-stone-200'
              }`}
              title={isPlaying ? 'Parar narração' : 'Ouvir reflexão'}
            >
              {isPlaying ? (
                <>
                  <Square className="w-3.5 h-3.5 fill-current" />
                  <span>Parar</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Ouvir</span>
                </>
              )}
            </button>
          )}

          {onClose && (
            <button
              onClick={onClose}
              className={`p-1.5 rounded-lg transition-colors ${
                isDark
                  ? 'text-slate-400 hover:text-slate-100 hover:bg-slate-800'
                  : isSepia
                  ? 'text-[#7A664D] hover:text-[#2C2013] hover:bg-[#E9DEC8]'
                  : 'text-stone-400 hover:text-stone-700 hover:bg-stone-100'
              }`}
              aria-label="Fechar"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Abas: Comentário Expositivo vs. Léxico vs. Minhas Anotações */}
      <div
        className={`flex border-b mb-4 p-1 rounded-xl gap-1 ${
          isDark
            ? 'border-slate-800 bg-slate-800/70'
            : isSepia
            ? 'border-[#DFD1B8] bg-[#E9DEC8]/80'
            : 'border-stone-200 bg-stone-100/60'
        }`}
      >
        <button
          onClick={() => handleSelectTab('commentary')}
          className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1 cursor-pointer ${
            activeTab === 'commentary'
              ? isDark
                ? 'bg-slate-900 text-amber-300 shadow-2xs'
                : isSepia
                ? 'bg-[#FAF5EB] text-[#2C2013] shadow-2xs'
                : 'bg-white text-stone-900 shadow-2xs'
              : isDark
              ? 'text-slate-400 hover:text-slate-200'
              : isSepia
              ? 'text-[#7A664D] hover:text-[#2C2013]'
              : 'text-stone-500 hover:text-stone-800'
          }`}
        >
          <BookMarked className="w-3.5 h-3.5" />
          <span>Comentário</span>
        </button>

        <button
          onClick={() => handleSelectTab('lexicon')}
          className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1 cursor-pointer ${
            activeTab === 'lexicon'
              ? isDark
                ? 'bg-slate-900 text-amber-300 shadow-2xs'
                : isSepia
                ? 'bg-[#FAF5EB] text-[#2C2013] shadow-2xs'
                : 'bg-white text-stone-900 shadow-2xs'
              : isDark
              ? 'text-slate-400 hover:text-slate-200'
              : isSepia
              ? 'text-[#7A664D] hover:text-[#2C2013]'
              : 'text-stone-500 hover:text-stone-800'
          }`}
        >
          <Languages className="w-3.5 h-3.5" />
          <span>Léxico</span>
          {lexiconEntries.length > 0 && (
            <span className="bg-amber-100 text-amber-900 text-[10px] px-1.5 py-0.2 rounded-full font-bold">
              {lexiconEntries.length}
            </span>
          )}
        </button>

        <button
          onClick={() => handleSelectTab('notes')}
          className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1 cursor-pointer ${
            activeTab === 'notes'
              ? isDark
                ? 'bg-slate-900 text-amber-300 shadow-2xs'
                : isSepia
                ? 'bg-[#FAF5EB] text-[#2C2013] shadow-2xs'
                : 'bg-white text-stone-900 shadow-2xs'
              : isDark
              ? 'text-slate-400 hover:text-slate-200'
              : isSepia
              ? 'text-[#7A664D] hover:text-[#2C2013]'
              : 'text-stone-500 hover:text-stone-800'
          }`}
        >
          <PenLine className="w-3.5 h-3.5" />
          <span>Caderno</span>
          {verseNotes.length > 0 && (
            <span className="bg-amber-100 text-amber-900 text-[10px] px-1.5 py-0.2 rounded-full font-bold">
              {verseNotes.length}
            </span>
          )}
        </button>
      </div>

      {/* Citação do Versículo Selecionado */}
      <blockquote
        className={`border-l-3 border-amber-600 pl-3.5 py-1 mb-2 text-sm italic font-serif-bible rounded-r-lg ${
          isDark
            ? 'text-slate-200 bg-amber-950/30'
            : isSepia
            ? 'text-[#3B2E1E] bg-[#E9DEC8]/70'
            : 'text-stone-800 bg-amber-50/50'
        }`}
      >
        "{activeVerseData.text}"
      </blockquote>

      {/* Badge Dourado de Conexão Profética / Eco Teológico */}
      {connections.length > 0 && onOpenConnections && (
        <ConnectionsBadge
          connections={connections}
          onOpenCard={onOpenConnections}
        />
      )}

      {/* Conteúdo da Aba */}
      <div className="overflow-y-auto flex-1 pr-1 space-y-4">
        {activeTab === 'commentary' ? (
          isLoading ? (
            <div className="py-12 flex flex-col items-center justify-center space-y-3 text-stone-400">
              <div className="w-6 h-6 border-2 border-amber-600/30 border-t-amber-700 rounded-full animate-spin" />
              <p className="text-xs font-medium text-stone-500">Consultando o comentário...</p>
            </div>
          ) : commentary ? (
            isEditing ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Contexto Histórico
                  </label>
                  <textarea
                    value={historyText}
                    onChange={(e) => setHistoryText(e.target.value)}
                    className="w-full text-xs font-sans p-3 bg-white border border-stone-300 rounded-xl focus:ring-2 focus:ring-amber-500/40 focus:outline-none"
                    rows={3}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Significado Exegético
                  </label>
                  <textarea
                    value={exegeticalText}
                    onChange={(e) => setExegeticalText(e.target.value)}
                    className="w-full text-xs font-sans p-3 bg-white border border-stone-300 rounded-xl focus:ring-2 focus:ring-amber-500/40 focus:outline-none"
                    rows={4}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Aplicação Prática
                  </label>
                  <textarea
                    value={practicalText}
                    onChange={(e) => setPracticalText(e.target.value)}
                    className="w-full text-xs font-sans p-3 bg-white border border-stone-300 rounded-xl focus:ring-2 focus:ring-amber-500/40 focus:outline-none"
                    rows={3}
                  />
                </div>
              </div>
            ) : (
              <>
                <section
                  className={`border rounded-xl p-4 shadow-2xs ${
                    isDark
                      ? 'bg-slate-800/80 border-slate-700/80'
                      : isSepia
                      ? 'bg-[#FAF5EB] border-[#DFD1B8]'
                      : 'bg-white/80 border-stone-200/80'
                  }`}
                >
                  <div
                    className={`flex items-center gap-2 font-semibold text-xs tracking-wider uppercase mb-2 ${
                      isDark ? 'text-amber-300' : isSepia ? 'text-[#4E3D28]' : 'text-stone-800'
                    }`}
                  >
                    <History className="w-3.5 h-3.5 text-amber-700" />
                    <span>Contexto Histórico</span>
                  </div>
                  <p
                    className={`text-xs sm:text-sm leading-relaxed font-sans ${
                      isDark ? 'text-slate-300' : isSepia ? 'text-[#3B2E1E]' : 'text-stone-700'
                    }`}
                  >
                    {commentary.historical_context}
                  </p>
                </section>

                <section
                  className={`border rounded-xl p-4 shadow-2xs ${
                    isDark
                      ? 'bg-slate-800/80 border-slate-700/80'
                      : isSepia
                      ? 'bg-[#FAF5EB] border-[#DFD1B8]'
                      : 'bg-white/80 border-stone-200/80'
                  }`}
                >
                  <div
                    className={`flex items-center gap-2 font-semibold text-xs tracking-wider uppercase mb-2 ${
                      isDark ? 'text-amber-300' : isSepia ? 'text-[#4E3D28]' : 'text-stone-800'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-700" />
                    <span>Significado Exegético</span>
                  </div>
                  <p
                    className={`text-xs sm:text-sm leading-relaxed font-sans ${
                      isDark ? 'text-slate-300' : isSepia ? 'text-[#3B2E1E]' : 'text-stone-700'
                    }`}
                  >
                    {commentary.exegetical_meaning}
                  </p>
                </section>

                <section
                  className={`border rounded-xl p-4 shadow-2xs ${
                    isDark
                      ? 'bg-slate-800/80 border-slate-700/80'
                      : isSepia
                      ? 'bg-[#FAF5EB] border-[#DFD1B8]'
                      : 'bg-white/80 border-stone-200/80'
                  }`}
                >
                  <div
                    className={`flex items-center gap-2 font-semibold text-xs tracking-wider uppercase mb-2 ${
                      isDark ? 'text-amber-300' : isSepia ? 'text-[#4E3D28]' : 'text-stone-800'
                    }`}
                  >
                    <Compass className="w-3.5 h-3.5 text-amber-700" />
                    <span>Aplicação Prática</span>
                  </div>
                  <p
                    className={`text-xs sm:text-sm leading-relaxed font-sans ${
                      isDark ? 'text-slate-300' : isSepia ? 'text-[#3B2E1E]' : 'text-stone-700'
                    }`}
                  >
                    {commentary.practical_application}
                  </p>
                </section>
              </>
            )
          ) : (
            <div className="p-6 rounded-xl border border-dashed border-amber-300 bg-amber-50/40 text-center space-y-3">
              <p className="text-stone-700 font-serif-bible text-base font-medium">
                Comentário deste versículo em elaboração
              </p>
              <p className="text-xs text-stone-500">
                A reflexão exegética para esta passagem será indexada em breve.
              </p>

              {isCuratorMode && (
                <div className="pt-2">
                  <button
                    onClick={() =>
                      onGenerateSingle(
                        activeVerseData.book,
                        activeVerseData.chapter,
                        activeVerseData.verse
                      )
                    }
                    disabled={isGeneratingSingle}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-amber-800 text-white hover:bg-amber-900 transition-all shadow-xs disabled:opacity-50"
                  >
                    <Wand2 className="w-3.5 h-3.5" />
                    <span>
                      {isGeneratingSingle ? 'Gerando com IA...' : 'Gerar com IA agora'}
                    </span>
                  </button>
                </div>
              )}
            </div>
          )
        ) : activeTab === 'lexicon' ? (
          /* Aba: Léxico Bíblico & Termos Originais (Hebraico/Grego & Strong) */
          isLexiconLoading ? (
            <div className="py-12 flex flex-col items-center justify-center space-y-3 text-stone-400">
              <div className="w-6 h-6 border-2 border-amber-600/30 border-t-amber-700 rounded-full animate-spin" />
              <p className="text-xs font-medium text-stone-500">
                Consultando léxico original (Strong)...
              </p>
            </div>
          ) : lexiconEntries.length === 0 ? (
            <div className="p-6 rounded-xl border border-dashed border-amber-300 bg-amber-50/40 text-center space-y-2">
              <p className="text-stone-700 font-serif-bible text-base font-medium">
                Nenhum termo léxico indexado
              </p>
              <p className="text-xs text-stone-500">
                Selecione outro versículo para inspecionar as raízes hebraicas e gregas.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {lexiconEntries.map((item) => {
                const isHebrew = item.language === 'Hebrew';
                return (
                  <article
                    key={item.strong}
                    className={`border rounded-xl p-4 shadow-2xs transition-colors ${
                      isDark
                        ? 'bg-slate-800/85 border-slate-700/80'
                        : isSepia
                        ? 'bg-[#FAF5EB] border-[#DFD1B8]'
                        : 'bg-white/90 border-stone-200/80'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div>
                        {/* Palavra no original com tipografia serifada destacada */}
                        <div
                          className={`font-serif-bible text-2xl sm:text-3xl font-bold leading-tight tracking-wide ${
                            isDark
                              ? 'text-amber-300'
                              : isSepia
                              ? 'text-[#2C2013]'
                              : 'text-stone-900'
                          }`}
                          dir={isHebrew ? 'rtl' : 'ltr'}
                        >
                          {item.word}
                        </div>

                        {/* Transliteração */}
                        <div
                          className={`text-xs sm:text-sm font-semibold italic mt-0.5 ${
                            isDark
                              ? 'text-slate-300'
                              : isSepia
                              ? 'text-[#5C472E]'
                              : 'text-amber-900'
                          }`}
                        >
                          {item.transliteration}
                        </div>
                      </div>

                      {/* Etiqueta do Código Strong + Idioma Original */}
                      <div className="flex flex-col items-end gap-1 shrink-0">
                        <span
                          className={`px-2.5 py-0.5 rounded-lg text-[11px] font-mono font-extrabold tracking-wider border ${
                            isDark
                              ? 'bg-amber-500/20 text-amber-300 border-amber-400/30'
                              : isSepia
                              ? 'bg-[#E9DEC8] text-[#3B2E1E] border-[#D4C3A3]'
                              : 'bg-amber-50 text-amber-900 border-amber-300/80'
                          }`}
                          title={`Código Strong ${item.strong}`}
                        >
                          Strong {item.strong}
                        </span>
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                            isDark
                              ? 'bg-slate-900 text-slate-400'
                              : isSepia
                              ? 'bg-[#EFE4CE] text-[#6E583D]'
                              : 'bg-stone-100 text-stone-600'
                          }`}
                        >
                          {isHebrew ? 'Hebraico' : 'Grego'}
                        </span>
                      </div>
                    </div>

                    {/* Definição exegética clara e significado contextual */}
                    <p
                      className={`text-xs sm:text-sm leading-relaxed font-sans pt-2 border-t ${
                        isDark
                          ? 'text-slate-300 border-slate-700/70'
                          : isSepia
                          ? 'text-[#3B2E1E] border-[#E5D8C1]'
                          : 'text-stone-700 border-stone-100'
                      }`}
                    >
                      {item.meaning}
                    </p>
                  </article>
                );
              })}
            </div>
          )
        ) : (
          /* Aba: Minhas Anotações */
          <div className="space-y-4">
            {/* Formulário de Nova Anotação */}
            <form onSubmit={handleAddNote} className="space-y-2">
              <textarea
                value={newNoteText}
                onChange={(e) => setNewNoteText(e.target.value)}
                placeholder="Escreva sua reflexão, oração ou revelação sobre este versículo..."
                className="w-full text-xs font-sans p-3 bg-white border border-stone-300 rounded-xl focus:ring-2 focus:ring-amber-500/40 focus:outline-none placeholder:text-stone-400"
                rows={3}
              />
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={!newNoteText.trim() || isSavingNote}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-amber-800 text-white hover:bg-amber-900 disabled:opacity-40 transition-all"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{isSavingNote ? 'Salvando...' : 'Salvar Nota'}</span>
                </button>
              </div>
            </form>

            {/* Lista de Notas do Versículo */}
            <div className="space-y-2.5 pt-2">
              {verseNotes.length === 0 ? (
                <p className="text-center text-xs text-stone-400 py-4 italic">
                  Nenhuma anotação neste versículo ainda.
                </p>
              ) : (
                verseNotes.map((n) => (
                  <div
                    key={n.id}
                    className="p-3 bg-white border border-stone-200/90 rounded-xl shadow-2xs group relative"
                  >
                    <p className="text-xs text-stone-800 font-sans whitespace-pre-wrap leading-relaxed pr-6">
                      {n.note_text}
                    </p>
                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-stone-100 text-[10px] text-stone-400">
                      <span>{new Date(n.updated_at).toLocaleDateString('pt-BR')}</span>
                      <button
                        onClick={() => onDeleteNote(n.id)}
                        className="text-stone-400 hover:text-rose-600 p-1 rounded transition-colors"
                        title="Excluir nota"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
