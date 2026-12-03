import React, { useEffect, useState, useRef } from 'react';
import { 
  BookOpen, 
  Sparkles, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2, 
  Share2, 
  Check, 
  ArrowRight,
  Layers,
  ChevronDown,
  X
} from 'lucide-react';
import type { BookExpositionSection } from '../types';

// Divisão canônica de livros bíblicos
const OLD_TESTAMENT_BOOKS = [
  'Gênesis', 'Êxodo', 'Levítico', 'Números', 'Deuteronômio',
  'Josué', 'Juízes', 'Rute', '1 Samuel', '2 Samuel', '1 Reis', '2 Reis',
  '1 Crônicas', '2 Crônicas', 'Esdras', 'Neemias', 'Ester',
  'Jó', 'Salmos', 'Provérbios', 'Eclesiastes', 'Cantares', 'Cânticos', 'Cantares de Salomão',
  'Isaías', 'Jeremias', 'Lamentações', 'Ezequiel', 'Daniel',
  'Oséias', 'Oseias', 'Joel', 'Amós', 'Amos', 'Obadias', 'Jonas', 'Miqueias', 'Miquéias',
  'Naum', 'Habacuque', 'Sofonias', 'Ageu', 'Zacarias', 'Malaquias'
];

const NEW_TESTAMENT_BOOKS = [
  'Mateus', 'Marcos', 'Lucas', 'João', 'Atos',
  'Romanos', '1 Coríntios', '2 Coríntios', 'Gálatas', 'Efésios', 'Filipenses', 'Colossenses',
  '1 Tessalonicenses', '2 Tessalonicenses', '1 Timóteo', '2 Timóteo', 'Tito', 'Filemom',
  'Hebreus', 'Tiago', '1 Pedro', '2 Pedro', '1 João', '2 João', '3 João', 'Judas', 'Apocalipse'
];

const normalizeBookName = (str: string) =>
  str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();

const isCantaresVariation = (norm: string) =>
  norm === 'cantares' || norm === 'canticos' || norm === 'cantares de salomao' || norm === 'cantico dos canticos';

const isOldTestament = (book: string) => {
  const norm = normalizeBookName(book);
  if (isCantaresVariation(norm)) return true;
  return OLD_TESTAMENT_BOOKS.some((b) => normalizeBookName(b) === norm);
};

const isNewTestament = (book: string) => {
  const norm = normalizeBookName(book);
  return NEW_TESTAMENT_BOOKS.some((b) => normalizeBookName(b) === norm);
};

interface BookExpositionViewProps {
  initialBook?: string;
  initialChapter?: number;
  onNavigateToReader?: (book: string, chapter: number) => void;
}

