import React, { useEffect, useState, useRef, useMemo } from 'react';
import {
  Search,
  BookOpen,
  MapPin,
  GraduationCap,
  Sparkles,
  ArrowRight,
  X,
  CornerDownLeft,
} from 'lucide-react';
import type { ThematicAtlasPoint } from '../types';
import type { ReaderTheme } from '../BibleReader';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedVersion: string;
  readerTheme?: ReaderTheme;
  onNavigateToPassage: (book: string, chapter: number, verse?: number) => void;
  onSelectAtlasPoint: (point: ThematicAtlasPoint) => void;
  onSelectThematicStudy: (studyId: number | string, moduleOrder?: number) => void;
}

interface CatalogThematicItem {
  type: 'study' | 'module';
  studyId: number;
  slug: string;
  studyTitle?: string;
  title: string;
  subtitle: string;
  category: string;
  moduleOrder: number;
}

interface VerseSearchResult {
  id: number;
  version_id: string;
  book: string;
  chapter: number;
  verse: number;
  text: string;
  reference: string;
}

interface CanonicalBookEntry {
  name: string;
  chapters: number;
  aliases: string[];
}

const CANONICAL_BOOKS: CanonicalBookEntry[] = [
  { name: 'Gênesis', chapters: 50, aliases: ['gn', 'gen', 'genesis'] },
  { name: 'Êxodo', chapters: 40, aliases: ['ex', 'exo', 'exodo'] },
  { name: 'Levítico', chapters: 27, aliases: ['lv', 'lev', 'levitico'] },
  { name: 'Números', chapters: 36, aliases: ['nm', 'num', 'numeros'] },
  { name: 'Deuteronômio', chapters: 34, aliases: ['dt', 'deut', 'deuteronomio'] },
  { name: 'Josué', chapters: 24, aliases: ['js', 'jos', 'josue'] },
  { name: 'Juízes', chapters: 21, aliases: ['jz', 'juiz', 'juizes'] },
  { name: 'Rute', chapters: 4, aliases: ['rt', 'rut', 'rute'] },
  { name: '1 Samuel', chapters: 31, aliases: ['1sm', '1 sm', '1sam', '1 samuel'] },
  { name: '2 Samuel', chapters: 24, aliases: ['2sm', '2 sm', '2sam', '2 samuel'] },
  { name: '1 Reis', chapters: 22, aliases: ['1rs', '1 rs', '1reis', '1 reis'] },
  { name: '2 Reis', chapters: 25, aliases: ['2rs', '2 rs', '2reis', '2 reis'] },
  { name: '1 Crônicas', chapters: 29, aliases: ['1cr', '1 cr', '1cron', '1 cronicas'] },
  { name: '2 Crônicas', chapters: 36, aliases: ['2cr', '2 cr', '2cron', '2 cronicas'] },
  { name: 'Esdras', chapters: 10, aliases: ['ed', 'esd', 'esdras'] },
  { name: 'Neemias', chapters: 13, aliases: ['ne', 'neem', 'neemias'] },
  { name: 'Ester', chapters: 10, aliases: ['et', 'est', 'ester'] },
  { name: 'Jó', chapters: 42, aliases: ['jo', 'jó', 'job'] },
  { name: 'Salmos', chapters: 150, aliases: ['sl', 'sal', 'salmo', 'salmos'] },
  { name: 'Provérbios', chapters: 31, aliases: ['pv', 'pr', 'prov', 'proverbios'] },
  { name: 'Eclesiastes', chapters: 12, aliases: ['ec', 'ecl', 'eclesiastes'] },
  { name: 'Cânticos', chapters: 8, aliases: ['ct', 'cant', 'cantares', 'canticos'] },
  { name: 'Isaías', chapters: 66, aliases: ['is', 'isa', 'isaias'] },
  { name: 'Jeremias', chapters: 52, aliases: ['jr', 'jer', 'jeremias'] },
  { name: 'Lamentações', chapters: 5, aliases: ['lm', 'lam', 'lamentacoes'] },
  { name: 'Ezequiel', chapters: 48, aliases: ['ez', 'eze', 'ezequiel'] },
  { name: 'Daniel', chapters: 12, aliases: ['dn', 'dan', 'daniel'] },
  { name: 'Oséias', chapters: 14, aliases: ['os', 'ose', 'oseias'] },
  { name: 'Joel', chapters: 3, aliases: ['jl', 'joel'] },
  { name: 'Amós', chapters: 9, aliases: ['am', 'amos'] },
  { name: 'Obadias', chapters: 1, aliases: ['ob', 'obd', 'obadias'] },
  { name: 'Jonas', chapters: 4, aliases: ['jn', 'jon', 'jonas'] },
  { name: 'Miqueias', chapters: 7, aliases: ['mq', 'miq', 'miqueias'] },
  { name: 'Naum', chapters: 3, aliases: ['na', 'nau', 'naum'] },
  { name: 'Habacuque', chapters: 3, aliases: ['hc', 'hab', 'habacuque'] },
  { name: 'Sofonias', chapters: 3, aliases: ['sf', 'sof', 'sofonias'] },
  { name: 'Ageu', chapters: 2, aliases: ['ag', 'ageu'] },
  { name: 'Zacarias', chapters: 14, aliases: ['zc', 'zac', 'zacarias'] },
  { name: 'Malaquias', chapters: 4, aliases: ['ml', 'mal', 'malaquias'] },
  { name: 'Mateus', chapters: 28, aliases: ['mt', 'mat', 'mateus'] },
  { name: 'Marcos', chapters: 16, aliases: ['mc', 'mar', 'marcos'] },
  { name: 'Lucas', chapters: 24, aliases: ['lc', 'luc', 'lucas'] },
  { name: 'João', chapters: 21, aliases: ['jo', 'joao', 'joão'] },
  { name: 'Atos', chapters: 28, aliases: ['at', 'atos'] },
  { name: 'Romanos', chapters: 16, aliases: ['rm', 'rom', 'romanos'] },
  { name: '1 Coríntios', chapters: 16, aliases: ['1co', '1 co', '1cor', '1 corintios'] },
  { name: '2 Coríntios', chapters: 13, aliases: ['2co', '2 co', '2cor', '2 corintios'] },
  { name: 'Gálatas', chapters: 6, aliases: ['gl', 'gal', 'galatas'] },
  { name: 'Efésios', chapters: 6, aliases: ['ef', 'efe', 'efesios'] },
  { name: 'Filipenses', chapters: 4, aliases: ['fp', 'fil', 'filipenses'] },
  { name: 'Colossenses', chapters: 4, aliases: ['cl', 'col', 'colossenses'] },
  { name: '1 Tessalonicenses', chapters: 5, aliases: ['1ts', '1 ts', '1tess', '1 tessalonicenses'] },
  { name: '2 Tessalonicenses', chapters: 3, aliases: ['2ts', '2 ts', '2tess', '2 tessalonicenses'] },
  { name: '1 Timóteo', chapters: 6, aliases: ['1tm', '1 tm', '1tim', '1 timoteo'] },
  { name: '2 Timóteo', chapters: 4, aliases: ['2tm', '2 tm', '2tim', '2 timoteo'] },
  { name: 'Tito', chapters: 3, aliases: ['tt', 'tit', 'tito'] },
  { name: 'Filemom', chapters: 1, aliases: ['fm', 'flm', 'filemom'] },
  { name: 'Hebreus', chapters: 13, aliases: ['hb', 'heb', 'hebreus'] },
  { name: 'Tiago', chapters: 5, aliases: ['tg', 'tiag', 'tiago'] },
  { name: '1 Pedro', chapters: 5, aliases: ['1pe', '1 pe', '1ped', '1 pedro'] },
  { name: '2 Pedro', chapters: 3, aliases: ['2pe', '2 pe', '2ped', '2 pedro'] },
  { name: '1 João', chapters: 5, aliases: ['1jo', '1 jo', '1joao', '1 joão'] },
  { name: '2 João', chapters: 1, aliases: ['2jo', '2 jo', '2joao', '2 joão'] },
  { name: '3 João', chapters: 1, aliases: ['3jo', '3 jo', '3joao', '3 joão'] },
  { name: 'Judas', chapters: 1, aliases: ['jd', 'jud', 'judas'] },
  { name: 'Apocalipse', chapters: 22, aliases: ['ap', 'apo', 'apoc', 'apocalipse'] },
];

