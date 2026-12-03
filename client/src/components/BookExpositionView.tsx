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
  X,
  Sun,
  Moon,
  BookMarked,
} from 'lucide-react';
import type { BookExpositionSection } from '../types';
import type { ReaderTheme } from '../BibleReader';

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
  readerTheme?: ReaderTheme;
  onChangeReaderTheme?: (theme: ReaderTheme) => void;
}

export const BookExpositionView: React.FC<BookExpositionViewProps> = ({
  initialBook = 'Gênesis',
  initialChapter = 1,
  onNavigateToReader,
  readerTheme = 'light',
  onChangeReaderTheme,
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

  // Tema local sincronizado com o readerTheme global
  const [localTheme, setLocalTheme] = useState<ReaderTheme>(readerTheme);
  useEffect(() => {
    setLocalTheme(readerTheme);
  }, [readerTheme]);

  const handleSetTheme = (nextTheme: ReaderTheme) => {
    setLocalTheme(nextTheme);
    try {
      localStorage.setItem('hagah_reader_theme', nextTheme);
    } catch {}
    if (onChangeReaderTheme) {
      onChangeReaderTheme(nextTheme);
    }
  };

  const isDark = localTheme === 'dark';
  const isSepia = localTheme === 'sepia';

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

  // Renderização inline limpa: ***negrito+itálico***, **negrito**, *itálico*, `termo original`
  const renderInlineMarkdown = (text: string, keyPrefix: string): React.ReactNode[] => {
    const tokenRegex = /(\*\*\*[^*\n]+?\*\*\*|\*\*[^*\n]+?\*\*|\*[^*\n]+?\*|`[^`\n]+?`)/g;
    const nodes: React.ReactNode[] = [];
    let lastIdx = 0;
    let m: RegExpExecArray | null;

    while ((m = tokenRegex.exec(text)) !== null) {
      if (m.index > lastIdx) {
        nodes.push(text.slice(lastIdx, m.index));
      }
      const raw = m[0];
      if (raw.startsWith('***') && raw.endsWith('***')) {
        nodes.push(
          <strong key={`${keyPrefix}-bi-${m.index}`} className="font-bold italic">
            {raw.slice(3, -3)}
          </strong>
        );
      } else if (raw.startsWith('**') && raw.endsWith('**')) {
        nodes.push(
          <strong key={`${keyPrefix}-b-${m.index}`} className="font-bold">
            {raw.slice(2, -2)}
          </strong>
        );
      } else if (raw.startsWith('*') && raw.endsWith('*')) {
        nodes.push(
          <em key={`${keyPrefix}-i-${m.index}`} className="italic">
            {raw.slice(1, -1)}
          </em>
        );
      } else if (raw.startsWith('`') && raw.endsWith('`')) {
        nodes.push(
          <span
            key={`${keyPrefix}-c-${m.index}`}
            className={`px-1.5 py-0.5 rounded-md font-serif-bible font-semibold text-[0.95em] ${
              isDark
                ? 'bg-amber-500/15 text-amber-200 border border-amber-400/25'
                : isSepia
                ? 'bg-[#E9DEC8] text-[#5C4118] border border-[#D4C3A3]'
                : 'bg-amber-50 text-amber-900 border border-amber-200/80'
            }`}
          >
            {raw.slice(1, -1)}
          </span>
        );
      }
      lastIdx = tokenRegex.lastIndex;
    }

    if (lastIdx < text.length) {
      nodes.push(text.slice(lastIdx));
    }
    return nodes;
  };

  // Helper para dividir linha de tabela Markdown `| a | b |`
  const parseTableRow = (line: string): string[] => {
    const trimmed = line.trim().replace(/^\|/, '').replace(/\|$/, '');
    return trimmed.split('|').map((cell) => cell.trim());
  };

  const isTableSeparatorLine = (line: string): boolean => {
    const trimmed = line.trim();
    if (!trimmed.includes('|')) return false;
    const cells = parseTableRow(trimmed);
    return cells.length > 0 && cells.every((c) => /^:?-{2,}:?$/.test(c));
  };

  // Renderizador completo de Markdown (Tabelas responsivas, Blocos de Citação, ## 1..8, ###, Listas, Referências correlatas)
  const renderRichExposition = (rawContent: string, secId: number) => {
    const lines = rawContent.replace(/\r\n/g, '\n').split('\n');
    const elements: React.ReactNode[] = [];

    const isSpecialStart = (idx: number): boolean => {
      const t = lines[idx]?.trim() ?? '';
      if (!t) return true;
      if (/^#{1,3}\s+/.test(t)) return true;
      if (/^---+$/.test(t)) return true;
      if (t.startsWith('>')) return true;
      if (/^[-•*]\s+/.test(t)) return true;
      if (/^\d+\.\s+/.test(t)) return true;
      if (
        t.includes('|') &&
        idx + 1 < lines.length &&
        isTableSeparatorLine(lines[idx + 1])
      ) {
        return true;
      }
      return false;
    };

    let i = 0;
    while (i < lines.length) {
      const trimmed = lines[i].trim();

      if (!trimmed) {
        i++;
        continue;
      }

      // Linha divisória horizontal ---
      if (/^---+$/.test(trimmed)) {
        elements.push(
          <hr
            key={`hr-${secId}-${i}`}
            className={`my-4 border-t ${
              isDark
                ? 'border-slate-800'
                : isSepia
                ? 'border-[#DFD1B8]'
                : 'border-slate-200/80'
            }`}
          />
        );
        i++;
        continue;
      }

      // Tabela Markdown (`| col | col |` seguida de `| --- | --- |`)
      if (
        trimmed.includes('|') &&
        i + 1 < lines.length &&
        isTableSeparatorLine(lines[i + 1])
      ) {
        const startIdx = i;
        const headers = parseTableRow(trimmed);
        i += 2; // pula header e separador
        const rows: string[][] = [];
        while (i < lines.length && lines[i].trim().includes('|') && lines[i].trim() !== '') {
          rows.push(parseTableRow(lines[i]));
          i++;
        }

        elements.push(
          <div
            key={`tbl-${secId}-${startIdx}`}
            className={`my-5 w-full overflow-x-auto rounded-2xl border shadow-2xs ${
              isDark
                ? 'border-slate-700/90 bg-slate-950/60'
                : isSepia
                ? 'border-[#D4C3A3] bg-[#FAF5EB]'
                : 'border-amber-200/80 bg-white'
            }`}
          >
            <table className="w-full min-w-[460px] text-left border-collapse text-sm sm:text-[15px]">
              <thead>
                <tr
                  className={
                    isDark
                      ? 'bg-slate-800/90 text-amber-300 border-b border-slate-700'
                      : isSepia
                      ? 'bg-[#EFE4CE] text-[#3B2E1E] border-b border-[#D4C3A3]'
                      : 'bg-amber-50/90 text-amber-950 border-b border-amber-200/90'
                  }
                >
                  {headers.map((h, hIdx) => (
                    <th
                      key={`th-${startIdx}-${hIdx}`}
                      className="px-4 py-3 font-sans font-bold text-xs uppercase tracking-wider whitespace-nowrap"
                    >
                      {renderInlineMarkdown(h, `th-${secId}-${startIdx}-${hIdx}`)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody
                className={
                  isDark
                    ? 'divide-y divide-slate-800/80'
                    : isSepia
                    ? 'divide-y divide-[#E5D7BE]'
                    : 'divide-y divide-slate-100'
                }
              >
                {rows.map((row, rIdx) => (
                  <tr
                    key={`tr-${startIdx}-${rIdx}`}
                    className={
                      rIdx % 2 === 1
                        ? isDark
                          ? 'bg-slate-900/50'
                          : isSepia
                          ? 'bg-[#F3E9D8]/50'
                          : 'bg-slate-50/50'
                        : ''
                    }
                  >
                    {row.map((cell, cIdx) => (
                      <td
                        key={`td-${startIdx}-${rIdx}-${cIdx}`}
                        className="px-4 py-3 align-top leading-relaxed"
                      >
                        {renderInlineMarkdown(
                          cell,
                          `td-${secId}-${startIdx}-${rIdx}-${cIdx}`
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
        continue;
      }

      // Subtítulo ###
      if (/^###\s+/.test(trimmed)) {
        const headingText = trimmed.replace(/^###\s+/, '').trim();
        elements.push(
          <h4
            key={`h3-${secId}-${i}`}
            className={`font-sans text-base font-semibold tracking-tight pt-4 pb-1 ${
              isDark
                ? 'text-amber-200'
                : isSepia
                ? 'text-[#5C4118]'
                : 'text-amber-900'
            }`}
          >
            {renderInlineMarkdown(headingText, `h3-${secId}-${i}`)}
          </h4>
        );
        i++;
        continue;
      }

      // Título principal de seção ## (ex.: ## 1. Contexto histórico e literário)
      if (/^#{1,2}\s+/.test(trimmed)) {
        const headingText = trimmed.replace(/^#{1,2}\s+/, '').trim();
        const numMatch = headingText.match(/^(\d+)\.\s+(.*)$/);
        elements.push(
          <h3
            key={`h2-${secId}-${i}`}
            className={`font-serif-bible text-lg sm:text-xl font-bold pt-6 pb-2 border-b flex items-center gap-2.5 ${
              isDark
                ? 'text-amber-300 border-slate-800'
                : isSepia
                ? 'text-[#2C2013] border-[#DFD1B8]'
                : 'text-slate-900 border-amber-200/80'
            }`}
          >
            {numMatch ? (
              <>
                <span
                  className={`w-6 h-6 rounded-lg text-xs font-sans font-bold flex items-center justify-center shrink-0 ${
                    isDark
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-400/30'
                      : isSepia
                      ? 'bg-[#E5D7BE] text-[#3B2E1E]'
                      : 'bg-amber-100 text-amber-900'
                  }`}
                >
                  {numMatch[1]}
                </span>
                <span>{renderInlineMarkdown(numMatch[2], `h2-${secId}-${i}`)}</span>
              </>
            ) : (
              <span>{renderInlineMarkdown(headingText, `h2-${secId}-${i}`)}</span>
            )}
          </h3>
        );
        i++;
        continue;
      }

      // Bloco de citação >
      if (trimmed.startsWith('>')) {
        const startIdx = i;
        const quoteLines: string[] = [];
        while (i < lines.length && lines[i].trim().startsWith('>')) {
          quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
          i++;
        }
        elements.push(
          <blockquote
            key={`bq-${secId}-${startIdx}`}
            className={`my-3 border-l-4 pl-4 pr-4 py-3 rounded-r-2xl font-serif-bible text-base sm:text-[17px] italic leading-relaxed space-y-1.5 ${
              isDark
                ? 'border-amber-400 bg-amber-950/20 text-amber-50'
                : isSepia
                ? 'border-[#8B6528] bg-[#EFE4CE]/70 text-[#2C2013]'
                : 'border-amber-500 bg-amber-50/70 text-slate-800'
            }`}
          >
            {quoteLines.map((ql, qIdx) => (
              <p key={`ql-${startIdx}-${qIdx}`}>
                {renderInlineMarkdown(ql, `bq-${secId}-${startIdx}-${qIdx}`)}
              </p>
            ))}
          </blockquote>
        );
        continue;
      }

      // Lista com marcadores (- , • , * )
      if (/^[-•*]\s+/.test(trimmed)) {
        const startIdx = i;
        const items: string[] = [];
        while (i < lines.length && /^[-•*]\s+/.test(lines[i].trim())) {
          items.push(lines[i].trim().replace(/^[-•*]\s+/, ''));
          i++;
        }
        elements.push(
          <ul key={`ul-${secId}-${startIdx}`} className="space-y-2 pl-1 pt-1">
            {items.map((itemText, lIdx) => (
              <li
                key={`li-${startIdx}-${lIdx}`}
                className="flex items-start gap-2.5 text-base leading-relaxed"
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full mt-2.5 shrink-0 ${
                    isDark
                      ? 'bg-amber-400'
                      : isSepia
                      ? 'bg-[#8B6528]'
                      : 'bg-amber-600'
                  }`}
                />
                <span className="flex-1">
                  {renderInlineMarkdown(itemText, `li-${secId}-${startIdx}-${lIdx}`)}
                </span>
              </li>
            ))}
          </ul>
        );
        continue;
      }

      // Lista numerada (1. , 2. , ...)
      if (/^\d+\.\s+/.test(trimmed)) {
        const startIdx = i;
        const items: Array<{ num: string; text: string }> = [];
        while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
          const m = lines[i].trim().match(/^(\d+)\.\s+(.*)$/);
          items.push({
            num: m ? m[1] : String(items.length + 1),
            text: m ? m[2] : lines[i].trim(),
          });
          i++;
        }
        elements.push(
          <ol key={`ol-${secId}-${startIdx}`} className="space-y-2.5 pl-1 pt-1">
            {items.map((item, lIdx) => (
              <li
                key={`oli-${startIdx}-${lIdx}`}
                className="flex items-start gap-3 text-base leading-relaxed"
              >
                <span
                  className={`w-5 h-5 rounded-md text-[11px] font-sans font-bold flex items-center justify-center mt-1 shrink-0 ${
                    isDark
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-400/30'
                      : isSepia
                      ? 'bg-[#E5D7BE] text-[#2C2013]'
                      : 'bg-amber-100 text-amber-900'
                  }`}
                >
                  {item.num}
                </span>
                <span className="flex-1">
                  {renderInlineMarkdown(item.text, `oli-${secId}-${startIdx}-${lIdx}`)}
                </span>
              </li>
            ))}
          </ol>
        );
        continue;
      }

      // Parágrafo normal (com destaque sutil se for "Referências correlatas:")
      const startIdx = i;
      const paraLines: string[] = [];
      while (i < lines.length && !isSpecialStart(i)) {
        paraLines.push(lines[i].trim());
        i++;
      }
      const paraText = paraLines.join(' ');
      if (paraText) {
        const isCorrelatedRefs = /^\*\*Referências correlatas:?\*\*/i.test(paraText) ||
          /^Referências correlatas:/i.test(paraText);
        if (isCorrelatedRefs) {
          elements.push(
            <div
              key={`ref-${secId}-${startIdx}`}
              className={`my-2 px-4 py-2.5 rounded-xl border text-xs sm:text-sm leading-relaxed ${
                isDark
                  ? 'bg-slate-900/90 border-slate-800 text-amber-200/90'
                  : isSepia
                  ? 'bg-[#EFE4CE]/60 border-[#D4C3A3] text-[#4A3619]'
                  : 'bg-amber-50/60 border-amber-200/70 text-amber-950'
              }`}
            >
              {renderInlineMarkdown(paraText, `ref-${secId}-${startIdx}`)}
            </div>
          );
        } else {
          elements.push(
            <p
              key={`p-${secId}-${startIdx}`}
              className="text-base sm:text-[17px] leading-relaxed text-pretty"
            >
              {renderInlineMarkdown(paraText, `p-${secId}-${startIdx}`)}
            </p>
          );
        }
      }
    }

    return elements;
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-300 pb-16">
      {/* 1. Header do Livro & Navegação por Capítulos */}
      <div
        className={`rounded-3xl border shadow-xs p-6 sm:p-8 space-y-6 transition-colors duration-300 ${
          isDark
            ? 'bg-slate-900 border-slate-800 text-slate-100'
            : isSepia
            ? 'bg-[#F6EFE2] border-[#DFD1B8] text-[#2C2013]'
            : 'bg-white border-slate-200/90 text-slate-900'
        }`}
      >
        {/* Linha 1: Badge, Seletor de Tema e Botão "Abrir no Leitor Geral" */}
        <div
          className={`flex flex-wrap items-center justify-between gap-3 pb-3 border-b ${
            isDark
              ? 'border-slate-800'
              : isSepia
              ? 'border-[#DFD1B8]'
              : 'border-slate-100'
          }`}
        >
          <div
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-semibold uppercase tracking-wider shrink-0 ${
              isDark
                ? 'bg-amber-500/15 text-amber-300 border-amber-400/30'
                : isSepia
                ? 'bg-[#E9DEC8] text-[#6E4F1D] border-[#C8B594]'
                : 'bg-amber-50 text-amber-900 border-amber-200/80'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Exposição Bíblica & Significado</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Seletor de Tema Claro / Sépia / Escuro */}
            <div
              className={`inline-flex items-center p-1 rounded-xl border text-xs font-semibold ${
                isDark
                  ? 'bg-slate-950 border-slate-800'
                  : isSepia
                  ? 'bg-[#EFE4CE] border-[#D4C3A3]'
                  : 'bg-slate-100 border-slate-200'
              }`}
              title="Tema visual da exposição"
            >
              <button
                type="button"
                onClick={() => handleSetTheme('light')}
                className={`px-2 py-1 rounded-lg flex items-center gap-1 transition-all cursor-pointer ${
                  localTheme === 'light'
                    ? 'bg-white text-slate-900 shadow-2xs font-bold'
                    : 'opacity-70 hover:opacity-100'
                }`}
              >
                <Sun className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Claro</span>
              </button>
              <button
                type="button"
                onClick={() => handleSetTheme('sepia')}
                className={`px-2 py-1 rounded-lg flex items-center gap-1 transition-all cursor-pointer ${
                  localTheme === 'sepia'
                    ? 'bg-[#FAF5EB] text-[#2C2013] shadow-2xs font-bold'
                    : 'opacity-70 hover:opacity-100'
                }`}
              >
                <BookMarked className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Sépia</span>
              </button>
              <button
                type="button"
                onClick={() => handleSetTheme('dark')}
                className={`px-2 py-1 rounded-lg flex items-center gap-1 transition-all cursor-pointer ${
                  localTheme === 'dark'
                    ? 'bg-slate-800 text-amber-300 shadow-2xs font-bold'
                    : 'opacity-70 hover:opacity-100'
                }`}
              >
                <Moon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Escuro</span>
              </button>
            </div>

            {onNavigateToReader && (
              <button
                onClick={() => onNavigateToReader(selectedBook, selectedChapter)}
                className={`inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer group shadow-2xs shrink-0 whitespace-nowrap ${
                  isDark
                    ? 'bg-slate-800 hover:bg-amber-600 text-slate-200 hover:text-white'
                    : isSepia
                    ? 'bg-[#E9DEC8] hover:bg-[#8B6528] text-[#2C2013] hover:text-white'
                    : 'bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-700'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>Abrir no Leitor</span>
                <ArrowRight className="w-3.5 h-3.5 opacity-70 group-hover:opacity-100 transition-opacity" />
              </button>
            )}
          </div>
        </div>

        {/* Linha 2: Seletor Canônico por Testamentos com Grade Flexível Fluida */}
        <div className="space-y-3 pt-1">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTestament('OT')}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                activeTestament === 'OT'
                  ? isDark
                    ? 'bg-amber-600 text-white border-amber-500 shadow-xs'
                    : 'bg-slate-900 text-white border-slate-900 shadow-xs'
                  : isDark
                  ? 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
                  : isSepia
                  ? 'bg-[#EFE4CE] hover:bg-[#E5D7BE] text-[#3B2E1E] border-[#D4C3A3]'
                  : 'bg-slate-100 hover:bg-slate-200/80 text-slate-600 border-slate-200/70'
              }`}
            >
              <span>Antigo Testamento</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-black/15">
                {availableBooks.filter((b) => isOldTestament(b)).length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTestament('NT')}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                activeTestament === 'NT'
                  ? isDark
                    ? 'bg-amber-600 text-white border-amber-500 shadow-xs'
                    : 'bg-slate-900 text-white border-slate-900 shadow-xs'
                  : isDark
                  ? 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
                  : isSepia
                  ? 'bg-[#EFE4CE] hover:bg-[#E5D7BE] text-[#3B2E1E] border-[#D4C3A3]'
                  : 'bg-slate-100 hover:bg-slate-200/80 text-slate-600 border-slate-200/70'
              }`}
            >
              <span>Novo Testamento</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-black/15">
                {availableBooks.filter((b) => isNewTestament(b)).length}
              </span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 py-1 w-full">
            {availableBooks
              .filter((b) => (activeTestament === 'OT' ? isOldTestament(b) : isNewTestament(b)))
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
                        ? 'bg-amber-600 text-white font-semibold border-amber-600 shadow-xs ring-2 ring-amber-500/20'
                        : isDark
                        ? 'bg-slate-800/80 hover:bg-slate-700 text-slate-200 border-slate-700'
                        : isSepia
                        ? 'bg-[#FAF5EB] hover:bg-[#EFE4CE] text-[#3B2E1E] border-[#D4C3A3]'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200/70 hover:border-slate-300'
                    }`}
                  >
                    {b}
                  </button>
                );
              })}

            {availableBooks.filter((b) =>
              activeTestament === 'OT' ? isOldTestament(b) : isNewTestament(b)
            ).length === 0 && (
              <div className="text-xs opacity-60 italic py-2">
                Nenhum livro deste testamento com estudos cadastrados no momento.
              </div>
            )}
          </div>
        </div>

        {/* Linha 3: Título do Livro, Dropdown de Capítulos e Frase Descritiva */}
        <div className="space-y-1">
          <div className="flex items-center flex-wrap gap-3">
            <h1 className="font-serif-bible text-2xl sm:text-3xl font-bold tracking-tight">
              {selectedBook} {selectedChapter}
            </h1>

            <div className="relative">
              <button
                type="button"
                onClick={() => setIsChapterModalOpen(!isChapterModalOpen)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer shadow-2xs group ${
                  isDark
                    ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
                    : isSepia
                    ? 'bg-[#EFE4CE] hover:bg-[#E5D7BE] text-[#2C2013] border-[#C8B594]'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 border-slate-200/80'
                }`}
                title="Abrir grade de capítulos"
              >
                <Layers className="w-3.5 h-3.5 text-amber-600 group-hover:scale-110 transition-transform" />
                <span>Capítulo {selectedChapter}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 opacity-60 transition-transform duration-200 ${
                    isChapterModalOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isChapterModalOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40 bg-slate-900/20 backdrop-blur-2xs sm:hidden"
                    onClick={() => setIsChapterModalOpen(false)}
                  />
                  <div
                    className={`fixed sm:absolute left-4 right-4 sm:left-0 sm:right-auto top-28 sm:top-full mt-2 sm:w-[380px] md:w-[460px] rounded-2xl border shadow-2xl p-4 sm:p-5 z-50 animate-in fade-in zoom-in-95 duration-150 ${
                      isDark
                        ? 'bg-slate-900 border-slate-700 text-slate-100'
                        : isSepia
                        ? 'bg-[#F6EFE2] border-[#C8B594] text-[#2C2013]'
                        : 'bg-white border-slate-200 text-slate-900'
                    }`}
                  >
                    <div
                      className={`flex items-center justify-between pb-3 border-b mb-3 ${
                        isDark
                          ? 'border-slate-800'
                          : isSepia
                          ? 'border-[#DFD1B8]'
                          : 'border-slate-100'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Layers className="w-4 h-4 text-amber-600" />
                        <span className="text-xs font-bold uppercase tracking-wider">
                          Selecionar Capítulo ({availableChapters.length})
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setIsChapterModalOpen(false)}
                        className="p-1 rounded-lg opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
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
                                ? 'bg-amber-600 text-white shadow-md ring-2 ring-amber-500/40 scale-105'
                                : isDark
                                ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                                : isSepia
                                ? 'bg-[#FAF5EB] hover:bg-[#EFE4CE] text-[#2C2013] border border-[#D4C3A3]'
                                : 'bg-slate-50 hover:bg-amber-50 text-slate-700 hover:text-amber-800 border border-slate-200/60'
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

          <p className="opacity-70 text-xs sm:text-sm">
            Comentário exegético, teológico, cristológico e homilético dividido por blocos de sentido.
          </p>
        </div>

        {/* Trilho Rápido Horizontal Otimizado */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider opacity-60 block">
              Trilho Rápido de Capítulos
            </span>
            <span className="text-[10px] font-medium opacity-60">
              {availableChapters.length} capítulos
            </span>
          </div>

          <div className="relative flex items-center gap-1 group/rail">
            <button
              type="button"
              onClick={() => scrollRail('left')}
              aria-label="Rolar capítulos para a esquerda"
              className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 shadow-xs transition-all cursor-pointer ${
                isDark
                  ? 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-200'
                  : isSepia
                  ? 'bg-[#FAF5EB] hover:bg-[#EFE4CE] border-[#C8B594] text-[#2C2013]'
                  : 'bg-white hover:bg-slate-100 border-slate-200/90 text-slate-600 hover:text-slate-900'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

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
                        ? 'bg-amber-600 text-white shadow-sm ring-2 ring-amber-500/30 scale-105'
                        : isDark
                        ? 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                        : isSepia
                        ? 'bg-[#EFE4CE] hover:bg-[#E5D7BE] text-[#3B2E1E]'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {ch}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => scrollRail('right')}
              aria-label="Rolar capítulos para a direita"
              className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 shadow-xs transition-all cursor-pointer ${
                isDark
                  ? 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-200'
                  : isSepia
                  ? 'bg-[#FAF5EB] hover:bg-[#EFE4CE] border-[#C8B594] text-[#2C2013]'
                  : 'bg-white hover:bg-slate-100 border-slate-200/90 text-slate-600 hover:text-slate-900'
              }`}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 2. Corpo Principal: Fluxo Linear Corrido de Seções */}
      {isLoading ? (
        <div className="p-12 text-center opacity-60 text-sm space-y-3">
          <div className="w-8 h-8 border-2 border-amber-600 border-t-transparent rounded-full animate-spin mx-auto" />
          <p>
            Carregando seções expositivas de {selectedBook} {selectedChapter}...
          </p>
        </div>
      ) : sections.length === 0 ? (
        <div
          className={`rounded-3xl border p-12 text-center space-y-2 ${
            isDark
              ? 'bg-slate-900 border-slate-800 text-slate-300'
              : isSepia
              ? 'bg-[#F6EFE2] border-[#DFD1B8] text-[#2C2013]'
              : 'bg-white border-slate-200 text-slate-500'
          }`}
        >
          <BookOpen className="w-10 h-10 mx-auto opacity-30" />
          <p className="font-serif-bible text-lg font-bold">
            Nenhuma seção expositiva encontrada
          </p>
          <p className="text-xs opacity-65">
            Ainda não há conteúdo cadastrado para {selectedBook} {selectedChapter}.
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          {sections.map((sec) => (
            <article
              key={sec.id}
              className={`rounded-3xl border shadow-sm p-6 sm:p-9 space-y-6 transition-colors duration-300 ${
                isDark
                  ? 'bg-[#0F172A] border-slate-800 text-slate-100'
                  : isSepia
                  ? 'bg-[#F6EFE2] border-[#DFD1B8] text-[#2C2013]'
                  : 'bg-white border-slate-200/90 text-slate-900'
              }`}
            >
              {/* Header da Seção */}
              <div
                className={`flex items-start justify-between gap-4 border-b pb-4 ${
                  isDark
                    ? 'border-slate-800'
                    : isSepia
                    ? 'border-[#DFD1B8]'
                    : 'border-slate-100'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-amber-600 text-white font-bold text-xs flex items-center justify-center shadow-xs">
                      {sec.section_order}
                    </span>
                    <span
                      className={`text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md border font-mono ${
                        isDark
                          ? 'text-amber-300 bg-amber-500/15 border-amber-400/30'
                          : isSepia
                          ? 'text-[#6E4F1D] bg-[#EFE4CE] border-[#C8B594]'
                          : 'text-amber-900 bg-amber-50 border-amber-200/80'
                      }`}
                    >
                      vv. {sec.verse_range}
                    </span>
                  </div>
                  <h2 className="font-serif-bible text-2xl sm:text-3xl font-bold leading-tight pt-1">
                    {sec.section_title}
                  </h2>
                </div>

                {/* Ações Rápidas (Copiar/Compartilhar) */}
                <button
                  onClick={() => handleCopySection(sec)}
                  className={`p-2 rounded-xl border border-transparent transition-all cursor-pointer shrink-0 ${
                    isDark
                      ? 'text-slate-400 hover:text-amber-300 hover:bg-slate-800'
                      : isSepia
                      ? 'text-[#6E583D] hover:text-[#2C2013] hover:bg-[#EFE4CE]'
                      : 'text-slate-400 hover:text-amber-700 hover:bg-amber-50 hover:border-amber-200'
                  }`}
                  title="Copiar texto e exposição desta seção"
                >
                  {copiedSectionId === sec.id ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Share2 className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Bloco do Texto Bíblico Base */}
              {sec.biblical_text && (
                <div
                  className={`p-5 sm:p-6 rounded-2xl border-l-4 border space-y-1.5 shadow-2xs ${
                    isDark
                      ? 'bg-amber-950/20 border-l-amber-400 border-amber-500/30 text-amber-50'
                      : isSepia
                      ? 'bg-[#FAF5EB] border-l-[#8B6528] border-[#D4C3A3] text-[#2C2013]'
                      : 'bg-amber-50/55 border-l-amber-500 border-amber-200/70 text-slate-900'
                  }`}
                >
                  <span
                    className={`text-[10px] font-bold uppercase tracking-widest block ${
                      isDark
                        ? 'text-amber-300'
                        : isSepia
                        ? 'text-[#7A561E]'
                        : 'text-amber-800/90'
                    }`}
                  >
                    Texto Sagrado ({selectedBook} {selectedChapter}:{sec.verse_range})
                  </span>
                  <blockquote className="font-serif-bible text-base sm:text-lg leading-relaxed italic">
                    "{sec.biblical_text}"
                  </blockquote>
                </div>
              )}

              {/* Exposição Bíblica & Significado (Suporte Completo a Markdown Rico + Compatibilidade com Texto Simples) */}
              <div className="space-y-4">
                <span
                  className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${
                    isDark
                      ? 'text-amber-300/90'
                      : isSepia
                      ? 'text-[#7A561E]'
                      : 'text-slate-500'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5 text-amber-600" />
                  <span>Exposição Bíblica & Significado</span>
                </span>
                <div
                  className={`space-y-3 font-serif-bible ${
                    isDark
                      ? 'text-slate-200'
                      : isSepia
                      ? 'text-[#2C2013]'
                      : 'text-slate-800'
                  }`}
                >
                  {renderRichExposition(sec.exposition, sec.id)}
                </div>
              </div>

              {/* Card de Aplicação Prática para a Vida */}
              {sec.life_application && (
                <div
                  className={`p-5 sm:p-6 rounded-2xl border space-y-2 shadow-2xs ${
                    isDark
                      ? 'bg-emerald-950/25 border-emerald-800/60 text-emerald-100'
                      : isSepia
                      ? 'bg-[#EBF2E6] border-[#B7CFA8] text-[#1F3318]'
                      : 'bg-gradient-to-br from-emerald-50/80 to-teal-50/50 border-emerald-200/80 text-emerald-950'
                  }`}
                >
                  <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span className="text-xs font-bold uppercase tracking-wider">
                      Aplicação Prática para a Sua Vida
                    </span>
                  </div>
                  <p className="text-sm sm:text-base font-medium leading-relaxed">
                    {renderInlineMarkdown(sec.life_application, `app-${sec.id}`)}
                  </p>
                </div>
              )}
            </article>
          ))}
        </div>
      )}

      {/* 3. Rodapé de Navegação Natural entre Capítulos */}
      <div
        className={`rounded-3xl border p-4 sm:p-6 shadow-xs flex items-center justify-between gap-4 transition-colors duration-300 ${
          isDark
            ? 'bg-slate-900 border-slate-800 text-slate-100'
            : isSepia
            ? 'bg-[#F6EFE2] border-[#DFD1B8] text-[#2C2013]'
            : 'bg-white border-slate-200/90 text-slate-900'
        }`}
      >
        <button
          onClick={handlePrev}
          disabled={!hasPrev}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            hasPrev
              ? isDark
                ? 'bg-slate-800 hover:bg-amber-600 text-slate-200 hover:text-white'
                : isSepia
                ? 'bg-[#EFE4CE] hover:bg-[#8B6528] text-[#2C2013] hover:text-white'
                : 'bg-slate-100 hover:bg-amber-600 hover:text-white text-slate-700 shadow-2xs'
              : 'opacity-40 cursor-not-allowed'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Capítulo Anterior</span>
        </button>

        <span className="text-xs font-semibold opacity-60 hidden sm:inline">
          {selectedBook} • Capítulo {selectedChapter} de {availableChapters.length}
        </span>

        <button
          onClick={handleNext}
          disabled={!hasNext}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            hasNext
              ? isDark
                ? 'bg-slate-800 hover:bg-amber-600 text-slate-200 hover:text-white'
                : isSepia
                ? 'bg-[#EFE4CE] hover:bg-[#8B6528] text-[#2C2013] hover:text-white'
                : 'bg-slate-100 hover:bg-amber-600 hover:text-white text-slate-700 shadow-2xs'
              : 'opacity-40 cursor-not-allowed'
          }`}
        >
          <span>Próximo Capítulo</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