export const BookExpositionView: React.FC<BookExpositionViewProps> = ({
  initialBook = 'Gênesis',
  initialChapter = 1,
  onNavigateToReader,
}) => {
  const [availableBooks, setAvailableBooks] = useState<string[]>(['Gênesis', 'Êxodo']);
  const [selectedBook, setSelectedBook] = useState<string>(initialBook);
  const [selectedChapter, setSelectedChapter] = useState<number>(initialChapter);
  const [availableChapters, setAvailableChapters] = useState<number[]>([]);
  const [sections, setSections] = useState<BookExpositionSection[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [copiedSectionId, setCopiedSectionId] = useState<number | null>(null);
  const [isChapterModalOpen, setIsChapterModalOpen] = useState<boolean>(false);
  const [activeTestament, setActiveTestament] = useState<'OT' | 'NT'>('OT');

  const activeRailBtnRef = useRef<HTMLButtonElement | null>(null);
  const railContainerRef = useRef<HTMLDivElement | null>(null);

  // Carregar livros disponíveis com exposição
  useEffect(() => {
    fetch('/api/expositions/books')
      .then((res) => (res.ok ? res.json() : []))
      .then((data: string[]) => {
        if (Array.isArray(data) && data.length > 0) {
          setAvailableBooks(data);
        }
      })
      .catch((err) => {
        console.error('Erro ao buscar livros com exposição:', err);
      });
  }, []);

  // Carregar capítulos disponíveis para o livro selecionado
  useEffect(() => {
    fetch(`/api/expositions/chapters/${encodeURIComponent(selectedBook)}`)
      .then((res) => (res.ok ? res.json() : []))
      .then((data: number[]) => {
        setAvailableChapters(data);
        if (data.length > 0 && !data.includes(selectedChapter)) {
          setSelectedChapter(data[0]);
        }
      })
      .catch((err) => {
        console.error('Erro ao buscar capítulos com exposição:', err);
        setAvailableChapters([]);
      });
  }, [selectedBook]);

  // Carregar seções expositivas do capítulo atual
  useEffect(() => {
    setIsLoading(true);
    fetch(`/api/expositions/${encodeURIComponent(selectedBook)}/${selectedChapter}`)
      .then((res) => (res.ok ? res.json() : []))
      .then((data: BookExpositionSection[]) => {
        setSections(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error('Erro ao buscar seções expositivas:', err);
        setSections([]);
        setIsLoading(false);
      });
  }, [selectedBook, selectedChapter]);

  // Sincronizar aba ativa de acordo com o livro selecionado
  useEffect(() => {
    if (isNewTestament(selectedBook)) {
      setActiveTestament('NT');
    } else {
      setActiveTestament('OT');
    }
  }, [selectedBook]);

  // Sincronizar centralização do botão do capítulo ativo no trilho rápido
  useEffect(() => {
    if (activeRailBtnRef.current) {
      activeRailBtnRef.current.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  }, [selectedChapter, availableChapters]);

  const handleCopySection = (sec: BookExpositionSection) => {
    const textToCopy = `[${selectedBook} ${selectedChapter} - ${sec.section_title}]\n\n${sec.biblical_text ? `"${sec.biblical_text}"\n\n` : ''}EXPOSIÇÃO:\n${sec.exposition}\n\nAPLICAÇÃO PRÁTICA:\n${sec.life_application}`;
    navigator.clipboard.writeText(textToCopy);
    setCopiedSectionId(sec.id);
    setTimeout(() => setCopiedSectionId(null), 2000);
  };

  const currentIndex = availableChapters.indexOf(selectedChapter);
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex !== -1 && currentIndex < availableChapters.length - 1;

  const handlePrev = () => {
    if (hasPrev) {
      setSelectedChapter(availableChapters[currentIndex - 1]);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNext = () => {
    if (hasNext) {
      setSelectedChapter(availableChapters[currentIndex + 1]);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const scrollRail = (direction: 'left' | 'right') => {
    if (railContainerRef.current) {
      const scrollAmount = direction === 'left' ? -240 : 240;
      railContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const handleSelectChapter = (ch: number) => {
    setSelectedChapter(ch);
    setIsChapterModalOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-300 pb-16">
      
      {/* 1. Header do Livro & Navegação por Capítulos */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs p-6 sm:p-8 space-y-6">
        {/* Linha 1: Badge e Botão "Abrir no Leitor Geral" isolados e alinhados */}
        <div className="flex items-center justify-between gap-3 pb-1 border-b border-slate-100">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200/60 text-xs font-semibold uppercase tracking-wider shrink-0">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span>Estudo Expositivo Corrido</span>
          </div>

          {onNavigateToReader && (
            <button
              onClick={() => onNavigateToReader(selectedBook, selectedChapter)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-2xl bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-700 text-xs font-semibold transition-all cursor-pointer group shadow-2xs shrink-0 whitespace-nowrap min-w-[140px]"
            >
              <BookOpen className="w-4 h-4" />
              <span>Abrir no Leitor Geral</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-white transition-colors" />
            </button>
          )}
        </div>

        {/* Linha 2: Seletor Canônico por Testamentos com Grade Flexível Fluida (flex-wrap) */}
        <div className="space-y-3 pt-1">
          {/* Abas Compactas de Alternância dos Testamentos */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTestament('OT')}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                activeTestament === 'OT'
                  ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                  : 'bg-slate-100 hover:bg-slate-200/80 text-slate-600 border-slate-200/70'
              }`}
            >
              <span>Antigo Testamento</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                activeTestament === 'OT' ? 'bg-slate-800 text-slate-200' : 'bg-slate-200 text-slate-700'
              }`}>
                {availableBooks.filter((b) => isOldTestament(b)).length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTestament('NT')}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                activeTestament === 'NT'
                  ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                  : 'bg-slate-100 hover:bg-slate-200/80 text-slate-600 border-slate-200/70'
              }`}
            >
              <span>Novo Testamento</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                activeTestament === 'NT' ? 'bg-slate-800 text-slate-200' : 'bg-slate-200 text-slate-700'
              }`}>
                {availableBooks.filter((b) => isNewTestament(b)).length}
              </span>
            </button>
          </div>

          {/* Grade Flexível com Quebra Automática de Linha (flex-wrap) */}
          <div className="flex flex-wrap items-center gap-2 py-1 w-full">
            {availableBooks
              .filter((b) => activeTestament === 'OT' ? isOldTestament(b) : isNewTestament(b))
              .map((b) => {
                const isCurrent = selectedBook === b;
                return (
                  <button
                    key={b}
                    type="button"
                    onClick={() => {
                      setSelectedBook(b);
                      setSelectedChapter(1);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`whitespace-nowrap px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer border ${
                      isCurrent
                        ? 'bg-blue-600 text-white font-semibold border-blue-600 shadow-xs ring-2 ring-blue-500/20'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200/70 hover:border-slate-300'
                    }`}
                  >
                    {b}
                  </button>
                );
              })}

            {availableBooks.filter((b) => activeTestament === 'OT' ? isOldTestament(b) : isNewTestament(b)).length === 0 && (
              <div className="text-xs text-slate-400 italic py-2">
                Nenhum livro deste testamento com estudos cadastrados no momento.
              </div>
            )}
          </div>
        </div>

        {/* Linha 3: Título do Livro, Dropdown de Capítulos e Frase Descritiva */}
        <div className="space-y-1">
          <div className="flex items-center flex-wrap gap-3">
            <h1 className="font-serif-bible text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              {selectedBook} {selectedChapter}
            </h1>

            {/* Dropdown / Modal Suspenso com Grade Responsiva de Capítulos */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsChapterModalOpen(!isChapterModalOpen)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 border border-slate-200/80 text-xs font-bold transition-all cursor-pointer shadow-2xs group"
                title="Abrir grade de capítulos"
              >
                <Layers className="w-3.5 h-3.5 text-blue-600 group-hover:scale-110 transition-transform" />
                <span>Capítulo {selectedChapter}</span>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${isChapterModalOpen ? 'rotate-180' : ''}`} />
              </button>

              {isChapterModalOpen && (
                <>
                  <div 
                    className="fixed inset-0 z-40 bg-slate-900/20 backdrop-blur-2xs sm:hidden"
                    onClick={() => setIsChapterModalOpen(false)} 
                  />
                  <div className="fixed sm:absolute left-4 right-4 sm:left-0 sm:right-auto top-28 sm:top-full mt-2 sm:w-[380px] md:w-[460px] bg-white rounded-2xl border border-slate-200 shadow-2xl p-4 sm:p-5 z-50 animate-in fade-in zoom-in-95 duration-150">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
                      <div className="flex items-center gap-2">
                        <Layers className="w-4 h-4 text-blue-600" />
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                          Selecionar Capítulo ({availableChapters.length})
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setIsChapterModalOpen(false)}
                        className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-1.5 max-h-[300px] overflow-y-auto pr-1">
                      {availableChapters.map((ch) => {
                        const isCurrent = selectedChapter === ch;
                        return (
                          <button
                            key={`grid-${ch}`}
                            type="button"
                            onClick={() => handleSelectChapter(ch)}
                            className={`h-9 rounded-xl font-bold text-xs flex items-center justify-center transition-all cursor-pointer ${
                              isCurrent
                                ? 'bg-blue-600 text-white shadow-md ring-2 ring-blue-500/40 scale-105'
                                : 'bg-slate-50 hover:bg-blue-50 text-slate-700 hover:text-blue-600 border border-slate-200/60'
                            }`}
                          >
                            {ch}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          <p className="text-slate-500 text-xs sm:text-sm">
            Leitura linear, explicativa e prática dividida por blocos de sentido.
          </p>
        </div>

        {/* Trilho Rápido Horizontal Otimizado (Pílulas compactas com apenas o número e setas) */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              Trilho Rápido de Capítulos
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              {availableChapters.length} capítulos
            </span>
          </div>

          <div className="relative flex items-center gap-1 group/rail">
            {/* Seta Esquerda */}
            <button
              type="button"
              onClick={() => scrollRail('left')}
              aria-label="Rolar capítulos para a esquerda"
              className="w-8 h-8 rounded-full bg-white hover:bg-slate-100 border border-slate-200/90 text-slate-600 hover:text-slate-900 flex items-center justify-center shrink-0 shadow-xs transition-all cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Container do Trilho sem scrollbar visível */}
            <div 
              ref={railContainerRef}
              className="flex items-center gap-1.5 overflow-x-auto py-1 px-1 scroll-smooth scrollbar-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] w-full"
            >
              {availableChapters.map((ch) => {
                const isCurrent = selectedChapter === ch;
                return (
                  <button
                    key={`rail-${ch}`}
                    ref={isCurrent ? activeRailBtnRef : null}
                    type="button"
                    onClick={() => {
                      setSelectedChapter(ch);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`w-9 h-9 shrink-0 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center ${
                      isCurrent
                        ? 'bg-blue-600 text-white shadow-sm ring-2 ring-blue-500/30 scale-105'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 border border-transparent'
                    }`}
                  >
                    {ch}
                  </button>
                );
              })}
            </div>

            {/* Seta Direita */}
            <button
              type="button"
              onClick={() => scrollRail('right')}
              aria-label="Rolar capítulos para a direita"
              className="w-8 h-8 rounded-full bg-white hover:bg-slate-100 border border-slate-200/90 text-slate-600 hover:text-slate-900 flex items-center justify-center shrink-0 shadow-xs transition-all cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 2. Corpo Principal: Fluxo Linear Corrido de Seções */}
      {isLoading ? (
        <div className="p-12 text-center text-slate-400 text-sm space-y-3">
          <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
          <p>Carregando seções expositivas de {selectedBook} {selectedChapter}...</p>
        </div>
      ) : sections.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center text-slate-500 space-y-2">
          <BookOpen className="w-10 h-10 mx-auto text-slate-300" />
          <p className="font-serif-bible text-lg font-bold text-slate-800">
            Nenhuma seção expositiva encontrada
          </p>
          <p className="text-xs text-slate-400">
            Ainda não há conteúdo cadastrado para {selectedBook} {selectedChapter}.
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          {sections.map((sec, idx) => (
            <article
              key={sec.id}
              className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-9 space-y-6 transition-all hover:border-slate-300"
            >
              {/* Header da Seção */}
              <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-blue-600 text-white font-bold text-xs flex items-center justify-center shadow-xs">
                      {sec.section_order}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-md border border-blue-200/60 font-mono">
                      vv. {sec.verse_range}
                    </span>
                  </div>
                  <h2 className="font-serif-bible text-2xl sm:text-3xl font-bold text-slate-900 leading-tight pt-1">
                    {sec.section_title}
                  </h2>
                </div>

                {/* Ações Rápidas (Copiar/Compartilhar) */}
                <button
                  onClick={() => handleCopySection(sec)}
                  className="p-2 rounded-xl text-slate-400 hover:text-blue-600 hover:bg-blue-50 border border-transparent hover:border-blue-200 transition-all cursor-pointer shrink-0"
                  title="Copiar texto e explicação desta seção"
                >
                  {copiedSectionId === sec.id ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Share2 className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Bloco do Texto Bíblico Correspondente */}
              {sec.biblical_text && (
                <div className="p-5 sm:p-6 rounded-2xl bg-amber-50/50 border-l-4 border-l-amber-500 border border-amber-200/60 text-slate-800 space-y-1.5 shadow-2xs">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-amber-800/80 block">
                    Texto Sagrado ({selectedBook} {selectedChapter}:{sec.verse_range})
                  </span>
                  <blockquote className="font-serif-bible text-base sm:text-lg leading-relaxed text-slate-900 italic">
                    "{sec.biblical_text}"
                  </blockquote>
                </div>
              )}

              {/* Comentário Expositivo Narrativo */}
              <div className="space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-blue-600" /> Exposição Bíblica & Significado
                </span>
                <p className="font-serif text-base sm:text-lg text-slate-800 leading-relaxed text-justify sm:text-left">
                  {sec.exposition}
                </p>
              </div>

              {/* Card de Aplicação Prática para a Vida */}
              <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-emerald-50/80 to-teal-50/50 border border-emerald-200/80 space-y-2 shadow-2xs">
                <div className="flex items-center gap-2 text-emerald-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Aplicação Prática para a Sua Vida
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-emerald-950 font-medium leading-relaxed">
                  {sec.life_application}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* 3. Rodapé de Navegação Natural entre Capítulos */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-4 sm:p-6 shadow-xs flex items-center justify-between gap-4">
        <button
          onClick={handlePrev}
          disabled={!hasPrev}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            hasPrev
              ? 'bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-700 shadow-2xs'
              : 'bg-slate-50 text-slate-300 cursor-not-allowed border border-slate-100'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Capítulo Anterior</span>
        </button>

        <span className="text-xs font-semibold text-slate-400 hidden sm:inline">
          {selectedBook} • Capítulo {selectedChapter} de {availableChapters.length}
        </span>

        <button
          onClick={handleNext}
          disabled={!hasNext}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            hasNext
              ? 'bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-700 shadow-2xs'
              : 'bg-slate-50 text-slate-300 cursor-not-allowed border border-slate-100'
          }`}
        >
          <span>Próximo Capítulo</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
