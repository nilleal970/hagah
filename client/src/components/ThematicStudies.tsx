import React, { useEffect, useRef, useState } from 'react';
import {
  GraduationCap,
  Compass,
  MapPin,
  BookOpen,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Clock,
  Layers,
  CheckCircle2,
  ExternalLink,
  ScrollText,
  Languages,
  NotebookPen,
  ChevronDown,
  ChevronUp,
  Copy,
  Check,
  X,
  Sun,
  Moon,
  BookMarked,
} from 'lucide-react';
import type {
  ThematicStudy,
  ThematicModule,
  ThematicAtlasPoint,
  ThematicGlossaryEntry,
  UserStudyNote,
} from '../types';
import type { ReaderTheme } from '../BibleReader';

interface ThematicStudiesProps {
  onNavigateToReader?: (book: string, chapter: number, verse?: number) => void;
  onOpenAtlasPoint?: (point: ThematicAtlasPoint) => void;
  initialStudyId?: number | string | null;
  initialModuleOrder?: number | null;
  readerTheme?: ReaderTheme;
  onChangeReaderTheme?: (theme: ReaderTheme) => void;
}

const LOCAL_NOTES_STORAGE_KEY = 'hagah_user_study_notes_v1';

function getAuthHeaders(): Record<string, string> {
  const token = localStorage.getItem('hagah_token');
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  } else {
    headers['x-user-id'] = 'guest';
  }
  return headers;
}

