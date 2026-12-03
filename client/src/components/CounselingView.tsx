import React, { useEffect, useState } from 'react';
import { 
  HeartHandshake, 
  Sparkles, 
  BookOpen, 
  Layers, 
  CheckCircle2, 
  Copy, 
  Check, 
  ArrowRight, 
  ShieldAlert, 
  Cross, 
  Search,
  ChevronRight
} from 'lucide-react';
import type { CounselingStudy } from '../types';

interface CounselingViewProps {
  onNavigateToReader: (book: string, chapter: number) => void;
}

export const CounselingView: React.FC<CounselingViewProps> = ({ onNavigateToReader }) => {
  const [studies, setStudies] = useState<CounselingStudy[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
  const [selectedStudy, setSelectedStudy] = useState<CounselingStudy | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Carregar categorias e estudos
  useEffect(() => {
    setIsLoading(true);
    Promise.all([
      fetch('/api/counseling/categories').then((res) => (res.ok ? res.json() : [])),
      fetch('/api/counseling/studies').then((res) => (res.ok ? res.json() : []))
    ])
      .then(([cats, items]: [string[], CounselingStudy[]]) => {
        setCategories(cats);
        setStudies(items);
        if (items.length > 0) {
          setSelectedStudy(items[0]);
        }
        setIsLoading(false);
      })
      .catch((err) => {
        console.error('Erro ao carregar estudos de aconselhamento:', err);
        setIsLoading(false);
      });
  }, []);

  // Filtrar estudos por categoria e busca
  const filteredStudies = studies.filter((item) => {
    const matchesCategory =
      selectedCategory === 'Todas' || item.category.toLowerCase() === selectedCategory.toLowerCase();
    const query = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !query ||
      item.theme.toLowerCase().includes(query) ||
      `${item.book} ${item.chapter}`.toLowerCase().includes(query) ||
      item.pain_diagnosis.toLowerCase().includes(query) ||
      item.biblical_counsel.toLowerCase().includes(query);

    return matchesCategory && matchesQuery;
  });

  const handleCopyPrayer = () => {
    if (!selectedStudy?.guided_prayer) return;
    navigator.clipboard.writeText(selectedStudy.guided_prayer);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2500);
  };

  const predefinedCategories = [
    'Todas',
    'Emoções & Culpa',
    'Relacionamentos & Família',
    'Propósito & Identidade',
    'Luto & Crise',
  ];

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-in fade-in duration-300">
      {/* 1. Cabeçalho Pastoral Premium */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 border border-indigo-500/30 p-6 sm:p-8 text-white shadow-xl">
        <div className="absolute -right-8 -top-8 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-8 -bottom-8 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 text-xs font-semibold tracking-wide uppercase">
              <HeartHandshake className="w-3.5 h-3.5 text-amber-400" />
              <span>Aconselhamento Bíblico Integrado</span>
            </div>
            <h1 className="font-serif-bible text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
              Hagah Conselheiro
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Diagnóstico empático das feridas humanas, direção terapêutica sob a luz das Escrituras e passos de restauração pastoral para o coração.
            </p>
          </div>

          <div className="flex md:flex-col items-center md:items-end justify-between gap-3 shrink-0">
            <div className="text-right">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 block">
                Acervo Canônico
              </span>
              <span className="font-serif-bible text-2xl font-bold text-white">
                {studies.length} {studies.length === 1 ? 'Capítulo' : 'Capítulos'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Barra de Filtros e Busca */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between bg-white p-3 sm:p-4 rounded-2xl border border-slate-200/80 shadow-xs">
        {/* Categorias em Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 custom-scrollbar">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1 mr-1 shrink-0">
            <Layers className="w-3.5 h-3.5 text-indigo-500" />
          </span>
          {predefinedCategories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium tracking-wide transition-all cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? 'bg-indigo-600 text-white font-semibold shadow-xs'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Input de Busca Rápida */}
        <div className="relative w-full sm:w-64 shrink-0">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Buscar por tema ou dor..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 rounded-xl text-xs bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-slate-800"
          />
        </div>
      </div>

      {/* 3. Layout Principal: Lista de Capítulos + Estudo Detalhado */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Coluna Lateral: Lista de Capítulos Disponíveis */}
        <div className="lg:col-span-4 space-y-2.5">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Estudos Disponíveis ({filteredStudies.length})
            </span>
            <span className="text-[11px] text-slate-400">Gênesis</span>
          </div>

          <div className="space-y-2 max-h-[680px] overflow-y-auto pr-1 custom-scrollbar">
            {isLoading ? (
              <div className="p-8 text-center text-slate-400 text-xs">Carregando estudos...</div>
            ) : filteredStudies.length === 0 ? (
              <div className="p-8 text-center bg-white rounded-2xl border border-slate-200 text-slate-500 text-xs">
                Nenhum estudo encontrado para este filtro.
              </div>
            ) : (
              filteredStudies.map((study) => {
                const isCurrent = selectedStudy?.id === study.id;
                return (
                  <button
                    key={study.id}
                    onClick={() => setSelectedStudy(study)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer flex flex-col gap-2 ${
                      isCurrent
                        ? 'bg-indigo-950 text-white border-indigo-500 shadow-md ring-1 ring-indigo-500/40'
                        : 'bg-white hover:bg-slate-50 border-slate-200/90 text-slate-800 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                          isCurrent
                            ? 'bg-indigo-500/30 text-indigo-200 border border-indigo-400/30'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {study.book} {study.chapter}
                      </span>
                      <span
                        className={`text-[10px] font-medium px-2 py-0.5 rounded-md truncate max-w-[150px] ${
                          isCurrent ? 'text-amber-300 bg-amber-400/10' : 'text-slate-500 bg-slate-50'
                        }`}
                      >
                        {study.category}
                      </span>
                    </div>

                    <h3 className={`font-serif-bible font-bold text-sm sm:text-base leading-snug ${isCurrent ? 'text-white' : 'text-slate-900'}`}>
                      {study.theme}
                    </h3>

                    <p className={`text-xs line-clamp-2 leading-relaxed ${isCurrent ? 'text-indigo-200' : 'text-slate-500'}`}>
                      {study.pain_diagnosis}
                    </p>

                    <div className="flex items-center justify-end text-[11px] font-semibold pt-1">
                      <span className={`inline-flex items-center gap-1 ${isCurrent ? 'text-amber-400' : 'text-indigo-600'}`}>
                        Ver Estudo <ChevronRight className="w-3 h-3" />
                      </span>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Coluna Central: Card de Exibição do Estudo Completo */}
        <div className="lg:col-span-8">
          {selectedStudy ? (
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 sm:p-8 space-y-6">
              
              {/* Header do Estudo Selecionado */}
              <div className="border-b border-slate-100 pb-5 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200/60">
                      {selectedStudy.book} {selectedStudy.chapter}
                    </span>
                    <span className="text-xs font-semibold px-3 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200/60">
                      {selectedStudy.category}
                    </span>
                  </div>

                  <button
                    onClick={() => onNavigateToReader(selectedStudy.book, selectedStudy.chapter)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-indigo-600 hover:text-white text-slate-700 text-xs font-semibold transition-all cursor-pointer group shadow-2xs"
                    title={`Abrir ${selectedStudy.book} ${selectedStudy.chapter} no leitor`}
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Ler Capítulo Completo</span>
                    <ArrowRight className="w-3 h-3 text-slate-400 group-hover:text-white transition-colors" />
                  </button>
                </div>

                <h2 className="font-serif-bible text-2xl sm:text-3xl font-bold text-slate-900 leading-tight">
                  {selectedStudy.theme}
                </h2>
              </div>

              {/* Seção 1: Diagnóstico da Dor e Fragilidade Humana */}
              <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 text-slate-200 p-5 sm:p-6 border border-slate-800 space-y-2.5 shadow-md">
                <div className="flex items-center gap-2 text-rose-400">
                  <ShieldAlert className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Diagnóstico da Dor & Fragilidade Humana
                  </span>
                </div>
                <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                  {selectedStudy.pain_diagnosis}
                </p>
              </div>

              {/* Seção 2: Princípio Bíblico & Direção Terapêutica */}
              <div className="rounded-2xl bg-amber-50/60 border border-amber-200/80 p-5 sm:p-6 space-y-2.5">
                <div className="flex items-center gap-2 text-amber-800">
                  <Sparkles className="w-4 h-4 text-amber-600" />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Direção Bíblica & Terapêutica da Palavra
                  </span>
                </div>
                <p className="text-sm sm:text-base leading-relaxed text-slate-800 font-serif">
                  {selectedStudy.biblical_counsel}
                </p>
              </div>

              {/* Seção 3: Passos Práticos de Cuidado Pastoral */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-indigo-700">
                  <CheckCircle2 className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Passos Práticos de Acolhimento & Cura (3 Passos)
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2.5">
                  {selectedStudy.pastoral_steps.map((step, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3.5 hover:border-indigo-300/60 transition-colors"
                    >
                      <span className="w-7 h-7 rounded-xl bg-indigo-600 text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-xs">
                        {idx + 1}
                      </span>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed pt-0.5">
                        {step}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Seção 4: Oração Pastoral Guiada */}
              <div className="rounded-2xl bg-indigo-950 text-indigo-100 p-5 sm:p-6 border border-indigo-800/60 space-y-3 shadow-lg relative overflow-hidden">
                <div className="absolute right-0 top-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-amber-300">
                    <HeartHandshake className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-wider">
                      Oração Meditativa Pastoral
                    </span>
                  </div>

                  <button
                    onClick={handleCopyPrayer}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-indigo-900/80 hover:bg-indigo-800 text-indigo-200 hover:text-white text-xs font-medium border border-indigo-700/60 transition-all cursor-pointer"
                    title="Copiar oração para orar ou compartilhar"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400 font-semibold">Copiada</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copiar Oração</span>
                      </>
                    )}
                  </button>
                </div>

                <blockquote className="italic font-serif text-sm sm:text-base text-indigo-100 leading-relaxed pl-3 border-l-2 border-amber-400/60">
                  "{selectedStudy.guided_prayer}"
                </blockquote>
              </div>

            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center text-slate-400">
              <HeartHandshake className="w-10 h-10 mx-auto mb-3 opacity-30 text-indigo-600" />
              <p className="text-sm font-medium">Selecione um capítulo ao lado para abrir o estudo de aconselhamento.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