function normalizeText(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

interface ParsedPassageHit {
  book: string;
  chapter: number;
  verse?: number;
  label: string;
  subtitle: string;
}

function parsePassageReferences(rawQuery: string): ParsedPassageHit[] {
  const q = rawQuery.trim();
  if (!q) return [];

  const results: ParsedPassageHit[] = [];
  // Ex: "Sl 23", "João 3:16", "1 Co 13:4", "Romanos 8"
  const refRegex = /^([1-3]?\s*[a-zA-ZÀ-ÿ]+)\s*(\d+)?(?::(\d+))?$/;
  const match = q.match(refRegex);

  if (match) {
    const bookPartNorm = normalizeText(match[1]);
    const chapNum = match[2] ? parseInt(match[2], 10) : null;
    const verseNum = match[3] ? parseInt(match[3], 10) : undefined;

    for (const b of CANONICAL_BOOKS) {
      const bNorm = normalizeText(b.name);
      const isExactAlias = b.aliases.some((al) => normalizeText(al) === bookPartNorm);
      const isPrefixMatch =
        bookPartNorm.length >= 2 &&
        (bNorm.startsWith(bookPartNorm) ||
          b.aliases.some((al) => normalizeText(al).startsWith(bookPartNorm)));

      if (isExactAlias || isPrefixMatch) {
        // Evitar ambiguidade entre "Jo" (João) e "Jó" se digitou "jo 3:16"
        const targetChap = chapNum && chapNum >= 1 && chapNum <= b.chapters ? chapNum : 1;
        if (chapNum && chapNum > b.chapters) continue;

        const label = verseNum
          ? `${b.name} ${targetChap}:${verseNum}`
          : `${b.name} ${targetChap}`;

        results.push({
          book: b.name,
          chapter: targetChap,
          verse: verseNum,
          label,
          subtitle: verseNum
            ? `Ir diretamente para o versículo ${verseNum} de ${b.name} ${targetChap}`
            : `Abrir capítulo ${targetChap} de ${b.name} (${b.chapters} caps)`,
        });
      }
    }
  }

  return results.slice(0, 4);
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  selectedVersion,
  readerTheme = 'light',
  onNavigateToPassage,
  onSelectAtlasPoint,
  onSelectThematicStudy,
}) => {
  const [query, setQuery] = useState<string>('');
  const [catalogLocations, setCatalogLocations] = useState<ThematicAtlasPoint[]>([]);
  const [catalogThematic, setCatalogThematic] = useState<CatalogThematicItem[]>([]);
  const [verseResults, setVerseResults] = useState<VerseSearchResult[]>([]);
  const [isSearchingVerses, setIsSearchingVerses] = useState<boolean>(false);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const inputRef = useRef<HTMLInputElement | null>(null);

  const isDark = readerTheme === 'dark';
  const isSepia = readerTheme === 'sepia';

  // Carregar catálogo do Atlas e Jornadas & Temas uma vez ao abrir
  useEffect(() => {
    if (!isOpen) return;
    setTimeout(() => {
      inputRef.current?.focus();
    }, 30);

    if (catalogLocations.length === 0 && catalogThematic.length === 0) {
      fetch('/api/search/catalog')
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (data) {
            setCatalogLocations(data.locations || []);
            setCatalogThematic(data.thematicItems || []);
          }
        })
        .catch(() => {});
    }
  }, [isOpen]);

  // Busca debounced no texto bíblico via /api/bible/search
  useEffect(() => {
    const trimmed = query.trim();
    if (!isOpen || trimmed.length < 2) {
      setVerseResults([]);
      setIsSearchingVerses(false);
      return;
    }

    let cancelled = false;
    setIsSearchingVerses(true);

    const timer = setTimeout(() => {
      fetch(
        `/api/bible/search?q=${encodeURIComponent(trimmed)}&version=${encodeURIComponent(
          selectedVersion
        )}&limit=10`
      )
        .then((res) => (res.ok ? res.json() : []))
        .then((data: VerseSearchResult[]) => {
          if (!cancelled) {
            setVerseResults(Array.isArray(data) ? data : []);
          }
        })
        .catch(() => {
          if (!cancelled) setVerseResults([]);
        })
        .finally(() => {
          if (!cancelled) setIsSearchingVerses(false);
        });
    }, 220);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query, selectedVersion, isOpen]);

  // 1. Passagens Bíblicas
  const passageHits = useMemo(() => {
    if (!query.trim()) {
      return [
        {
          book: 'Salmos',
          chapter: 23,
          verse: 1,
          label: 'Salmos 23:1',
          subtitle: 'O Senhor é o meu pastor, nada me faltará',
        },
        {
          book: 'João',
          chapter: 3,
          verse: 16,
          label: 'João 3:16',
          subtitle: 'Porque Deus amou o mundo de tal maneira',
        },
        {
          book: 'Romanos',
          chapter: 8,
          verse: 28,
          label: 'Romanos 8:28',
          subtitle: 'Todas as coisas contribuem juntamente para o bem',
        },
      ];
    }
    return parsePassageReferences(query);
  }, [query]);

  // 2. Atlas Bíblico
  const atlasHits = useMemo(() => {
    const qNorm = normalizeText(query);
    if (!qNorm) {
      return catalogLocations.slice(0, 3);
    }
    return catalogLocations
      .filter(
        (loc) =>
          normalizeText(loc.name).includes(qNorm) ||
          (loc.ancient_name && normalizeText(loc.ancient_name).includes(qNorm)) ||
          normalizeText(loc.description || '').includes(qNorm)
      )
      .slice(0, 4);
  }, [query, catalogLocations]);

  // 3. Jornadas & Temas
  const thematicHits = useMemo(() => {
    const qNorm = normalizeText(query);
    if (!qNorm) {
      return catalogThematic.filter((item) => item.type === 'study').slice(0, 3);
    }
    return catalogThematic
      .filter(
        (item) =>
          normalizeText(item.title).includes(qNorm) ||
          normalizeText(item.subtitle || '').includes(qNorm) ||
          normalizeText(item.category || '').includes(qNorm)
      )
      .slice(0, 4);
  }, [query, catalogThematic]);

  // Lista plana unificada para navegação por teclado (Setas Cima/Baixo + Enter)
  const flatSelectableItems = useMemo(() => {
    const items: {
      id: string;
      action: () => void;
    }[] = [];

    passageHits.forEach((p, idx) => {
      items.push({
        id: `passage_${idx}`,
        action: () => {
          onNavigateToPassage(p.book, p.chapter, p.verse);
          onClose();
        },
      });
    });

    atlasHits.forEach((loc, idx) => {
      items.push({
        id: `atlas_${idx}`,
        action: () => {
          onSelectAtlasPoint(loc);
          onClose();
        },
      });
    });

    thematicHits.forEach((th, idx) => {
      items.push({
        id: `thematic_${idx}`,
        action: () => {
          onSelectThematicStudy(th.studyId, th.moduleOrder);
          onClose();
        },
      });
    });

    verseResults.forEach((v, idx) => {
      items.push({
        id: `verse_${idx}`,
        action: () => {
          onNavigateToPassage(v.book, v.chapter, v.verse);
          onClose();
        },
      });
    });

    return items;
  }, [passageHits, atlasHits, thematicHits, verseResults, onNavigateToPassage, onSelectAtlasPoint, onSelectThematicStudy, onClose]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  // Navegação via teclado (ArrowDown, ArrowUp, Enter, Escape)
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (flatSelectableItems.length === 0) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % flatSelectableItems.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => (prev - 1 + flatSelectableItems.length) % flatSelectableItems.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const selected = flatSelectableItems[activeIndex];
        if (selected) {
          selected.action();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, flatSelectableItems, activeIndex, onClose]);

  // Destaca o termo pesquisado dentro do texto do versículo
  const highlightSearchTerm = (text: string, term: string) => {
    const cleanTerm = term.trim();
    if (!cleanTerm || cleanTerm.length < 2) return text;

    const escaped = cleanTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(${escaped})`, 'gi');
    const parts = text.split(regex);

    return parts.map((part, i) =>
      regex.test(part) ? (
        <mark
          key={i}
          className={`px-1 rounded font-semibold ${
            isDark
              ? 'bg-amber-500/30 text-amber-200'
              : isSepia
              ? 'bg-amber-300/60 text-[#2C2013]'
              : 'bg-amber-200/80 text-slate-900'
          }`}
        >
          {part}
        </mark>
      ) : (
        <React.Fragment key={i}>{part}</React.Fragment>
      )
    );
  };

  if (!isOpen) return null;

  let runningIndex = -1;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-start justify-center pt-12 sm:pt-20 p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-150 font-sans"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-2xl rounded-3xl border shadow-2xl overflow-hidden flex flex-col max-h-[82vh] transition-colors duration-200 animate-in zoom-in-95 duration-150 ${
          isDark
            ? 'bg-slate-900 border-slate-700 text-slate-100'
            : isSepia
            ? 'bg-[#F6EFE2] border-[#D4C3A3] text-[#2C2013]'
            : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        {/* Barra de Pesquisa no Topo */}
        <div
          className={`px-5 py-4 border-b flex items-center gap-3 ${
            isDark
              ? 'border-slate-800 bg-slate-950/60'
              : isSepia
              ? 'border-[#DFD1B8] bg-[#EFE4CE]/70'
              : 'border-slate-200/80 bg-slate-50/70'
          }`}
        >
          <Search
            className={`w-5 h-5 shrink-0 ${
              isDark ? 'text-amber-400' : isSepia ? 'text-amber-800' : 'text-blue-600'
            }`}
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar passagem (ex: Sl 23, João 3:16), local no Atlas, estudo ou palavra-chave..."
            className="flex-1 bg-transparent text-sm sm:text-base font-medium focus:outline-none placeholder:opacity-50"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="p-1 rounded-lg opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
              title="Limpar busca"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className={`px-2 py-1 rounded-lg text-[10px] font-mono font-bold uppercase border cursor-pointer ${
              isDark
                ? 'bg-slate-800 border-slate-700 text-slate-300'
                : isSepia
                ? 'bg-[#E9DEC8] border-[#D4C3A3] text-[#4E3D28]'
                : 'bg-white border-slate-200 text-slate-500'
            }`}
          >
            ESC
          </button>
        </div>

        {/* Corpo de Resultados Agrupados por Seções */}
        <div className="p-4 sm:p-5 overflow-y-auto flex-1 space-y-5">
          {/* 1. 📖 PASSAGENS BÍBLICAS */}
          {passageHits.length > 0 && (
            <section>
              <div className="flex items-center gap-1.5 px-2 mb-2 text-[11px] font-bold uppercase tracking-wider opacity-65">
                <BookOpen className="w-3.5 h-3.5 text-blue-500" />
                <span>📖 Passagens Bíblicas</span>
              </div>
              <div className="space-y-1">
                {passageHits.map((hit, idx) => {
                  runningIndex += 1;
                  const itemIndex = runningIndex;
                  const isActive = activeIndex === itemIndex;
                  return (
                    <button
                      key={`passage_${idx}`}
                      type="button"
                      onMouseEnter={() => setActiveIndex(itemIndex)}
                      onClick={() => {
                        onNavigateToPassage(hit.book, hit.chapter, hit.verse);
                        onClose();
                      }}
                      className={`w-full text-left px-3.5 py-2.5 rounded-2xl flex items-center justify-between gap-3 transition-all cursor-pointer ${
                        isActive
                          ? isDark
                            ? 'bg-slate-800 text-amber-300 ring-1 ring-amber-400/30'
                            : isSepia
                            ? 'bg-[#E9DEC8] text-[#2C2013] ring-1 ring-amber-800/30'
                            : 'bg-blue-50 text-blue-950 ring-1 ring-blue-500/30'
                          : 'hover:bg-current/5'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="font-serif-bible font-bold text-sm sm:text-base">
                          {hit.label}
                        </div>
                        <div className="text-xs opacity-70 truncate">{hit.subtitle}</div>
                      </div>
                      <ArrowRight className="w-4 h-4 shrink-0 opacity-60" />
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* 2. 📍 ATLAS BÍBLICO */}
          {atlasHits.length > 0 && (
            <section>
              <div className="flex items-center gap-1.5 px-2 mb-2 text-[11px] font-bold uppercase tracking-wider opacity-65">
                <MapPin className="w-3.5 h-3.5 text-amber-500" />
                <span>📍 Atlas Bíblico</span>
              </div>
              <div className="space-y-1">
                {atlasHits.map((loc, idx) => {
                  runningIndex += 1;
                  const itemIndex = runningIndex;
                  const isActive = activeIndex === itemIndex;
                  return (
                    <button
                      key={`atlas_${loc.name}_${idx}`}
                      type="button"
                      onMouseEnter={() => setActiveIndex(itemIndex)}
                      onClick={() => {
                        onSelectAtlasPoint(loc);
                        onClose();
                      }}
                      className={`w-full text-left px-3.5 py-2.5 rounded-2xl flex items-center justify-between gap-3 transition-all cursor-pointer ${
                        isActive
                          ? isDark
                            ? 'bg-slate-800 text-amber-300 ring-1 ring-amber-400/30'
                            : isSepia
                            ? 'bg-[#E9DEC8] text-[#2C2013] ring-1 ring-amber-800/30'
                            : 'bg-amber-50/90 text-amber-950 ring-1 ring-amber-500/30'
                          : 'hover:bg-current/5'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm">📍 {loc.name}</span>
                          {loc.era && (
                            <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold bg-amber-500/15 text-amber-600">
                              {loc.era}
                            </span>
                          )}
                        </div>
                        <div className="text-xs opacity-70 truncate mt-0.5">
                          {loc.description}
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 shrink-0 opacity-60" />
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* 3. 🎓 JORNADAS & TEMAS */}
          {thematicHits.length > 0 && (
            <section>
              <div className="flex items-center gap-1.5 px-2 mb-2 text-[11px] font-bold uppercase tracking-wider opacity-65">
                <GraduationCap className="w-3.5 h-3.5 text-emerald-500" />
                <span>🎓 Jornadas & Temas</span>
              </div>
              <div className="space-y-1">
                {thematicHits.map((th, idx) => {
                  runningIndex += 1;
                  const itemIndex = runningIndex;
                  const isActive = activeIndex === itemIndex;
                  return (
                    <button
                      key={`thematic_${th.studyId}_${th.moduleOrder}_${idx}`}
                      type="button"
                      onMouseEnter={() => setActiveIndex(itemIndex)}
                      onClick={() => {
                        onSelectThematicStudy(th.studyId, th.moduleOrder);
                        onClose();
                      }}
                      className={`w-full text-left px-3.5 py-2.5 rounded-2xl flex items-center justify-between gap-3 transition-all cursor-pointer ${
                        isActive
                          ? isDark
                            ? 'bg-slate-800 text-amber-300 ring-1 ring-amber-400/30'
                            : isSepia
                            ? 'bg-[#E9DEC8] text-[#2C2013] ring-1 ring-amber-800/30'
                            : 'bg-emerald-50/90 text-emerald-950 ring-1 ring-emerald-500/30'
                          : 'hover:bg-current/5'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm truncate">{th.title}</span>
                          <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold bg-emerald-500/15 text-emerald-600 shrink-0">
                            {th.type === 'module' ? `Módulo ${th.moduleOrder}` : th.category}
                          </span>
                        </div>
                        <div className="text-xs opacity-70 truncate mt-0.5">
                          {th.subtitle}
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 shrink-0 opacity-60" />
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* 4. 🔍 TEXTO BÍBLICO */}
          {query.trim().length >= 2 && (
            <section>
              <div className="flex items-center justify-between px-2 mb-2">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider opacity-65">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                  <span>🔍 Texto Bíblico ({selectedVersion.toUpperCase()})</span>
                </div>
                {isSearchingVerses && (
                  <span className="text-[11px] opacity-60 animate-pulse">
                    Pesquisando versículos...
                  </span>
                )}
              </div>

              {!isSearchingVerses && verseResults.length === 0 ? (
                <div className="px-3.5 py-4 rounded-2xl border border-dashed border-current/15 text-xs opacity-65 text-center">
                  Nenhum versículo encontrado com o termo "{query.trim()}".
                </div>
              ) : (
                <div className="space-y-1.5">
                  {verseResults.map((v, idx) => {
                    runningIndex += 1;
                    const itemIndex = runningIndex;
                    const isActive = activeIndex === itemIndex;
                    return (
                      <button
                        key={`verse_${v.id}_${idx}`}
                        type="button"
                        onMouseEnter={() => setActiveIndex(itemIndex)}
                        onClick={() => {
                          onNavigateToPassage(v.book, v.chapter, v.verse);
                          onClose();
                        }}
                        className={`w-full text-left px-3.5 py-3 rounded-2xl flex items-start justify-between gap-3 transition-all cursor-pointer ${
                          isActive
                            ? isDark
                              ? 'bg-slate-800 text-slate-100 ring-1 ring-amber-400/30'
                              : isSepia
                              ? 'bg-[#E9DEC8] text-[#2C2013] ring-1 ring-amber-800/30'
                              : 'bg-blue-50/90 text-slate-900 ring-1 ring-blue-500/30'
                            : 'hover:bg-current/5'
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-serif-bible font-bold text-xs sm:text-sm text-blue-600 dark:text-amber-300">
                              {v.book} {v.chapter}:{v.verse}
                            </span>
                            <span className="text-[10px] font-bold uppercase opacity-50">
                              {v.version_id.toUpperCase()}
                            </span>
                          </div>
                          <p className="font-serif-bible text-xs sm:text-sm leading-relaxed line-clamp-2">
                            "{highlightSearchTerm(v.text, query)}"
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 shrink-0 mt-1 opacity-60" />
                      </button>
                    );
                  })}
                </div>
              )}
            </section>
          )}
        </div>

        {/* Rodapé de Dicas de Atalho */}
        <div
          className={`px-5 py-3 border-t text-[11px] flex flex-wrap items-center justify-between gap-2 opacity-75 ${
            isDark
              ? 'border-slate-800 bg-slate-950/60'
              : isSepia
              ? 'border-[#DFD1B8] bg-[#EFE4CE]/70'
              : 'border-slate-200/80 bg-slate-50/80'
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded border border-current/20 font-mono text-[10px]">
                ↑↓
              </kbd>
              <span>Navegar</span>
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded border border-current/20 font-mono text-[10px] inline-flex items-center">
                <CornerDownLeft className="w-2.5 h-2.5 mr-0.5" /> Enter
              </kbd>
              <span>Abrir</span>
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded border border-current/20 font-mono text-[10px]">
                Esc
              </kbd>
              <span>Fechar</span>
            </span>
          </div>
          <span className="font-medium">Hagah Busca Global • Ctrl+K / ⌘K</span>
        </div>
      </div>
    </div>
  );
};