function readLocalStudyNotes(): Record<number, UserStudyNote> {
  try {
    const raw = localStorage.getItem(LOCAL_NOTES_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeLocalStudyNote(moduleId: number, note: UserStudyNote): void {
  try {
    const current = readLocalStudyNotes();
    current[moduleId] = note;
    localStorage.setItem(LOCAL_NOTES_STORAGE_KEY, JSON.stringify(current));
  } catch {
    // ignore storage quota errors
  }
}

export const ThematicStudies: React.FC<ThematicStudiesProps> = ({
  onNavigateToReader,
  onOpenAtlasPoint,
  initialStudyId,
  initialModuleOrder,
  readerTheme = 'light',
  onChangeReaderTheme,
}) => {
  const [studies, setStudies] = useState<ThematicStudy[]>([]);
  const [activeStudy, setActiveStudy] = useState<ThematicStudy | null>(null);
  const [activeModuleOrder, setActiveModuleOrder] = useState<number>(1);
  const [selectedAtlasPointPreview, setSelectedAtlasPointPreview] =
    useState<ThematicAtlasPoint | null>(null);
  const [isLoadingList, setIsLoadingList] = useState<boolean>(true);
  const [isLoadingStudy, setIsLoadingStudy] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'catalog' | 'reader'>('catalog');

  // Estados de Estudo Aprofundado: Glossário, Progresso e Caderno Pessoal
  const [notesMap, setNotesMap] = useState<Record<number, UserStudyNote>>(() =>
    readLocalStudyNotes()
  );
  const [draftNote, setDraftNote] = useState<string>('');
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');
  const [isGlossaryOpen, setIsGlossaryOpen] = useState<boolean>(true);
  const [isFullNotebookOpen, setIsFullNotebookOpen] = useState<boolean>(false);
  const [isCopiedNotebook, setIsCopiedNotebook] = useState<boolean>(false);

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

  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const fetchCatalog = (preserveActive = false) => {
    if (!preserveActive) setIsLoadingList(true);
    fetch('/api/thematic-studies', { headers: getAuthHeaders() })
      .then((res) => (res.ok ? res.json() : []))
      .then((data: ThematicStudy[]) => {
        setStudies(data);
        setIsLoadingList(false);
        if (!preserveActive) {
          if (initialStudyId) {
            loadStudyDetail(initialStudyId, true, initialModuleOrder || 1);
          } else if (data.length > 0) {
            loadStudyDetail(data[0].id, false, 1);
          }
        }
      })
      .catch((err) => {
        console.error('Erro ao buscar estudos bíblicos temáticos:', err);
        setIsLoadingList(false);
      });
  };

  useEffect(() => {
    fetchCatalog(false);
  }, []);

  useEffect(() => {
    if (initialStudyId) {
      loadStudyDetail(initialStudyId, true, initialModuleOrder || 1);
    }
  }, [initialStudyId, initialModuleOrder]);

  const loadStudyDetail = (
    idOrSlug: number | string,
    switchToReader = true,
    targetModuleOrder = 1
  ) => {
    setIsLoadingStudy(true);
    fetch(`/api/thematic-studies/${encodeURIComponent(String(idOrSlug))}`, {
      headers: getAuthHeaders(),
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: ThematicStudy | null) => {
        if (data) {
          setActiveStudy(data);
          setActiveModuleOrder(targetModuleOrder);
          setSelectedAtlasPointPreview(null);

          // Mesclar notas do servidor com o cache local (priorizando o mais completo)
          if (data.modules && data.modules.length > 0) {
            setNotesMap((prev) => {
              const merged = { ...prev };
              for (const mod of data.modules!) {
                const localEntry = merged[mod.id];
                const serverNotes = mod.user_notes || '';
                const serverCompleted = mod.user_completed === 1 ? 1 : 0;

                const finalNotes = serverNotes || localEntry?.notes || '';
                const finalCompleted =
                  serverCompleted === 1 || localEntry?.completed === 1 ? 1 : 0;

                const entry: UserStudyNote = {
                  module_id: mod.id,
                  notes: finalNotes,
                  completed: finalCompleted,
                  updated_at: mod.user_updated_at || localEntry?.updated_at || null,
                };
                merged[mod.id] = entry;
                writeLocalStudyNote(mod.id, entry);
              }
              return merged;
            });
          }

          if (switchToReader) {
            setViewMode('reader');
          }
        }
        setIsLoadingStudy(false);
      })
      .catch((err) => {
        console.error('Erro ao carregar estudo temático:', err);
        setIsLoadingStudy(false);
      });
  };

  const modules: ThematicModule[] = activeStudy?.modules || [];
  const currentModule: ThematicModule | undefined =
    modules.find((m) => m.module_order === activeModuleOrder) || modules[0];

  // Sincronizar o rascunho do caderno sempre que o módulo ativo mudar
  useEffect(() => {
    if (!currentModule) return;
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
    const existing = notesMap[currentModule.id];
    setDraftNote(existing?.notes ?? currentModule.user_notes ?? '');
    setSaveStatus('idle');
  }, [currentModule?.id]);

  // Persistir anotação/conclusão no backend + localStorage
  const persistModuleNote = async (
    moduleId: number,
    nextNotes: string,
    nextCompleted: number
  ) => {
    const updatedEntry: UserStudyNote = {
      module_id: moduleId,
      notes: nextNotes,
      completed: nextCompleted,
      updated_at: new Date().toISOString(),
    };

    setNotesMap((prev) => ({
      ...prev,
      [moduleId]: updatedEntry,
    }));
    writeLocalStudyNote(moduleId, updatedEntry);
    setSaveStatus('saving');

    try {
      const res = await fetch(`/api/thematic-studies/notes/${moduleId}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify({
          notes: nextNotes,
          completed: nextCompleted === 1,
        }),
      });
      if (res.ok) {
        setSaveStatus('saved');
        fetchCatalog(true);
      } else {
        setSaveStatus('saved');
      }
    } catch {
      // Mesmo offline, já foi salvo no localStorage
      setSaveStatus('saved');
    }
  };

  const handleNoteChange = (value: string) => {
    setDraftNote(value);
    if (!currentModule) return;

    const moduleId = currentModule.id;
    const currentCompleted = notesMap[moduleId]?.completed === 1 ? 1 : 0;

    setSaveStatus('saving');
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
    debounceTimerRef.current = setTimeout(() => {
      persistModuleNote(moduleId, value, currentCompleted);
    }, 650);
  };

  const handleToggleCompleteModule = () => {
    if (!currentModule) return;
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
    const moduleId = currentModule.id;
    const isCurrentlyCompleted = notesMap[moduleId]?.completed === 1;
    const nextCompleted = isCurrentlyCompleted ? 0 : 1;
    persistModuleNote(moduleId, draftNote, nextCompleted);
  };

  const handleParseAndNavigateReference = (refStr: string) => {
    if (!onNavigateToReader) return;
    const match = refStr.trim().match(/^(.+?)\s+(\d+)(?::(\d+))?/);
    if (match) {
      const bookName = match[1].trim();
      const chapterNum = parseInt(match[2], 10);
      const verseNum = match[3] ? parseInt(match[3], 10) : 1;
      if (!Number.isNaN(chapterNum)) {
        onNavigateToReader(bookName, chapterNum, verseNum);
      }
    }
  };

  // Renderiza formatação inline em Markdown (**negrito**, *itálico*) sem deixar asteriscos crus visíveis
  const renderInlineFormatting = (
    text: string,
    keyPrefix: string
  ): React.ReactNode[] => {
    const tokenRegex = /(\*\*\*[^*\n]+?\*\*\*|\*\*[^*\n]+?\*\*|\*[^*\n]+?\*)/g;
    const out: React.ReactNode[] = [];
    let lastIdx = 0;
    let m: RegExpExecArray | null;

    while ((m = tokenRegex.exec(text)) !== null) {
      if (m.index > lastIdx) {
        out.push(text.slice(lastIdx, m.index));
      }
      const raw = m[0];
      if (raw.startsWith('***') && raw.endsWith('***')) {
        out.push(
          <strong key={`${keyPrefix}-bi-${m.index}`} className="font-bold italic">
            {raw.slice(3, -3)}
          </strong>
        );
      } else if (raw.startsWith('**') && raw.endsWith('**')) {
        out.push(
          <strong key={`${keyPrefix}-b-${m.index}`} className="font-bold">
            {raw.slice(2, -2)}
          </strong>
        );
      } else if (raw.startsWith('*') && raw.endsWith('*')) {
        out.push(
          <em key={`${keyPrefix}-i-${m.index}`} className="italic">
            {raw.slice(1, -1)}
          </em>
        );
      }
      lastIdx = tokenRegex.lastIndex;
    }

    if (lastIdx < text.length) {
      out.push(text.slice(lastIdx));
    }
    return out;
  };

  // Renderiza o texto transformando menções `📍 NomeDoLocal` em badges interativos conectados ao Atlas Bíblico + negrito/itálico
  const renderInteractiveParagraph = (
    paragraph: string,
    modulePoints: ThematicAtlasPoint[]
  ) => {
    const pointVariants = modulePoints.flatMap((p) => [
      p.name,
      ...p.name.split('/').map((s) => s.trim()),
    ]);

    const knownNames = Array.from(
      new Set([
        ...pointVariants,
        'Mar Vermelho',
        'Monte Nebo',
        'Deserto do Sinai',
        'Planícies de Moabe',
        'Cades-Barneia',
        'Pi-Hairote',
        'Ramessés',
        'Sucote',
        'Mara',
        'Elim',
        'Refidim',
        'Monte Sinai',
        'Samaria',
        'Sicar',
        'Hebrom',
        'Carvalhal de Manre',
        'Terra de Moriá',
        'Monte Moriá',
        'Babilônia',
        'Planície de Dura',
        'Jerusalém',
        'Grande Mar (Mediterrâneo)',
        'Roma',
        'Monte das Oliveiras',
        'Rio Tigre (Hidequel)',
        'Susã',
      ])
    ).sort((a, b) => b.length - a.length);

    const escapedNames = knownNames.map((n) =>
      n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    );
    const regex = new RegExp(`📍\\s*(${escapedNames.join('|')})`, 'g');

    const parts: React.ReactNode[] = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = regex.exec(paragraph)) !== null) {
      if (match.index > lastIndex) {
        parts.push(
          ...renderInlineFormatting(
            paragraph.slice(lastIndex, match.index),
            `pre-${match.index}`
          )
        );
      }

      const locName = match[1];
      const matchedPoint =
        modulePoints.find(
          (p) =>
            p.name.toLowerCase() === locName.toLowerCase() ||
            p.name.toLowerCase().includes(locName.toLowerCase()) ||
            locName.toLowerCase().includes(p.name.toLowerCase())
        ) ||
        modulePoints[0] || {
          name: locName,
          lat: 31.778,
          lng: 35.235,
          era: activeStudy?.era || 'Êxodo',
          description: `Localidade bíblica destacada no estudo: ${locName}.`,
        };

      parts.push(
        <button
          key={`${locName}-${match.index}`}
          type="button"
          onClick={() => {
            setSelectedAtlasPointPreview(matchedPoint);
            if (onOpenAtlasPoint) {
              onOpenAtlasPoint(matchedPoint);
            }
          }}
          className={`inline-flex items-center gap-1 mx-1 px-2.5 py-0.5 rounded-full text-xs sm:text-sm font-sans font-bold border shadow-2xs transition-all cursor-pointer align-baseline hover:scale-[1.03] ${
            isDark
              ? 'bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border-amber-400/40'
              : isSepia
              ? 'bg-[#E9DEC8] hover:bg-[#DFCEB0] text-[#3B2E1E] border-[#C8B594]'
              : 'bg-amber-100/90 hover:bg-amber-200 text-amber-950 border-amber-300/90'
          }`}
          title={`Abrir 📍 ${locName} no Atlas Bíblico`}
        >
          <span>📍 {locName}</span>
        </button>
      );

      lastIndex = regex.lastIndex;
    }

    if (lastIndex < paragraph.length) {
      parts.push(
        ...renderInlineFormatting(paragraph.slice(lastIndex), `tail-${lastIndex}`)
      );
    }

    return parts;
  };

  // Extrai o formato editorial EBD / CPAD do `deep_content` linha a linha (Texto Áureo, Verdade Prática, Leitura Base, Corpo e Questionário)
  const parseEbdLesson = (rawContent: string) => {
    const rawLines = rawContent.replace(/\r\n/g, '\n').split('\n');
    let textoAureo: string | null = null;
    let verdadePratica: string | null = null;
    let leituraBase: string | null = null;
    const bodyLines: string[] = [];
    const questionLines: string[] = [];
    let inQuestions = false;

    for (const rawLine of rawLines) {
      const trimmed = rawLine.trim();

      if (!trimmed) {
        if (inQuestions) {
          questionLines.push('');
        } else {
          bodyLines.push('');
        }
        continue;
      }

      const taMatch = trimmed.match(/^>?\s*\*\*Texto Áureo:\*\*\s*(.+)$/i);
      if (taMatch) {
        textoAureo = taMatch[1].trim();
        continue;
      }

      const vpMatch = trimmed.match(/^>?\s*\*\*Verdade Prática:\*\*\s*(.+)$/i);
      if (vpMatch) {
        verdadePratica = vpMatch[1].trim();
        continue;
      }

      const lbMatch = trimmed.match(/^>?\s*\*\*Leitura Bíblica Base:\*\*\s*(.+)$/i);
      if (lbMatch) {
        leituraBase = lbMatch[1].trim();
        continue;
      }

      if (/^#{2,3}\s+Questionário/i.test(trimmed)) {
        inQuestions = true;
        continue;
      }

      if (inQuestions) {
        questionLines.push(rawLine);
      } else {
        bodyLines.push(rawLine);
      }
    }

    const isEbdFormat = Boolean(
      textoAureo || verdadePratica || leituraBase || questionLines.some((l) => l.trim().length > 0)
    );

    return {
      isEbdFormat,
      textoAureo,
      verdadePratica,
      leituraBase,
      bodyContent: bodyLines.join('\n').trim(),
      questionsContent: questionLines.join('\n').trim(),
    };
  };

  // Renderizador estruturado linha a linha para `deep_content`:
  // garante separação estrita entre Tópicos (##), Subtópicos (###), Listas, Citações e Parágrafos uniformes
  const renderDeepContent = (
    rawContent: string,
    modulePoints: ThematicAtlasPoint[]
  ) => {
    const lines = rawContent.replace(/\r\n/g, '\n').split('\n');
    const elements: React.ReactNode[] = [];

    const isSpecialLine = (line: string) => {
      const t = line.trim();
      return (
        t === '' ||
        /^#{2,3}\s+/.test(t) ||
        /^[-•*]\s+/.test(t) ||
        /^\d+\.\s+/.test(t) ||
        t.startsWith('>')
      );
    };

    let i = 0;
    while (i < lines.length) {
      const trimmed = lines[i].trim();

      if (!trimmed) {
        i++;
        continue;
      }

      // Subtópico ### (ex.: ### 1. A derrota aparente...)
      if (/^###\s+/.test(trimmed)) {
        const headingText = trimmed.replace(/^###\s+/, '').trim();
        elements.push(
          <h4
            key={`h3-${i}`}
            className={`font-sans text-base font-semibold tracking-tight pt-3.5 pb-0.5 ${
              isDark
                ? 'text-amber-200'
                : isSepia
                ? 'text-[#5C4118]'
                : 'text-amber-900'
            }`}
          >
            {renderInlineFormatting(headingText, `h3-${i}`)}
          </h4>
        );
        i++;
        continue;
      }

      // Tópico Principal ## (ex.: ## Introdução, ## I. ..., ## II. ..., ## Conclusão)
      if (/^##\s+/.test(trimmed)) {
        const headingText = trimmed.replace(/^##\s+/, '').trim();
        const isRomanTopic = /^(I|II|III|IV|V)\.\s+/.test(headingText);
        elements.push(
          <h3
            key={`h2-${i}`}
            className={`font-serif-bible text-lg sm:text-xl font-bold pt-6 pb-2 border-b flex items-center gap-2.5 ${
              isDark
                ? 'text-amber-300 border-slate-800'
                : isSepia
                ? 'text-[#2C2013] border-[#DFD1B8]'
                : 'text-slate-900 border-amber-200/80'
            }`}
          >
            {isRomanTopic && (
              <span
                className={`w-1.5 h-5 rounded-full shrink-0 ${
                  isDark
                    ? 'bg-amber-400'
                    : isSepia
                    ? 'bg-[#8B6528]'
                    : 'bg-amber-600'
                }`}
              />
            )}
            <span>{renderInlineFormatting(headingText, `h2-${i}`)}</span>
          </h3>
        );
        i++;
        continue;
      }

      // Lista com marcadores (- , • , * )
      if (/^[-•*]\s+/.test(trimmed)) {
        const bulletItems: string[] = [];
        const startIdx = i;
        while (i < lines.length && /^[-•*]\s+/.test(lines[i].trim())) {
          bulletItems.push(lines[i].trim().replace(/^[-•*]\s+/, ''));
          i++;
        }
        elements.push(
          <ul key={`ul-${startIdx}`} className="space-y-2.5 pl-1 pt-1">
            {bulletItems.map((itemText, lIdx) => (
              <li
                key={`li-${startIdx}-${lIdx}`}
                className="flex items-start gap-3 text-base leading-relaxed"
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
                  {renderInteractiveParagraph(itemText, modulePoints)}
                </span>
              </li>
            ))}
          </ul>
        );
        continue;
      }

      // Lista numerada (1. , 2. , ...)
      if (/^\d+\.\s+/.test(trimmed)) {
        const numItems: Array<{ num: string; text: string }> = [];
        const startIdx = i;
        while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
          const m = lines[i].trim().match(/^(\d+)\.\s+(.*)$/);
          numItems.push({
            num: m ? m[1] : String(numItems.length + 1),
            text: m ? m[2] : lines[i].trim(),
          });
          i++;
        }
        elements.push(
          <ol key={`ol-${startIdx}`} className="space-y-3 pl-1 pt-1">
            {numItems.map((item, lIdx) => (
              <li
                key={`oli-${startIdx}-${lIdx}`}
                className="flex items-start gap-3 text-base leading-relaxed"
              >
                <span
                  className={`w-6 h-6 rounded-lg text-xs font-sans font-bold flex items-center justify-center mt-0.5 shrink-0 ${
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
                  {renderInteractiveParagraph(item.text, modulePoints)}
                </span>
              </li>
            ))}
          </ol>
        );
        continue;
      }

      // Citação >
      if (trimmed.startsWith('>')) {
        const quoteLines: string[] = [];
        const startIdx = i;
        while (i < lines.length && lines[i].trim().startsWith('>')) {
          quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
          i++;
        }
        elements.push(
          <blockquote
            key={`bq-${startIdx}`}
            className={`border-l-4 pl-4 py-2 text-base italic leading-relaxed rounded-r-xl ${
              isDark
                ? 'border-amber-400 bg-slate-800/60 text-slate-200'
                : isSepia
                ? 'border-[#8B6528] bg-[#EFE4CE]/60 text-[#3B2E1E]'
                : 'border-amber-500 bg-amber-50/60 text-slate-700'
            }`}
          >
            {renderInteractiveParagraph(quoteLines.join(' '), modulePoints)}
          </blockquote>
        );
        continue;
      }

      // Parágrafo normal (agrupa linhas contínuas que não sejam títulos/listas/citações)
      const paraLines: string[] = [];
      const startIdx = i;
      while (i < lines.length && !isSpecialLine(lines[i])) {
        paraLines.push(lines[i].trim());
        i++;
      }
      const paragraphText = paraLines.join(' ');
      if (paragraphText) {
        elements.push(
          <p
            key={`p-${startIdx}`}
            className="text-base sm:text-[17px] leading-relaxed text-pretty"
          >
            {renderInteractiveParagraph(paragraphText, modulePoints)}
          </p>
        );
      }
    }

    return elements;
  };

  // Extrair glossário do módulo atual (compatível com `glossary` já parseado ou `glossary_json`)
  const currentGlossary: ThematicGlossaryEntry[] = React.useMemo(() => {
    if (!currentModule) return [];
    if (Array.isArray(currentModule.glossary) && currentModule.glossary.length > 0) {
      return currentModule.glossary;
    }
    if (currentModule.glossary_json) {
      try {
        const parsed = JSON.parse(currentModule.glossary_json);
        if (Array.isArray(parsed)) return parsed;
      } catch {}
    }
    return [];
  }, [currentModule]);

  // Cálculo de progresso da jornada ativa
  const totalModulesCount = modules.length;
  const hasLessonLabels = modules.some((m) => Boolean(m.day_label?.startsWith('Lição')));
  const hasDayLabels = modules.some((m) => Boolean(m.day_label));
  const unitPlural = hasLessonLabels
    ? 'lições'
    : hasDayLabels
    ? 'dias'
    : 'módulos';
  const completedCount = modules.filter(
    (m) => (notesMap[m.id]?.completed ?? m.user_completed ?? 0) === 1
  ).length;
  const progressPercentage =
    totalModulesCount > 0 ? Math.round((completedCount / totalModulesCount) * 100) : 0;

  const isCurrentModuleCompleted = currentModule
    ? (notesMap[currentModule.id]?.completed ?? currentModule.user_completed ?? 0) === 1
    : false;

  const parsedCurrentLesson = React.useMemo(() => {
    if (!currentModule?.deep_content?.trim()) return null;
    return parseEbdLesson(currentModule.deep_content);
  }, [currentModule?.id, currentModule?.deep_content]);

  // Construir texto consolidado do Caderno Completo da Jornada para cópia
  const buildFullNotebookText = (): string => {
    if (!activeStudy) return '';
    const lines: string[] = [
      `📖 CADERNO DE ESTUDO — ${activeStudy.title.toUpperCase()}`,
      `${activeStudy.subtitle}`,
      `Progresso: ${completedCount} de ${totalModulesCount} ${unitPlural} concluídos`,
      '==================================================',
      '',
    ];

    modules.forEach((mod) => {
      const noteEntry = notesMap[mod.id];
      const noteText =
        mod.id === currentModule?.id
          ? draftNote.trim()
          : (noteEntry?.notes ?? mod.user_notes ?? '').trim();
      const isDone = (noteEntry?.completed ?? mod.user_completed ?? 0) === 1;
      const prefixLabel = mod.day_label ? `${mod.day_label} — ` : `Módulo ${mod.module_order} — `;

      lines.push(`${isDone ? '✅' : '⬜'} ${prefixLabel}${mod.title}`);
      lines.push(
        noteText
          ? noteText
          : '(Sem anotações registradas neste módulo ainda.)'
      );
      lines.push('--------------------------------------------------');
      lines.push('');
    });

    return lines.join('\n');
  };

  const handleCopyFullNotebook = async () => {
    const fullText = buildFullNotebookText();
    try {
      await navigator.clipboard.writeText(fullText);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = fullText;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setIsCopiedNotebook(true);
    setTimeout(() => setIsCopiedNotebook(false), 3000);
  };

  if (isLoadingList) {
    return (
      <div className="w-full max-w-6xl mx-auto py-12 px-4 space-y-6 animate-pulse">
        <div className="h-48 bg-slate-200/80 rounded-3xl w-full" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="h-64 bg-slate-200/70 rounded-3xl" />
          <div className="h-64 bg-slate-200/70 rounded-3xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8 pb-12">
      {/* Cabeçalho Institucional da Seção */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/80 pb-5">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-700 mb-1">
            <GraduationCap className="w-4 h-4 text-amber-600" />
            <span>Academia Exegética & Geografia Sagrada</span>
          </div>
          <h1 className="font-serif-bible text-3xl sm:text-4xl font-bold text-slate-900">
            Jornadas & Temas Bíblicos
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Estudos teológicos aprofundados, glossário original, caderno pessoal e mapeamento integrado ao Atlas.
          </p>
        </div>

        {viewMode === 'reader' && (
          <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setIsFullNotebookOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300/80 text-xs font-bold shadow-2xs transition-all cursor-pointer"
            >
              <NotebookPen className="w-4 h-4 text-amber-700" />
              <span>Ver Meu Caderno Completo</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode('catalog')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-semibold shadow-2xs transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Voltar ao Catálogo</span>
            </button>
          </div>
        )}
      </div>

      {/* VISÃO 1: CATÁLOGO EM CARDS ELEGANTES */}
      {viewMode === 'catalog' && (
        <div className="space-y-8">
          {/* Card Principal em Destaque (A Travessia do Deserto) */}
          {studies
            .filter((s) => s.is_featured === 1 || s.slug === 'a-travessia-do-deserto')
            .slice(0, 1)
            .map((study) => {
              const totalCount = study.modules_count || 4;
              const doneCount = study.completed_modules_count || 0;
              return (
                <div
                  key={study.id}
                  className="relative overflow-hidden rounded-3xl border border-amber-500/30 bg-gradient-to-br from-slate-950 via-slate-900 to-amber-950 text-white shadow-xl"
                >
                  <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl" />

                  <div className="relative p-6 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                    <div className="space-y-4 max-w-2xl">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-400/30">
                          <Sparkles className="w-3.5 h-3.5" />
                          {study.cover_badge || 'Estudo em Destaque'}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-slate-200">
                          <Compass className="w-3.5 h-3.5 text-amber-400" />
                          {study.era}
                        </span>
                        {study.estimated_time && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-white/5 text-slate-300">
                            <Clock className="w-3.5 h-3.5 text-slate-400" />
                            {study.estimated_time}
                          </span>
                        )}
                        {doneCount > 0 && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            {doneCount}/{totalCount} concluídos
                          </span>
                        )}
                      </div>

                      <h2 className="font-serif-bible text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
                        {study.title}
                      </h2>

                      <p className="font-serif-bible text-lg sm:text-xl text-amber-200/90 italic">
                        {study.subtitle}
                      </p>

                      <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                        {study.description}
                      </p>

                      {study.key_books && study.key_books.length > 0 && (
                        <div className="pt-2 flex flex-wrap items-center gap-2">
                          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 mr-1">
                            Livros Base:
                          </span>
                          {study.key_books.map((bk) => (
                            <span
                              key={bk}
                              className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-white/10 text-amber-100 border border-white/10"
                            >
                              {bk}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="pt-4 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            if (activeStudy?.id === study.id && activeStudy.modules) {
                              setViewMode('reader');
                            } else {
                              loadStudyDetail(study.id, true);
                            }
                          }}
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
                        >
                          <BookOpen className="w-4 h-4" />
                          <span>
                            {doneCount > 0
                              ? `Continuar Jornada (${doneCount}/${totalCount})`
                              : `Iniciar Estudo Completo (${totalCount} Módulos)`}
                          </span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Card de Prévia dos Módulos no Catálogo */}
                    {activeStudy && activeStudy.id === study.id && activeStudy.modules && (
                      <div className="lg:w-96 bg-white/5 backdrop-blur-md border border-white/15 rounded-2xl p-5 space-y-3 shrink-0">
                        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                          <span className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                            <Layers className="w-4 h-4" />
                            Estrutura dos Módulos
                          </span>
                          <span className="text-[11px] text-slate-300 font-mono">
                            {activeStudy.modules.length} Etapas
                          </span>
                        </div>

                        <div className="space-y-2">
                          {activeStudy.modules.map((mod) => {
                            const modDone =
                              (notesMap[mod.id]?.completed ?? mod.user_completed ?? 0) === 1;
                            return (
                              <button
                                key={mod.id}
                                type="button"
                                onClick={() => {
                                  setActiveModuleOrder(mod.module_order);
                                  setViewMode('reader');
                                }}
                                className="w-full text-left p-3 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 transition-all flex items-start gap-3 cursor-pointer group"
                              >
                                <span
                                  className={`w-6 h-6 rounded-lg font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                                    modDone
                                      ? 'bg-emerald-500 text-slate-950'
                                      : 'bg-amber-500/20 border border-amber-400/40 text-amber-300 group-hover:bg-amber-400 group-hover:text-slate-950'
                                  }`}
                                >
                                  {modDone ? '✓' : mod.module_order}
                                </span>
                                <div className="min-w-0 flex-1">
                                  <p className="text-xs font-semibold text-white group-hover:text-amber-200 transition-colors line-clamp-2">
                                    {mod.day_label ? `${mod.day_label}: ` : ''}
                                    {mod.title}
                                  </p>
                                  <div className="flex flex-wrap gap-1 mt-1.5">
                                    {mod.atlas_points.map((pt) => (
                                      <span
                                        key={pt.name}
                                        className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-200"
                                      >
                                        📍 {pt.name}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

          {/* Grid dos Demais Estudos Bíblicos Temáticos */}
          {studies.filter((s) => s.slug !== 'a-travessia-do-deserto').length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-serif-bible text-2xl font-bold text-slate-900">
                  Série Completa de Jornadas & Estudos Aprofundados
                </h3>
                <span className="text-xs font-semibold text-slate-500">
                  {studies.length} Estudos Disponíveis
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {studies
                  .filter((s) => s.slug !== 'a-travessia-do-deserto')
                  .map((study) => {
                    const totalCount = study.modules_count || 4;
                    const doneCount = study.completed_modules_count || 0;
                    const pct = Math.round((doneCount / totalCount) * 100);

                    return (
                      <div
                        key={study.id}
                        onClick={() => loadStudyDetail(study.id, true)}
                        className="group bg-white hover:bg-amber-50/20 rounded-3xl border border-slate-200/90 hover:border-amber-400/70 p-6 sm:p-8 shadow-xs hover:shadow-lg transition-all duration-200 flex flex-col justify-between cursor-pointer"
                      >
                        <div className="space-y-3.5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-amber-100/90 text-amber-900 border border-amber-300/60">
                              <Compass className="w-3.5 h-3.5 text-amber-700" />
                              {study.category}
                            </span>
                            {study.estimated_time && (
                              <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-400">
                                <Clock className="w-3.5 h-3.5" />
                                {study.estimated_time}
                              </span>
                            )}
                          </div>

                          <h4 className="font-serif-bible text-2xl font-bold text-slate-900 group-hover:text-amber-900 transition-colors">
                            {study.title}
                          </h4>

                          <p className="font-serif-bible text-sm sm:text-base text-amber-800 italic">
                            {study.subtitle}
                          </p>

                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                            {study.description}
                          </p>

                          {doneCount > 0 && (
                            <div className="pt-1 space-y-1">
                              <div className="flex items-center justify-between text-[11px] font-semibold text-emerald-700">
                                <span>
                                  {doneCount} de {totalCount} concluídos
                                </span>
                                <span>{pct}%</span>
                              </div>
                              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                                  style={{ width: `${pct}%` }}
                                />
                              </div>
                            </div>
                          )}
                        </div>

                        <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between gap-3">
                          <div className="flex flex-wrap items-center gap-1.5">
                            {study.key_books?.slice(0, 4).map((bk) => (
                              <span
                                key={bk}
                                className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700"
                              >
                                {bk}
                              </span>
                            ))}
                          </div>

                          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 group-hover:translate-x-1 transition-transform shrink-0">
                            <span>
                              {doneCount > 0
                                ? `Continuar (${doneCount}/${totalCount})`
                                : `Estudar (${totalCount} Etapas)`}
                            </span>
                            <ArrowRight className="w-4 h-4" />
                          </span>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* VISÃO 2: INTERFACE DE ESTUDO APROFUNDADO */}
      {viewMode === 'reader' && activeStudy && (
        <div className="space-y-6">
          {/* BARRA DE PROGRESSO DA JORNADA + CADERNO COMPLETO + SELETOR DE TEMA */}
          <div
            className={`rounded-3xl border p-5 sm:p-6 shadow-xs transition-colors duration-300 ${
              isDark
                ? 'bg-slate-900 border-slate-800 text-slate-100'
                : isSepia
                ? 'bg-[#F6EFE2] border-[#DFD1B8] text-[#2C2013]'
                : 'bg-white border-slate-200/90 text-slate-900'
            }`}
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1.5 flex-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`text-[11px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full ${
                      isDark
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-400/30'
                        : isSepia
                        ? 'bg-[#E9DEC8] text-[#6E4F1D] border border-[#C8B594]'
                        : 'bg-amber-100 text-amber-900'
                    }`}
                  >
                    Progresso da Jornada
                  </span>
                  <span className="text-xs sm:text-sm font-bold">
                    {completedCount} de {totalModulesCount} {unitPlural} concluídos ({progressPercentage}%)
                  </span>
                </div>

                {/* Barra Visual de Progresso */}
                <div
                  className={`w-full h-2.5 rounded-full overflow-hidden ${
                    isDark
                      ? 'bg-slate-800'
                      : isSepia
                      ? 'bg-[#E5D7BE]'
                      : 'bg-slate-100'
                  }`}
                >
                  <div
                    className="h-full bg-gradient-to-r from-amber-500 to-emerald-500 rounded-full transition-all duration-500"
                    style={{ width: `${progressPercentage}%` }}
                  />
                </div>
              </div>

              {/* Controles de Tema de Leitura (Claro / Sépia / Escuro) + Botão Meu Caderno Completo */}
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <div
                  className={`inline-flex items-center p-1 rounded-xl border text-xs font-semibold ${
                    isDark
                      ? 'bg-slate-950 border-slate-800'
                      : isSepia
                      ? 'bg-[#EFE4CE] border-[#D4C3A3]'
                      : 'bg-slate-100 border-slate-200'
                  }`}
                  title="Tema visual da leitura aprofundada"
                >
                  <button
                    type="button"
                    onClick={() => handleSetTheme('light')}
                    className={`px-2.5 py-1 rounded-lg flex items-center gap-1 transition-all cursor-pointer ${
                      localTheme === 'light'
                        ? 'bg-white text-slate-900 shadow-2xs font-bold'
                        : 'opacity-70 hover:opacity-100'
                    }`}
                  >
                    <Sun className="w-3.5 h-3.5" />
                    <span>Claro</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSetTheme('sepia')}
                    className={`px-2.5 py-1 rounded-lg flex items-center gap-1 transition-all cursor-pointer ${
                      localTheme === 'sepia'
                        ? 'bg-[#FAF5EB] text-[#2C2013] shadow-2xs font-bold'
                        : 'opacity-70 hover:opacity-100'
                    }`}
                  >
                    <BookMarked className="w-3.5 h-3.5" />
                    <span>Sépia</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSetTheme('dark')}
                    className={`px-2.5 py-1 rounded-lg flex items-center gap-1 transition-all cursor-pointer ${
                      localTheme === 'dark'
                        ? 'bg-slate-800 text-amber-300 shadow-2xs font-bold'
                        : 'opacity-70 hover:opacity-100'
                    }`}
                  >
                    <Moon className="w-3.5 h-3.5" />
                    <span>Escuro</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setIsFullNotebookOpen(true)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    isDark
                      ? 'bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border-amber-500/40'
                      : isSepia
                      ? 'bg-[#E9DEC8] hover:bg-[#DFCEB0] text-[#2C2013] border-[#C8B594]'
                      : 'bg-amber-50 hover:bg-amber-100 text-amber-900 border-amber-300'
                  }`}
                >
                  <NotebookPen className="w-4 h-4" />
                  <span>Ver Meu Caderno Completo</span>
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Sumário Lateral de Módulos / Dias */}
            <aside
              className={`lg:col-span-4 xl:col-span-3 rounded-3xl border shadow-xs p-5 lg:sticky lg:top-20 space-y-5 transition-colors duration-300 ${
                isDark
                  ? 'bg-slate-900 border-slate-800 text-slate-100'
                  : isSepia
                  ? 'bg-[#F6EFE2] border-[#DFD1B8] text-[#2C2013]'
                  : 'bg-white border-slate-200/90 text-slate-900'
              }`}
            >
              <div
                className={`border-b pb-4 ${
                  isDark
                    ? 'border-slate-800'
                    : isSepia
                    ? 'border-[#DFD1B8]'
                    : 'border-slate-100'
                }`}
              >
                <span
                  className={`text-[10px] font-bold uppercase tracking-widest block mb-1 ${
                    isDark
                      ? 'text-amber-400'
                      : isSepia
                      ? 'text-[#8B6528]'
                      : 'text-amber-700'
                  }`}
                >
                  {activeStudy.era}
                </span>
                <h2 className="font-serif-bible text-xl font-bold">
                  {activeStudy.title}
                </h2>
                <p
                  className={`text-xs mt-1 ${
                    isDark
                      ? 'text-slate-400'
                      : isSepia
                      ? 'text-[#6E583D]'
                      : 'text-slate-500'
                  }`}
                >
                  {activeStudy.subtitle}
                </p>
              </div>

              <div className="space-y-2">
                <span
                  className={`text-[11px] font-bold uppercase tracking-wider px-1 block ${
                    isDark
                      ? 'text-slate-400'
                      : isSepia
                      ? 'text-[#6E583D]'
                      : 'text-slate-400'
                  }`}
                >
                  Roteiro da Jornada ({modules.length})
                </span>

                {modules.map((mod) => {
                  const isActive = mod.module_order === activeModuleOrder;
                  const isDone =
                    (notesMap[mod.id]?.completed ?? mod.user_completed ?? 0) === 1;
                  const hasSavedNote = Boolean(
                    (mod.id === currentModule?.id
                      ? draftNote
                      : notesMap[mod.id]?.notes ?? mod.user_notes ?? ''
                    ).trim()
                  );

                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => {
                        setActiveModuleOrder(mod.module_order);
                        setSelectedAtlasPointPreview(null);
                      }}
                      className={`w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 ${
                        isActive
                          ? isDark
                            ? 'bg-amber-500/15 border-amber-500/60 text-white shadow-2xs'
                            : isSepia
                            ? 'bg-[#EFE4CE] border-[#B89B67] text-[#2C2013] shadow-2xs'
                            : 'bg-amber-50/90 border-amber-300 text-slate-950 shadow-2xs'
                          : isDark
                          ? 'bg-slate-900/60 hover:bg-slate-800/80 border-slate-800 text-slate-300'
                          : isSepia
                          ? 'bg-[#FAF5EB]/70 hover:bg-[#EFE4CE]/70 border-[#DFD1B8] text-[#3B2E1E]'
                          : 'bg-white hover:bg-slate-50 border-slate-200/70 text-slate-700'
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-xl text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                          isDone
                            ? 'bg-emerald-600 text-white shadow-2xs'
                            : isActive
                            ? 'bg-amber-700 text-white shadow-2xs'
                            : isDark
                            ? 'bg-slate-800 text-slate-400'
                            : isSepia
                            ? 'bg-[#E5D7BE] text-[#3B2E1E]'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {isDone ? '✓' : mod.module_order}
                      </span>
                      <div className="min-w-0 flex-1">
                        {mod.day_label && (
                          <span
                            className={`text-[10px] font-bold uppercase tracking-wider block mb-0.5 ${
                              isDark
                                ? 'text-amber-300'
                                : isSepia
                                ? 'text-[#8B6528]'
                                : 'text-amber-700'
                            }`}
                          >
                            {mod.day_label}
                          </span>
                        )}
                        <p
                          className={`text-xs leading-snug ${
                            isActive ? 'font-bold' : 'font-semibold'
                          }`}
                        >
                          {mod.title}
                        </p>
                        <div className="flex flex-wrap items-center gap-1 mt-1.5">
                          {mod.atlas_points.slice(0, 2).map((pt) => (
                            <span
                              key={pt.name}
                              className={`text-[10px] font-medium px-1.5 py-0.5 rounded ${
                                isDark
                                  ? 'bg-slate-800 text-amber-200'
                                  : isSepia
                                  ? 'bg-[#E9DEC8] text-[#5C4424]'
                                  : 'bg-amber-100/70 text-amber-800'
                              }`}
                            >
                              📍 {pt.name}
                            </span>
                          ))}
                          {hasSavedNote && (
                            <span
                              className={`text-[10px] font-semibold px-1.5 py-0.5 rounded inline-flex items-center gap-0.5 ${
                                isDark
                                  ? 'bg-blue-500/20 text-blue-300'
                                  : 'bg-blue-50 text-blue-700'
                              }`}
                              title="Possui anotações salvas"
                            >
                              ✍️ Nota
                            </span>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Painel Principal do Estudo (Tipografia Serifada Confortável + Temas Claro/Sépia/Escuro) */}
            <main
              className={`lg:col-span-8 xl:col-span-9 rounded-3xl border shadow-xs overflow-hidden transition-colors duration-300 ${
                isDark
                  ? 'bg-[#0F172A] border-slate-800 text-slate-100'
                  : isSepia
                  ? 'bg-[#F6EFE2] border-[#DFD1B8] text-[#2C2013]'
                  : 'bg-white border-slate-200/90 text-slate-900'
              }`}
            >
              {isLoadingStudy || !currentModule ? (
                <div className="p-12 text-center opacity-60">
                  Carregando módulo do estudo...
                </div>
              ) : (
                <div className="p-6 sm:p-10 lg:p-14 space-y-8">
                  {/* Cabeçalho do Módulo */}
                  <div
                    className={`border-b pb-6 space-y-3 ${
                      isDark
                        ? 'border-slate-800'
                        : isSepia
                        ? 'border-[#DFD1B8]'
                        : 'border-slate-200/80'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                            isDark
                              ? 'bg-amber-500/20 text-amber-300 border border-amber-400/30'
                              : isSepia
                              ? 'bg-[#E9DEC8] text-[#5C4424]'
                              : 'bg-amber-100 text-amber-900'
                          }`}
                        >
                          {currentModule.day_label
                            ? `${currentModule.day_label} • Módulo ${currentModule.module_order} de ${modules.length}`
                            : `Módulo ${currentModule.module_order} de ${modules.length}`}
                        </span>

                        {isCurrentModuleCompleted && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-600 dark:text-emerald-300 border border-emerald-500/30">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Concluído</span>
                          </span>
                        )}
                      </div>

                      {/* Referências Bíblicas Clicáveis */}
                      <div className="flex flex-wrap items-center gap-1.5">
                        {currentModule.biblical_references.map((ref) => (
                          <button
                            key={ref}
                            type="button"
                            onClick={() => handleParseAndNavigateReference(ref)}
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                              isDark
                                ? 'bg-blue-500/15 hover:bg-blue-500/25 text-blue-300 border-blue-400/30'
                                : isSepia
                                ? 'bg-[#EFE4CE] hover:bg-[#E5D5B5] text-[#2C2013] border-[#C8B594]'
                                : 'bg-blue-50 hover:bg-blue-100 text-blue-800 border-blue-200/80'
                            }`}
                            title={`Abrir ${ref} na Leitura Bíblica`}
                          >
                            <BookOpen className="w-3 h-3" />
                            <span>{ref}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <h2 className="font-serif-bible text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
                      {currentModule.title}
                    </h2>

                    {currentModule.subtitle && (
                      <p
                        className={`font-serif-bible text-base sm:text-lg italic ${
                          isDark
                            ? 'text-slate-300'
                            : isSepia
                            ? 'text-[#5C4424]'
                            : 'text-slate-600'
                        }`}
                      >
                        {currentModule.subtitle}
                      </p>
                    )}

                    {/* Barra de Localidades Geográficas do Módulo */}
                    {currentModule.atlas_points.length > 0 && (
                      <div className="pt-2 flex flex-wrap items-center gap-2">
                        <span
                          className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1 mr-1 ${
                            isDark
                              ? 'text-slate-400'
                              : isSepia
                              ? 'text-[#6E583D]'
                              : 'text-slate-400'
                          }`}
                        >
                          <MapPin className="w-3.5 h-3.5 text-amber-500" />
                          Estações no Atlas:
                        </span>
                        {currentModule.atlas_points.map((pt) => {
                          const isPreviewed = selectedAtlasPointPreview?.name === pt.name;
                          return (
                            <button
                              key={pt.name}
                              type="button"
                              onClick={() => {
                                setSelectedAtlasPointPreview(pt);
                                if (onOpenAtlasPoint) {
                                  onOpenAtlasPoint(pt);
                                }
                              }}
                              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                                isPreviewed
                                  ? 'bg-amber-600 text-white border-amber-700 shadow-sm'
                                  : isDark
                                  ? 'bg-slate-800 hover:bg-slate-700 text-amber-200 border-slate-700'
                                  : isSepia
                                  ? 'bg-[#FAF5EB] hover:bg-[#EFE4CE] text-[#3B2E1E] border-[#C8B594]'
                                  : 'bg-amber-50 hover:bg-amber-100 text-amber-900 border-amber-300/80'
                              }`}
                              title={`Abrir 📍 ${pt.name} no Atlas Bíblico`}
                            >
                              <span>📍 {pt.name}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Card Flutuante Contextual de Localidade */}
                  {selectedAtlasPointPreview && (
                    <div
                      className={`p-5 rounded-2xl border shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-in fade-in slide-in-from-top-2 duration-200 ${
                        isDark
                          ? 'bg-slate-900 border-amber-500/40 text-slate-100'
                          : isSepia
                          ? 'bg-[#FAF5EB] border-[#C8B594] text-[#2C2013]'
                          : 'bg-gradient-to-r from-amber-50 via-stone-50 to-amber-50/70 border-amber-300/90 text-slate-900'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-200/80 px-2 py-0.5 rounded-md">
                            📍 Localidade Bíblica
                          </span>
                          {selectedAtlasPointPreview.ancient_name && (
                            <span className="text-xs opacity-75 font-medium">
                              ({selectedAtlasPointPreview.ancient_name})
                            </span>
                          )}
                        </div>
                        <h4 className="font-serif-bible text-xl font-bold">
                          {selectedAtlasPointPreview.name}
                        </h4>
                        <p className="text-xs sm:text-sm opacity-90 leading-relaxed max-w-2xl">
                          {selectedAtlasPointPreview.description}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {onOpenAtlasPoint && (
                          <button
                            type="button"
                            onClick={() => onOpenAtlasPoint(selectedAtlasPointPreview)}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-700 hover:bg-amber-800 text-white text-xs font-bold shadow-sm transition-all cursor-pointer"
                          >
                            <Compass className="w-4 h-4" />
                            <span>Abrir no Atlas Bíblico</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => setSelectedAtlasPointPreview(null)}
                          className="px-2.5 py-2 rounded-xl text-xs font-semibold opacity-70 hover:opacity-100 cursor-pointer"
                        >
                          Fechar
                        </button>
                      </div>
                    </div>
                  )}

                  {/* BLOCO INICIAL DE DESTAQUE EBD / CPAD: TEXTO ÁUREO, VERDADE PRÁTICA E LEITURA BASE (Paleta Âmbar/Dourado Unificada) */}
                  {parsedCurrentLesson && parsedCurrentLesson.isEbdFormat && (
                    <div className="space-y-3.5">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {parsedCurrentLesson.textoAureo && (
                          <div
                            className={`p-5 rounded-2xl border space-y-2 shadow-2xs ${
                              isDark
                                ? 'bg-amber-950/25 border-amber-500/35 text-amber-50'
                                : isSepia
                                ? 'bg-[#FAF5EB] border-[#C8A66B] text-[#2C2013]'
                                : 'bg-amber-50/65 border-amber-200/90 text-slate-900'
                            }`}
                          >
                            <div
                              className={`flex items-center gap-2 text-xs font-bold uppercase tracking-widest ${
                                isDark
                                  ? 'text-amber-300'
                                  : isSepia
                                  ? 'text-[#7A561E]'
                                  : 'text-amber-800'
                              }`}
                            >
                              <Sparkles className="w-4 h-4 shrink-0" />
                              <span>Texto Áureo</span>
                            </div>
                            <p className="font-serif-bible text-base italic leading-relaxed">
                              {renderInlineFormatting(parsedCurrentLesson.textoAureo, 'ta')}
                            </p>
                          </div>
                        )}

                        {parsedCurrentLesson.verdadePratica && (
                          <div
                            className={`p-5 rounded-2xl border space-y-2 shadow-2xs ${
                              isDark
                                ? 'bg-slate-900/80 border-amber-500/30 text-slate-100'
                                : isSepia
                                ? 'bg-[#F3E9D8] border-[#C8A66B] text-[#2C2013]'
                                : 'bg-[#FAF8F5] border-amber-200/90 text-slate-900'
                            }`}
                          >
                            <div
                              className={`flex items-center gap-2 text-xs font-bold uppercase tracking-widest ${
                                isDark
                                  ? 'text-amber-300'
                                  : isSepia
                                  ? 'text-[#7A561E]'
                                  : 'text-amber-800'
                              }`}
                            >
                              <CheckCircle2 className="w-4 h-4 shrink-0" />
                              <span>Verdade Prática</span>
                            </div>
                            <p className="font-serif-bible text-base leading-relaxed font-medium">
                              {renderInlineFormatting(parsedCurrentLesson.verdadePratica, 'vp')}
                            </p>
                          </div>
                        )}
                      </div>

                      {parsedCurrentLesson.leituraBase && (
                        <div
                          className={`px-5 py-3 rounded-2xl border flex flex-wrap items-center justify-between gap-2 ${
                            isDark
                              ? 'bg-slate-900/90 border-slate-800 text-slate-200'
                              : isSepia
                              ? 'bg-[#EFE4CE]/70 border-[#D4C3A3] text-[#3B2E1E]'
                              : 'bg-amber-50/40 border-amber-200/80 text-slate-800'
                          }`}
                        >
                          <div className="flex items-center gap-2 text-xs sm:text-sm">
                            <BookOpen
                              className={`w-4 h-4 shrink-0 ${
                                isDark
                                  ? 'text-amber-400'
                                  : isSepia
                                  ? 'text-[#8B6528]'
                                  : 'text-amber-700'
                              }`}
                            />
                            <span className="font-bold uppercase tracking-wider text-xs opacity-80">
                              Leitura Bíblica Base:
                            </span>
                            <span className="font-semibold">
                              {parsedCurrentLesson.leituraBase}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Corpo de Leitura Longa: tipografia uniforme e confortável (text-base / 16-17px) */}
                  <article
                    className={`space-y-4 font-serif-bible text-base sm:text-[17px] leading-relaxed ${
                      isDark
                        ? 'text-slate-200'
                        : isSepia
                        ? 'text-[#2C2013]'
                        : 'text-slate-800'
                    }`}
                  >
                    {parsedCurrentLesson ? (
                      <>
                        {!parsedCurrentLesson.isEbdFormat &&
                          currentModule.exegetical_content
                            .split(/\n\n+/)
                            .slice(0, 1)
                            .map((para, idx) => (
                              <p key={`intro-${idx}`} className="leading-relaxed text-pretty">
                                {renderInteractiveParagraph(para, currentModule.atlas_points)}
                              </p>
                            ))}
                        {renderDeepContent(
                          parsedCurrentLesson.bodyContent,
                          currentModule.atlas_points
                        )}
                      </>
                    ) : (
                      currentModule.exegetical_content
                        .split(/\n\n+/)
                        .map((para, idx) => (
                          <p key={idx} className="leading-relaxed text-pretty">
                            {renderInteractiveParagraph(para, currentModule.atlas_points)}
                          </p>
                        ))
                    )}
                  </article>

                  {/* SEÇÃO / GAVETA: VOCABULÁRIO DA LIÇÃO (GLOSSÁRIO) */}
                  {currentGlossary.length > 0 && (
                    <section
                      className={`rounded-2xl border overflow-hidden transition-colors ${
                        isDark
                          ? 'bg-slate-900/80 border-slate-800'
                          : isSepia
                          ? 'bg-[#FAF5EB] border-[#D4C3A3]'
                          : 'bg-amber-50/40 border-amber-200/80'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setIsGlossaryOpen((prev) => !prev)}
                        className="w-full px-6 py-4 flex items-center justify-between gap-3 text-left cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5">
                          <div
                            className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                              isDark
                                ? 'bg-amber-500/20 text-amber-300'
                                : isSepia
                                ? 'bg-[#E9DEC8] text-[#6E4F1D]'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            <Languages className="w-4 h-4" />
                          </div>
                          <div>
                            <span
                              className={`text-xs font-bold uppercase tracking-wider block ${
                                isDark
                                  ? 'text-amber-300'
                                  : isSepia
                                  ? 'text-[#6E4F1D]'
                                  : 'text-amber-900'
                              }`}
                            >
                              Vocabulário da Lição ({currentGlossary.length})
                            </span>
                            <span className="text-xs opacity-75">
                              Palavras-chave explicadas de forma simples com a raiz no idioma original
                            </span>
                          </div>
                        </div>

                        {isGlossaryOpen ? (
                          <ChevronUp className="w-5 h-5 opacity-70 shrink-0" />
                        ) : (
                          <ChevronDown className="w-5 h-5 opacity-70 shrink-0" />
                        )}
                      </button>

                      {isGlossaryOpen && (
                        <div className="px-6 pb-6 pt-1 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                          {currentGlossary.map((item, idx) => (
                            <div
                              key={`${item.term}-${idx}`}
                              className={`p-4 rounded-xl border space-y-2 ${
                                isDark
                                  ? 'bg-slate-950/70 border-slate-800 text-slate-200'
                                  : isSepia
                                  ? 'bg-[#F6EFE2] border-[#DFD1B8] text-[#2C2013]'
                                  : 'bg-white border-amber-200/70 text-slate-800 shadow-2xs'
                              }`}
                            >
                              <div className="flex items-start justify-between gap-2">
                                <h4 className="font-serif-bible font-bold text-base leading-snug">
                                  {item.term}
                                </h4>
                                {item.strong && item.strong !== '—' && (
                                  <span
                                    className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md shrink-0 ${
                                      isDark
                                        ? 'bg-amber-500/20 text-amber-300 border border-amber-400/30'
                                        : isSepia
                                        ? 'bg-[#E9DEC8] text-[#5C4424]'
                                        : 'bg-amber-100 text-amber-900'
                                    }`}
                                  >
                                    {item.strong}
                                  </span>
                                )}
                              </div>

                              {item.original && (
                                <p
                                  className={`font-serif-bible text-sm font-semibold ${
                                    isDark
                                      ? 'text-amber-200'
                                      : isSepia
                                      ? 'text-[#6E4F1D]'
                                      : 'text-amber-800'
                                  }`}
                                >
                                  {item.original}
                                </p>
                              )}

                              <p className="text-xs sm:text-sm leading-relaxed opacity-90">
                                {item.definition}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </section>
                  )}

                  {/* Síntese Teológica & Aplicação Prática clássicas (exibidas nos estudos sem formato EBD integrado) */}
                  {!parsedCurrentLesson?.isEbdFormat && currentModule.theological_synthesis && (
                    <section
                      className={`p-6 rounded-2xl border space-y-2 ${
                        isDark
                          ? 'bg-slate-900/70 border-slate-800 text-slate-200'
                          : isSepia
                          ? 'bg-[#FAF5EB] border-[#DFD1B8] text-[#2C2013]'
                          : 'bg-[#FAF8F5] border-stone-200/90 text-stone-800'
                      }`}
                    >
                      <div
                        className={`flex items-center gap-2 text-xs font-bold uppercase tracking-wider ${
                          isDark
                            ? 'text-amber-300'
                            : isSepia
                            ? 'text-[#8B6528]'
                            : 'text-amber-800'
                        }`}
                      >
                        <ScrollText className="w-4 h-4" />
                        <span>Síntese Teológica & Eco Redentor</span>
                      </div>
                      <p className="font-serif-bible text-base sm:text-lg leading-relaxed whitespace-pre-line">
                        {currentModule.theological_synthesis}
                      </p>
                    </section>
                  )}

                  {!parsedCurrentLesson?.isEbdFormat && currentModule.practical_application && (
                    <section
                      className={`p-6 rounded-2xl border space-y-2 ${
                        isDark
                          ? 'bg-emerald-950/30 border-emerald-800/60 text-emerald-100'
                          : isSepia
                          ? 'bg-[#EBF2E6] border-[#B7CFA8] text-[#1F3318]'
                          : 'bg-emerald-50/60 border-emerald-200/80 text-emerald-950'
                      }`}
                    >
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Aplicação Espiritual para a Jornada</span>
                      </div>
                      <p className="text-sm sm:text-base font-medium leading-relaxed">
                        {currentModule.practical_application}
                      </p>
                    </section>
                  )}

                  {/* QUESTIONÁRIO DE REVISÃO & REFLEXÃO (Paleta Âmbar/Dourado Unificada, imediatamente acima do Caderno Pessoal) */}
                  {parsedCurrentLesson && parsedCurrentLesson.questionsContent && (
                    <section
                      className={`p-6 rounded-2xl border space-y-4 ${
                        isDark
                          ? 'bg-slate-900/85 border-amber-500/30 text-slate-100'
                          : isSepia
                          ? 'bg-[#EFE4CE]/70 border-[#C8B594] text-[#2C2013]'
                          : 'bg-amber-50/45 border-amber-200/90 text-slate-900'
                      }`}
                    >
                      <div
                        className={`flex items-center gap-2 text-xs font-bold uppercase tracking-wider ${
                          isDark
                            ? 'text-amber-300'
                            : isSepia
                            ? 'text-[#7A561E]'
                            : 'text-amber-800'
                        }`}
                      >
                        <GraduationCap className="w-4 h-4 shrink-0" />
                        <span>Questionário de Revisão & Reflexão</span>
                      </div>
                      <p className="text-xs sm:text-sm opacity-80">
                        Responda às perguntas abaixo no seu Caderno de Anotações Pessoal logo a seguir:
                      </p>
                      <div className="font-serif-bible text-base leading-relaxed space-y-3">
                        {renderDeepContent(
                          parsedCurrentLesson.questionsContent,
                          currentModule.atlas_points
                        )}
                      </div>
                    </section>
                  )}

                  {/* CADERNO DE ANOTAÇÕES PESSOAL + BOTÃO CONCLUIR ESTE ESTUDO / DIA */}
                  <section
                    className={`p-6 rounded-2xl border space-y-4 ${
                      isDark
                        ? 'bg-slate-900/90 border-slate-700/80'
                        : isSepia
                        ? 'bg-[#FAF5EB] border-[#C8B594]'
                        : 'bg-slate-50/90 border-slate-200'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <NotebookPen
                          className={`w-4 h-4 ${
                            isDark
                              ? 'text-amber-400'
                              : isSepia
                              ? 'text-[#8B6528]'
                              : 'text-amber-700'
                          }`}
                        />
                        <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider">
                          Caderno de Anotações Pessoal
                        </h3>
                      </div>

                      <span className="text-xs font-medium opacity-75">
                        {saveStatus === 'saving'
                          ? 'Salvando automaticamente...'
                          : saveStatus === 'saved'
                          ? '✓ Salvo automaticamente'
                          : 'Suas reflexões ficam salvas neste módulo'}
                      </span>
                    </div>

                    <textarea
                      rows={4}
                      value={draftNote}
                      onChange={(e) => handleNoteChange(e.target.value)}
                      placeholder="Registre aqui o que Deus falou ao seu coração neste estudo, conexões bíblicas, dúvidas ou pedidos de oração..."
                      className={`w-full rounded-xl border p-4 text-sm sm:text-base leading-relaxed resize-y min-h-[120px] focus:outline-none focus:ring-2 transition-colors ${
                        isDark
                          ? 'bg-slate-950 border-slate-800 text-slate-100 placeholder:text-slate-500 focus:ring-amber-500/40'
                          : isSepia
                          ? 'bg-[#FDFBF7] border-[#D4C3A3] text-[#2C2013] placeholder:text-[#8C775B] focus:ring-[#B89B67]'
                          : 'bg-white border-slate-200 text-slate-900 placeholder:text-slate-400 focus:ring-amber-500/40'
                      }`}
                    />

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => setIsFullNotebookOpen(true)}
                        className="text-xs font-bold underline underline-offset-4 opacity-80 hover:opacity-100 cursor-pointer self-start sm:self-auto"
                      >
                        Abrir Meu Caderno Completo desta Jornada ({modules.length} etapas)
                      </button>

                      <button
                        type="button"
                        onClick={handleToggleCompleteModule}
                        className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-bold shadow-sm transition-all cursor-pointer ${
                          isCurrentModuleCompleted
                            ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                            : 'bg-amber-600 hover:bg-amber-700 text-white'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>
                          {isCurrentModuleCompleted
                            ? currentModule.day_label?.startsWith('Lição')
                              ? `${currentModule.day_label} Concluída ✓`
                              : `${currentModule.day_label || 'Estudo'} Concluído ✓`
                            : currentModule.day_label?.startsWith('Lição')
                            ? 'Concluir Esta Lição'
                            : `Concluir Este ${currentModule.day_label ? 'Dia' : 'Estudo'}`}
                        </span>
                      </button>
                    </div>
                  </section>

                  {/* Navegação entre Módulos */}
                  <div
                    className={`pt-6 border-t flex items-center justify-between gap-4 ${
                      isDark
                        ? 'border-slate-800'
                        : isSepia
                        ? 'border-[#DFD1B8]'
                        : 'border-slate-200/80'
                    }`}
                  >
                    <button
                      type="button"
                      disabled={currentModule.module_order <= 1}
                      onClick={() => {
                        setActiveModuleOrder((prev) => Math.max(1, prev - 1));
                        setSelectedAtlasPointPreview(null);
                      }}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-semibold disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer ${
                        isDark
                          ? 'border-slate-700 text-slate-200 hover:bg-slate-800'
                          : isSepia
                          ? 'border-[#C8B594] text-[#2C2013] hover:bg-[#EFE4CE]'
                          : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Módulo Anterior</span>
                    </button>

                    <span className="text-xs opacity-60 font-medium">
                      {currentModule.day_label
                        ? `${currentModule.day_label} (${currentModule.module_order}/${modules.length})`
                        : `Etapa ${currentModule.module_order} de ${modules.length}`}
                    </span>

                    <button
                      type="button"
                      disabled={currentModule.module_order >= modules.length}
                      onClick={() => {
                        setActiveModuleOrder((prev) =>
                          Math.min(modules.length, prev + 1)
                        );
                        setSelectedAtlasPointPreview(null);
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-700 hover:bg-amber-800 text-white text-xs font-bold shadow-xs disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
                    >
                      <span>Próximo Módulo</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </main>
          </div>
        </div>
      )}

      {/* MODAL: VER MEU CADERNO COMPLETO DA JORNADA */}
      {isFullNotebookOpen && activeStudy && (
        <div
          onClick={() => setIsFullNotebookOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-2xl max-h-[88vh] rounded-3xl border shadow-2xl overflow-hidden flex flex-col ${
              isDark
                ? 'bg-slate-900 border-slate-700 text-slate-100'
                : isSepia
                ? 'bg-[#F6EFE2] border-[#C8B594] text-[#2C2013]'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div
              className={`px-6 py-4 border-b flex items-center justify-between gap-3 ${
                isDark
                  ? 'bg-slate-950 border-slate-800'
                  : isSepia
                  ? 'bg-[#EFE4CE] border-[#DFD1B8]'
                  : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-600 dark:text-amber-300 shrink-0">
                  <NotebookPen className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-widest opacity-70 block">
                    Meu Caderno Completo da Jornada
                  </span>
                  <h3 className="font-serif-bible text-lg sm:text-xl font-bold truncate">
                    {activeStudy.title}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsFullNotebookOpen(false)}
                className="p-2 rounded-xl opacity-70 hover:opacity-100 cursor-pointer"
                aria-label="Fechar caderno"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold">
                  Progresso total: {completedCount} de {totalModulesCount} {unitPlural} concluídos
                </span>
                <button
                  type="button"
                  onClick={handleCopyFullNotebook}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-bold transition-all cursor-pointer ${
                    isCopiedNotebook
                      ? 'bg-emerald-600 text-white'
                      : 'bg-amber-600 hover:bg-amber-700 text-white'
                  }`}
                >
                  {isCopiedNotebook ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Caderno Copiado!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copiar Todas as Anotações</span>
                    </>
                  )}
                </button>
              </div>

              <div className="space-y-3">
                {modules.map((mod) => {
                  const noteEntry = notesMap[mod.id];
                  const noteText =
                    mod.id === currentModule?.id
                      ? draftNote.trim()
                      : (noteEntry?.notes ?? mod.user_notes ?? '').trim();
                  const isDone =
                    (noteEntry?.completed ?? mod.user_completed ?? 0) === 1;

                  return (
                    <div
                      key={`nb-${mod.id}`}
                      className={`p-4 rounded-2xl border space-y-2 ${
                        isDark
                          ? 'bg-slate-950/60 border-slate-800'
                          : isSepia
                          ? 'bg-[#FAF5EB] border-[#DFD1B8]'
                          : 'bg-slate-50/80 border-slate-200/80'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold">
                          {mod.day_label
                            ? `${mod.day_label} — ${mod.title}`
                            : `Módulo ${mod.module_order} — ${mod.title}`}
                        </span>
                        <span
                          className={`text-[11px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                            isDone
                              ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-300'
                              : 'opacity-60'
                          }`}
                        >
                          {isDone ? '✓ Concluído' : 'Em aberto'}
                        </span>
                      </div>

                      {noteText ? (
                        <p className="text-sm leading-relaxed whitespace-pre-wrap">
                          {noteText}
                        </p>
                      ) : (
                        <p className="text-xs italic opacity-60">
                          Nenhuma anotação registrada neste módulo ainda.
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
