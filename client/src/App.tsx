import { useState, useEffect } from 'react';
import { Header } from './Header';
import { Sidebar } from './components/Sidebar';
import { BottomNav } from './components/BottomNav';
import { BibleReader, type ReaderTheme } from './BibleReader';
import { CommentaryPanel, type CommentaryTab } from './CommentaryPanel';
import { BookSelectorModal } from './BookSelectorModal';
import { AdminModal } from './AdminModal';
import { JournalModal } from './JournalModal';
import { AudioPlayer } from './AudioPlayer';
import { DuomoDevotional } from './DuomoDevotional';
import { Dashboard } from './pages/Dashboard';
import { SettingsPage } from './pages/SettingsPage';
import { AuthPage } from './pages/AuthPage';
import { OnboardingModal } from './components/OnboardingModal';
import { AtlasModal } from './components/AtlasModal';
import { ConnectionDetailModal } from './components/ConnectionsView';
import { CounselingView } from './components/CounselingView';
import { BookExpositionView } from './components/BookExpositionView';
import { ThematicStudies } from './components/ThematicStudies';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { SupportModal } from './components/SupportModal';
import type {
  BibleVersion,
  Verse,
  Commentary,
  BooksResponse,
  CoverageStats,
  UserNote,
  ChapterAudioInfo,
  DailyDevotional,
  User,
  DashboardStats,
  AppTheme,
  FontSizeSetting,
  ProfilePreferences,
  CrossReference,
  ThematicAtlasPoint,
} from './types';

export default function App() {
  // Estado de Autenticação & Usuário
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('hagah_user');
    const savedLocalName = localStorage.getItem('hagah_user_name') || '';
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.name && parsed.name !== 'Visitante') {
          localStorage.setItem('hagah_user_name', parsed.name);
        }
        return parsed;
      } catch {}
    }
    return { id: 'guest', name: savedLocalName, email: 'guest@hagah.local' };
  });

  const [currentView, setCurrentView] = useState<'dashboard' | 'devotional' | 'reader' | 'exposition' | 'thematic-studies' | 'counseling' | 'settings'>('dashboard');
  const [isOnboardingOpen, setIsOnboardingOpen] = useState<boolean>(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [isSupportModalOpen, setIsSupportModalOpen] = useState<boolean>(false);

  // Configurações & Personalização
  const [fontSize, setFontSize] = useState<FontSizeSetting>(() => {
    return (localStorage.getItem('hagah_font_size') as FontSizeSetting) || 'normal';
  });

  // Ergonomia & Experiência Visual da Leitura Bíblica (Etapa 1)
  const [readerTheme, setReaderTheme] = useState<ReaderTheme>(() => {
    try {
      const saved = localStorage.getItem('hagah_reader_theme');
      if (saved === 'light' || saved === 'sepia' || saved === 'dark') {
        return saved;
      }
    } catch {}
    return 'light';
  });
  const [isFocusMode, setIsFocusMode] = useState<boolean>(false);

  // Helper para ler última leitura salva no localStorage
  const getSavedLastReading = (): { book: string; chapter: number; version?: string } | null => {
    try {
      const raw = localStorage.getItem('hagah_last_reading');
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (
        parsed &&
        typeof parsed.book === 'string' &&
        parsed.book.trim().length > 0 &&
        typeof parsed.chapter === 'number' &&
        parsed.chapter >= 1
      ) {
        return {
          book: parsed.book,
          chapter: parsed.chapter,
          version: typeof parsed.version === 'string' ? parsed.version : undefined,
        };
      }
    } catch {}
    return null;
  };

  // Bíblia e Passagem (1º localStorage `hagah_last_reading`, 2º Devocional Diário ou padrão canônico Gênesis 1)
  const [versions, setVersions] = useState<BibleVersion[]>([]);
  const [selectedVersion, setSelectedVersion] = useState<string>(() => {
    return getSavedLastReading()?.version || 'acf';
  });
  const [book, setBook] = useState<string>(() => {
    return getSavedLastReading()?.book || 'Gênesis';
  });
  const [chapter, setChapter] = useState<number>(() => {
    return getSavedLastReading()?.chapter || 1;
  });
  const [isReadingInitialized, setIsReadingInitialized] = useState<boolean>(() => {
    return getSavedLastReading() !== null;
  });

  const [booksData, setBooksData] = useState<BooksResponse>({
    total: 0,
    oldTestament: [],
    newTestament: [],
    all: [],
  });

  const [verses, setVerses] = useState<Verse[]>([]);
  const [selectedVerse, setSelectedVerse] = useState<number | null>(null);
  const [commentary, setCommentary] = useState<Commentary | null>(null);
  const [chapterNotes, setChapterNotes] = useState<UserNote[]>([]);
  const [audioInfo, setAudioInfo] = useState<ChapterAudioInfo | null>(null);
  const [isAudioPlayerOpen, setIsAudioPlayerOpen] = useState<boolean>(false);

  // Microdevocional do Dia
  const [dailyDevotional, setDailyDevotional] = useState<DailyDevotional | null>(null);
  const [isDevotionalLoading, setIsDevotionalLoading] = useState<boolean>(true);

  // Estatísticas & Dashboard
  const [dashboardStats, setDashboardStats] = useState<DashboardStats>(() => {
    const saved = getSavedLastReading();
    return {
      streak: 0,
      completedToday: false,
      chaptersRead: 0,
      journalNotesCount: 0,
      audioListenedCount: 1,
      lastReading: {
        book: saved?.book || 'Gênesis',
        chapter: saved?.chapter || 1,
      },
    };
  });

  const [coverageStats, setCoverageStats] = useState<CoverageStats | null>(null);
  const [isCuratorMode, setIsCuratorMode] = useState<boolean>(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState<boolean>(false);
  const [isJournalModalOpen, setIsJournalModalOpen] = useState<boolean>(false);
  const [isAtlasModalOpen, setIsAtlasModalOpen] = useState<boolean>(false);
  const [atlasInitialPoint, setAtlasInitialPoint] = useState<ThematicAtlasPoint | null>(null);
  const [activeConnections, setActiveConnections] = useState<CrossReference[]>([]);
  const [isConnectionDetailOpen, setIsConnectionDetailOpen] = useState<boolean>(false);

  const [isVersesLoading, setIsVersesLoading] = useState<boolean>(true);
  const [isCommentaryLoading, setIsCommentaryLoading] = useState<boolean>(false);
  const [isGeneratingSingle, setIsGeneratingSingle] = useState<boolean>(false);
  const [isCompleting, setIsCompleting] = useState<boolean>(false);
  const [isMobileSheetOpen, setIsMobileSheetOpen] = useState<boolean>(false);
  const [isBookModalOpen, setIsBookModalOpen] = useState<boolean>(false);
  const [isCommentaryDrawerOpen, setIsCommentaryDrawerOpen] = useState<boolean>(false);
  const [commentaryTab, setCommentaryTab] = useState<CommentaryTab>('commentary');
  const [isGlobalSearchOpen, setIsGlobalSearchOpen] = useState<boolean>(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);
  const [selectedThematicTarget, setSelectedThematicTarget] = useState<{
    studyId: number | string;
    moduleOrder: number;
  } | null>(null);

  // Atalho de teclado global Cmd+K / Ctrl+K para abrir a Busca Global Unificada
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsGlobalSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  // Sidebar colapsável em tablets e telas < 1024px (ou alternável manualmente)
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(() => {
    return typeof window !== 'undefined' ? window.innerWidth < 1024 : false;
  });

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setIsSidebarCollapsed(true);
      } else {
        setIsSidebarCollapsed(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Helper para headers autenticados
  const getAuthHeaders = (): Record<string, string> => {
    const token = localStorage.getItem('hagah_token');
    const headers: Record<string, string> = {};
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    } else {
      headers['x-user-id'] = 'guest';
    }
    return headers;
  };

  // 1. Carregar versões, catálogo dos livros, devocional diário e streak
  useEffect(() => {
    // Validar token no backend se existir
    const token = localStorage.getItem('hagah_token');
    if (token) {
      fetch('/api/auth/me', { headers: { Authorization: `Bearer ${token}` } })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (data?.user) {
            setUser(data.user);
            localStorage.setItem('hagah_user', JSON.stringify(data.user));
          } else {
            localStorage.removeItem('hagah_token');
            setUser({ id: 'guest', name: 'Visitante', email: 'guest@hagah.local' });
          }
        })
        .catch(() => {
          setUser({ id: 'guest', name: 'Visitante', email: 'guest@hagah.local' });
        });
    }

    fetch('/api/versions')
      .then((res) => (res.ok ? res.json() : []))
      .then((data: BibleVersion[]) => {
        setVersions(data);
        if (data.length > 0 && !data.some((v) => v.id === selectedVersion)) {
          setSelectedVersion(data[0].id);
        }
      })
      .catch((err) => console.error('Erro ao buscar versões:', err));

    fetch('/api/bible/books')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: BooksResponse | null) => {
        if (data) setBooksData(data);
      })
      .catch((err) => console.error('Erro ao buscar livros bíblicos:', err));

    fetchDailyDevotional();
    fetchDashboardStats();
    fetchCoverage();
  }, []);

  const fetchDailyDevotional = () => {
    setIsDevotionalLoading(true);
    fetch('/api/devotional/today')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: any) => {
        if (!data) {
          setDailyDevotional(null);
          setIsReadingInitialized(true);
          setIsDevotionalLoading(false);
          return;
        }

        // Se não houver `hagah_last_reading` salvo no localStorage, usa o livro/capítulo do devocional diário ativo
        if (!getSavedLastReading() && data.book && data.chapter) {
          setBook(String(data.book));
          setChapter(Number(data.chapter) || 1);
        }
        setIsReadingInitialized(true);

        if (data.section_title || data.exposition) {
          const firstVerse = data.verse_range
            ? parseInt(String(data.verse_range).split('-')[0], 10) || 1
            : 1;
          const refLabel = data.verse_range
            ? `${data.book} ${data.chapter}:${data.verse_range}`
            : `${data.book} ${data.chapter}`;

          const expositionText = String(data.exposition || '').trim();
          const sentences = expositionText
            .split(/(?<=\.)\s+/)
            .map((s) => s.trim())
            .filter(Boolean);

          const contextContent =
            sentences.length > 1
              ? sentences[0]
              : `Em ${refLabel}, contemplamos: "${data.section_title}".`;
          const exegesisContent =
            sentences.length > 1
              ? sentences.slice(1).join(' ')
              : expositionText;

          const formattedDate = new Date().toLocaleDateString('pt-BR', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
          });

          const mappedDevotional: DailyDevotional = {
            title: data.section_title || `${data.book} ${data.chapter}`,
            date: formattedDate,
            book: data.book,
            chapter: data.chapter,
            verse: firstVerse,
            verse_range: data.verse_range,
            section_title: data.section_title,
            steps: [
              {
                id: 'scripture',
                type: 'verse',
                badge: 'Palavra Viva',
                reference: refLabel,
                content: data.biblical_text || '',
                prompt: 'Respire fundo e medite no movimento bíblico desta passagem.',
              },
              {
                id: 'context',
                type: 'historical',
                badge: 'Origem & Contexto',
                reference: data.section_title || 'O Cenário Bíblico',
                content: contextContent,
                prompt: 'Compreender o tema central ilumina a mensagem original do autor inspirado.',
              },
              {
                id: 'exegesis',
                type: 'meaning',
                badge: 'Significado Profundo',
                reference: 'Exposição Teológica',
                content: exegesisContent,
                prompt: 'A exposição teológica revela o propósito redentor e o cuidado de Deus.',
              },
              {
                id: 'reflection',
                type: 'application',
                badge: 'Reflexão & Diário',
                reference: 'Aplicação Pessoal',
                content: data.life_application || '',
                question: `Como esta verdade de ${data.book} ${data.chapter} transforma suas atitudes e decisões hoje?`,
              },
              {
                id: 'prayer',
                type: 'prayer',
                badge: 'Oração de Entrega',
                reference: 'Momento com Deus',
                content: `Senhor, obrigado pela Tua Palavra em ${refLabel}. Grava em meu coração o ensinamento sobre "${data.section_title}" e conduze meus passos na prática desta verdade hoje. Amém.`,
                prompt: 'Faça desta oração o compromisso do seu coração para hoje.',
              },
            ],
          };

          setDailyDevotional(mappedDevotional);
        } else {
          setDailyDevotional(data as DailyDevotional);
        }
        setIsDevotionalLoading(false);
      })
      .catch((err) => {
        console.error('Erro ao buscar devocional diário:', err);
        setIsReadingInitialized(true);
        setIsDevotionalLoading(false);
      });
  };

  const fetchDashboardStats = () => {
    fetch('/api/user/dashboard-stats', { headers: getAuthHeaders() })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: DashboardStats | null) => {
        if (data) setDashboardStats(data);
      })
      .catch((err) => console.error('Erro ao buscar stats da dashboard:', err));
  };

  const fetchCoverage = () => {
    fetch('/api/admin/coverage')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: CoverageStats | null) => {
        if (data) setCoverageStats(data);
      })
      .catch((err) => console.error('Erro ao buscar cobertura:', err));
  };

  // 2. Carregar notas do capítulo
  const fetchNotes = () => {
    fetch(`/api/notes/${encodeURIComponent(book)}/${chapter}`, { headers: getAuthHeaders() })
      .then((res) => (res.ok ? res.json() : []))
      .then((data: UserNote[]) => setChapterNotes(data))
      .catch((err) => console.error('Erro ao buscar anotações:', err));
  };

  // 3. Carregar áudio do capítulo atual
  const fetchAudio = () => {
    fetch(`/api/audio/${selectedVersion}/${encodeURIComponent(book)}/${chapter}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: ChapterAudioInfo | null) => {
        setAudioInfo(data);
      })
      .catch(() => setAudioInfo(null));
  };

  // 4. Carregar versículos da passagem atual
  const fetchVerses = () => {
    setIsVersesLoading(true);
    fetch(`/api/verses/${selectedVersion}/${encodeURIComponent(book)}/${chapter}`)
      .then((res) => (res.ok ? res.json() : []))
      .then((data: Verse[]) => {
        setVerses(data);
        setIsVersesLoading(false);
      })
      .catch((err) => {
        console.error('Erro ao buscar versículos:', err);
        setIsVersesLoading(false);
      });
  };

  useEffect(() => {
    if (isReadingInitialized) {
      try {
        localStorage.setItem(
          'hagah_last_reading',
          JSON.stringify({ book, chapter, version: selectedVersion })
        );
      } catch (err) {
        console.error('Erro ao salvar hagah_last_reading:', err);
      }
    }
    setSelectedVerse(null);
    setIsCommentaryDrawerOpen(false);
    setCommentary(null);
    setActiveConnections([]);
    fetchVerses();
    fetchNotes();
    fetchAudio();
  }, [selectedVersion, book, chapter, isReadingInitialized]);

  // 5. Carregar comentário e conexões cruzadas do versículo selecionado
  const handleSelectVerse = (verseNum: number) => {
    setSelectedVerse(verseNum);
    setIsCommentaryDrawerOpen(true);
    setIsMobileSheetOpen(true);
    setIsCommentaryLoading(true);

    // Buscar Comentário
    fetch(`/api/commentary/${encodeURIComponent(book)}/${chapter}/${verseNum}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: Commentary | null) => {
        setCommentary(data);
        setIsCommentaryLoading(false);
      })
      .catch(() => {
        setCommentary(null);
        setIsCommentaryLoading(false);
      });

    // Buscar Conexões Cruzadas Canônicas
    fetch(`/api/connections?book=${encodeURIComponent(book)}&chapter=${chapter}&verse=${verseNum}`)
      .then((res) => (res.ok ? res.json() : []))
      .then((conns: CrossReference[]) => {
        setActiveConnections(conns);
      })
      .catch((err) => {
        console.error('Erro ao buscar conexões:', err);
        setActiveConnections([]);
      });
  };

  // 6. Salvar nota pessoal (usado tanto no leitor quanto no devocional)
  const handleSaveNote = async (
    b: string,
    c: number,
    v: number | null,
    text: string
  ) => {
    try {
      const res = await fetch('/api/notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
        body: JSON.stringify({ book: b, chapter: c, verse: v, note_text: text }),
      });

      if (res.ok) {
        fetchNotes();
        fetchDashboardStats();
      }
    } catch (err) {
      console.error('Erro ao salvar nota:', err);
    }
  };

  // 7. Excluir nota pessoal
  const handleDeleteNote = async (id: number) => {
    try {
      const res = await fetch(`/api/notes/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
      });
      if (res.ok) {
        setChapterNotes((prev) => prev.filter((n) => n.id !== id));
        fetchDashboardStats();
      }
    } catch (err) {
      console.error('Erro ao excluir nota:', err);
    }
  };

  // 8. Gerar comentário individual com IA
  const handleGenerateSingle = async (b: string, c: number, v: number) => {
    setIsGeneratingSingle(true);
    try {
      const res = await fetch('/api/commentary/generate-single', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ book: b, chapter: c, verse: v }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.commentary) {
          setCommentary(data.commentary);
          fetchVerses();
          fetchCoverage();
        }
      } else {
        const errData = await res.json();
        alert(`Erro: ${errData.error || 'Falha na geração'}`);
      }
    } catch (err) {
      alert('Erro de conexão ao gerar comentário.');
    } finally {
      setIsGeneratingSingle(false);
    }
  };

  // 9. Concluir leitura / devocional e avançar streak
  const handleCompleteHabit = async (targetBook = book, targetChapter = chapter) => {
    if (dashboardStats.completedToday || isCompleting) return;

    setIsCompleting(true);
    try {
      const res = await fetch('/api/habits/complete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
        body: JSON.stringify({ book: targetBook, chapter: targetChapter }),
      });

      if (res.ok) {
        const data = await res.json();
        setDashboardStats((prev) => ({
          ...prev,
          streak: data.streak,
          completedToday: true,
          chaptersRead: prev.chaptersRead + 1,
        }));
      }
    } catch (err) {
      console.error('Erro ao registrar hábito:', err);
    } finally {
      setIsCompleting(false);
    }
  };

  // Navegação de capítulos
  const currentBookInfo = booksData.all.find(
    (b) => b.name.toLowerCase() === book.toLowerCase()
  );
  const totalChapters = currentBookInfo ? currentBookInfo.chapters : 150;

  const handlePrevChapter = () => {
    if (chapter > 1) {
      setChapter((prev) => prev - 1);
    }
  };

  const handleNextChapter = () => {
    if (chapter < totalChapters) {
      setChapter((prev) => prev + 1);
    }
  };

  const handleSelectFontSize = (size: FontSizeSetting) => {
    setFontSize(size);
    localStorage.setItem('hagah_font_size', size);
  };

  // Logout / Alternância de Conta
  const handleLogout = () => {
    localStorage.removeItem('hagah_token');
    localStorage.removeItem('hagah_user');
    const savedLocalName = localStorage.getItem('hagah_user_name') || '';
    setUser({ id: 'guest', name: savedLocalName, email: 'guest@hagah.local' });
    setIsAuthModalOpen(true);
  };

  // Exportar notas em JSON
  const handleExportNotes = async () => {
    try {
      const res = await fetch('/api/notes/export', { headers: getAuthHeaders() });
      if (!res.ok) throw new Error('Falha ao exportar.');
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'hagah-caderno-espiritual.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (err) {
      alert('Erro ao exportar notas do diário.');
    }
  };

  const activeVerseData = verses.find((v) => v.verse === selectedVerse) || null;

  // Se o modal de Auth estiver forçado
  if (isAuthModalOpen) {
    return (
      <AuthPage
        onLoginSuccess={(loggedUser, _token) => {
          if (loggedUser.name && loggedUser.name !== 'Visitante') {
            localStorage.setItem('hagah_user_name', loggedUser.name);
          }
          setUser(loggedUser);
          setIsAuthModalOpen(false);
          fetchDashboardStats();
          fetchNotes();
          // Se for recém-cadastrado e sem preferências, abre onboarding
          if (!loggedUser.profile_preferences) {
            setIsOnboardingOpen(true);
          }
        }}
        onExploreAsGuest={() => {
          const savedLocalName = localStorage.getItem('hagah_user_name') || '';
          setUser({ id: 'guest', name: savedLocalName, email: 'guest@hagah.local' });
          setIsAuthModalOpen(false);
          fetchDashboardStats();
          fetchNotes();
        }}
      />
    );
  }

  const isReaderFocusActive = currentView === 'reader' && isFocusMode;

  return (
    <div
      className={`min-h-screen flex flex-col md:flex-row antialiased transition-colors duration-300 ${
        currentView === 'reader' && readerTheme === 'dark'
          ? 'bg-slate-950 text-slate-100'
          : currentView === 'reader' && readerTheme === 'sepia'
          ? 'bg-[#EFE6D5] text-[#3B2E1E]'
          : 'bg-slate-50 text-slate-900'
      }`}
    >
      {/* 1. Sidebar Fixa no Desktop / Colapsável em Tablets (< 1024px) - Oculta no Modo Foco */}
      {!isReaderFocusActive && (
        <Sidebar
          currentView={currentView}
          onNavigate={(view) => {
            if (view === 'journal') {
              setIsJournalModalOpen(true);
            } else {
              setCurrentView(view);
            }
          }}
          user={user}
          onLogout={handleLogout}
          streak={dashboardStats.streak}
          completedToday={dashboardStats.completedToday}
          onOpenAtlas={() => setIsAtlasModalOpen(true)}
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={() => setIsSidebarCollapsed((prev) => !prev)}
          isMobileOpen={isMobileSidebarOpen}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
          onOpenSupport={() => setIsSupportModalOpen(true)}
        />
      )}

      {/* 2. Conteúdo Central (com margem lateral dinâmica conforme estado da Sidebar e Modo Foco) */}
      <div
        className={`flex-1 flex flex-col ${
          isReaderFocusActive
            ? 'md:pl-0 pb-0'
            : `${isSidebarCollapsed ? 'md:pl-20' : 'md:pl-64'} pb-16 md:pb-0`
        } min-w-0 transition-all duration-300`}
      >
        {/* Header Superior Responsivo - Oculto no Modo Foco */}
        {!isReaderFocusActive && (
          <Header
            versions={versions}
            selectedVersion={selectedVersion}
            onSelectVersion={setSelectedVersion}
            book={book}
            chapter={chapter}
            onOpenBookSelector={() => setIsBookModalOpen(true)}
            onOpenJournal={() => setIsJournalModalOpen(true)}
            onToggleAudio={() => setIsAudioPlayerOpen((prev) => !prev)}
            isAudioOpen={isAudioPlayerOpen}
            streak={dashboardStats.streak}
            completedToday={dashboardStats.completedToday}
            currentView={currentView}
            onNavigate={(view) => {
              if (view === 'journal') setIsJournalModalOpen(true);
              else setCurrentView(view);
            }}
            user={user}
            onOpenAtlas={() => setIsAtlasModalOpen(true)}
            onOpenSearch={() => setIsGlobalSearchOpen(true)}
            onOpenMobileMenu={() => setIsMobileSidebarOpen(true)}
            onOpenAuth={() => setIsAuthModalOpen(true)}
          />
        )}

        {/* ÁREA DE VISUALIZAÇÃO PRINCIPAL */}
        <div
          className={`flex-1 w-full mx-auto transition-all duration-300 ${
            isReaderFocusActive
              ? 'p-0 sm:p-3 max-w-5xl'
              : 'p-4 sm:p-6 lg:p-8 max-w-7xl'
          }`}
        >
          {/* VISÃO: DASHBOARD */}
          {currentView === 'dashboard' && (
            <Dashboard
              user={user}
              stats={dashboardStats}
              dailyDevotional={dailyDevotional}
              onStartDevotional={() => setCurrentView('devotional')}
              onContinueReading={(b, c) => {
                setBook(b);
                setChapter(c);
                setCurrentView('reader');
              }}
              onSelectTrack={(b, c) => {
                setBook(b);
                setChapter(c);
                setCurrentView('reader');
              }}
              onOpenJournal={() => setIsJournalModalOpen(true)}
              onOpenExposition={() => setCurrentView('exposition')}
            />
          )}

          {/* VISÃO: DEVOCIONAL HAGAH */}
          {currentView === 'devotional' && (
            <main className="flex-1 flex flex-col justify-center">
              <DuomoDevotional
                devotional={dailyDevotional}
                isLoading={isDevotionalLoading}
                onSaveNote={handleSaveNote}
                onCompleteDay={(b, c) => handleCompleteHabit(b, c)}
                completedToday={dashboardStats.completedToday}
                streak={dashboardStats.streak}
                onNavigateToReader={(b, c, v) => {
                  setBook(b);
                  setChapter(c);
                  if (v) setSelectedVerse(v);
                  setCurrentView('reader');
                }}
              />
            </main>
          )}

          {/* VISÃO: LEITOR BÍBLICO (COM GAVETA DESLIZANTE FLUTUANTE DE COMENTÁRIO & CADERNO) */}
          {currentView === 'reader' && (
            <div
              className={`relative overflow-hidden flex flex-col w-full transition-colors duration-300 ${
                isReaderFocusActive
                  ? 'h-screen sm:h-[calc(100vh-1.5rem)] sm:rounded-3xl border shadow-md'
                  : 'h-[calc(100vh-140px)] rounded-3xl border shadow-sm'
              } ${
                readerTheme === 'dark'
                  ? 'bg-[#0F172A] border-slate-800'
                  : readerTheme === 'sepia'
                  ? 'bg-[#F6EFE2] border-[#DFD1B8]'
                  : 'bg-white border-slate-200/80'
              }`}
            >
              {/* Painel Principal: Texto Bíblico (sempre ocupa 100% da largura disponível sem ser espremido) */}
              <main className="flex-1 overflow-y-auto w-full min-w-0">
                <BibleReader
                  verses={verses}
                  selectedVerse={selectedVerse}
                  onSelectVerse={handleSelectVerse}
                  onCloseVerse={() => {
                    setSelectedVerse(null);
                    setIsCommentaryDrawerOpen(false);
                    setIsMobileSheetOpen(false);
                  }}
                  onOpenCommentary={() => {
                    if (isCommentaryDrawerOpen && commentaryTab === 'commentary') {
                      setIsCommentaryDrawerOpen(false);
                    } else {
                      setCommentaryTab('commentary');
                      setIsCommentaryDrawerOpen(true);
                    }
                    setIsMobileSheetOpen(false);
                  }}
                  onOpenLexicon={() => {
                    if (isCommentaryDrawerOpen && commentaryTab === 'lexicon') {
                      setIsCommentaryDrawerOpen(false);
                    } else {
                      setCommentaryTab('lexicon');
                      setIsCommentaryDrawerOpen(true);
                    }
                    setIsMobileSheetOpen(false);
                  }}
                  isCommentaryOpen={Boolean(selectedVerse && isCommentaryDrawerOpen)}
                  isLoading={isVersesLoading}
                  book={book}
                  chapter={chapter}
                  onPrevChapter={handlePrevChapter}
                  onNextChapter={handleNextChapter}
                  hasPrev={chapter > 1}
                  hasNext={chapter < totalChapters}
                  onCompleteReading={() => handleCompleteHabit()}
                  completedToday={dashboardStats.completedToday}
                  isCompleting={isCompleting}
                  onOpenAdmin={() => setIsAdminModalOpen(true)}
                  isCuratorMode={isCuratorMode}
                  fontSize={fontSize}
                  readerTheme={readerTheme}
                  onChangeReaderTheme={setReaderTheme}
                  isFocusMode={isFocusMode}
                  onToggleFocusMode={() => setIsFocusMode((prev) => !prev)}
                  onOpenBookSelector={() => setIsBookModalOpen(true)}
                  versions={versions}
                  selectedVersion={selectedVersion}
                  onSelectVersion={setSelectedVersion}
                  onOpenCounselingStudy={(_b, _c) => {
                    setCurrentView('counseling');
                  }}
                  user={user}
                  onOpenAuth={() => setIsAuthModalOpen(true)}
                />
              </main>

              {/* Gaveta / Drawer Deslizante Flutuante: Comentário & Caderno */}
              {selectedVerse !== null && isCommentaryDrawerOpen && (
                <>
                  {/* Fundo Escuro Translúcido Suave (Fecha ao tocar fora) */}
                  <div
                    onClick={() => {
                      setIsCommentaryDrawerOpen(false);
                      setIsMobileSheetOpen(false);
                    }}
                    className="fixed inset-0 z-40 bg-black/15 backdrop-blur-[1px] transition-opacity animate-in fade-in duration-200"
                    aria-hidden="true"
                  />

                  {/* Painel Deslizante Flutuante Direito com Altura Adaptativa */}
                  <aside
                    className={`fixed ${
                      isReaderFocusActive ? 'top-6 sm:top-8' : 'top-20 sm:top-24'
                    } right-6 z-50 w-full max-w-sm h-auto max-h-[85vh] flex flex-col rounded-2xl shadow-2xl overflow-hidden border animate-in slide-in-from-right duration-300 ${
                      readerTheme === 'dark'
                        ? 'border-slate-700 bg-slate-900'
                        : readerTheme === 'sepia'
                        ? 'border-[#D4C3A3] bg-[#F3E9D8]'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <CommentaryPanel
                      commentary={commentary}
                      activeVerseData={activeVerseData}
                      isLoading={isCommentaryLoading}
                      onClose={() => {
                        setIsCommentaryDrawerOpen(false);
                        setIsMobileSheetOpen(false);
                      }}
                      isCuratorMode={isCuratorMode}
                      onUpdateCommentary={(updated) => setCommentary(updated)}
                      onGenerateSingle={handleGenerateSingle}
                      isGeneratingSingle={isGeneratingSingle}
                      notes={chapterNotes}
                      onSaveNote={handleSaveNote}
                      onDeleteNote={handleDeleteNote}
                      connections={activeConnections}
                      onOpenConnections={() => setIsConnectionDetailOpen(true)}
                      readerTheme={readerTheme}
                      initialTab={commentaryTab}
                      onTabChange={setCommentaryTab}
                    />
                  </aside>
                </>
              )}
            </div>
          )}

          {/* VISÃO: ESTUDO EXPOSITIVO CORRIDO (POR SEÇÕES) */}
          {currentView === 'exposition' && (
            <BookExpositionView
              initialBook={book}
              initialChapter={chapter}
              readerTheme={readerTheme}
              onChangeReaderTheme={setReaderTheme}
              onNavigateToReader={(b, c) => {
                setBook(b);
                setChapter(c);
                setSelectedVerse(1);
                setCurrentView('reader');
              }}
            />
          )}

          {/* VISÃO: ESTUDOS BÍBLICOS TEMÁTICOS (JORNADAS & ATLAS EXEGÉTICO) */}
          {currentView === 'thematic-studies' && (
            <ThematicStudies
              initialStudyId={selectedThematicTarget?.studyId ?? null}
              initialModuleOrder={selectedThematicTarget?.moduleOrder ?? null}
              readerTheme={readerTheme}
              onChangeReaderTheme={setReaderTheme}
              onNavigateToReader={(b, c, v) => {
                setBook(b);
                setChapter(c);
                if (v) {
                  setTimeout(() => handleSelectVerse(v), 250);
                } else {
                  setSelectedVerse(1);
                }
                setCurrentView('reader');
              }}
              onOpenAtlasPoint={(pt) => {
                setAtlasInitialPoint(pt);
                setIsAtlasModalOpen(true);
              }}
            />
          )}

          {/* VISÃO: HAGAH CONSELHEIRO (ACONSELHAMENTO BÍBLICO INTEGRADO) */}
          {currentView === 'counseling' && (
            <CounselingView
              onNavigateToReader={(b, c) => {
                setBook(b);
                setChapter(c);
                setSelectedVerse(1);
                setCurrentView('reader');
              }}
            />
          )}

          {/* VISÃO: CONFIGURAÇÕES */}
          {currentView === 'settings' && (
            <SettingsPage
              user={user}
              versions={versions}
              selectedVersion={selectedVersion}
              onSelectVersion={setSelectedVersion}
              fontSize={fontSize}
              onSelectFontSize={handleSelectFontSize}
              onOpenOnboarding={() => setIsOnboardingOpen(true)}
              onLogout={handleLogout}
              onExportNotes={handleExportNotes}
              onOpenSupport={() => setIsSupportModalOpen(true)}
              onUpdateLocalName={(newName) => {
                setUser((prev) =>
                  prev
                    ? { ...prev, name: newName }
                    : { id: 'guest', name: newName, email: 'guest@hagah.local' }
                );
              }}
            />
          )}
        </div>
      </div>

      {/* 3. Bottom Navigation Bar no Mobile - Oculta no Modo Foco */}
      {!isReaderFocusActive && (
        <BottomNav
          currentView={currentView}
          onNavigate={(view) => {
            if (view === 'journal') setIsJournalModalOpen(true);
            else setCurrentView(view);
          }}
          onOpenAtlas={() => setIsAtlasModalOpen(true)}
          onOpenMobileMenu={() => setIsMobileSidebarOpen((prev) => !prev)}
          isMobileMenuOpen={isMobileSidebarOpen}
        />
      )}

      {/* Audio Player Integrado */}
      {isAudioPlayerOpen && (
        <AudioPlayer
          audioInfo={audioInfo}
          book={book}
          chapter={chapter}
          onClose={() => setIsAudioPlayerOpen(false)}
        />
      )}

      {/* Modal Seletor de Livros */}
      <BookSelectorModal
        isOpen={isBookModalOpen}
        onClose={() => setIsBookModalOpen(false)}
        books={{
          oldTestament: booksData.oldTestament,
          newTestament: booksData.newTestament,
        }}
        currentBook={book}
        currentChapter={chapter}
        onSelect={(newBook, newChapter) => {
          setBook(newBook);
          setChapter(newChapter);
        }}
      />

      {/* Modal de Curadoria & Métricas */}
      <AdminModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        coverage={coverageStats}
        isCuratorMode={isCuratorMode}
        onToggleCuratorMode={() => setIsCuratorMode((prev) => !prev)}
      />

      {/* Modal Meu Diário & Caderno Espiritual */}
      <JournalModal
        isOpen={isJournalModalOpen}
        onClose={() => setIsJournalModalOpen(false)}
        onNavigateToPassage={(targetBook, targetChapter, targetVerse) => {
          setBook(targetBook);
          setChapter(targetChapter);
          if (targetVerse) {
            handleSelectVerse(targetVerse);
          }
          setCurrentView('reader');
        }}
        onDeleteNote={handleDeleteNote}
      />

      {/* Modal de Onboarding de Perfil Autoral */}
      <OnboardingModal
        isOpen={isOnboardingOpen}
        onComplete={(prefs: ProfilePreferences) => {
          setIsOnboardingOpen(false);
          if (user) {
            setUser({ ...user, profile_preferences: prefs });
            localStorage.setItem('hagah_user', JSON.stringify({ ...user, profile_preferences: prefs }));
          }
          setCurrentView('dashboard');
        }}
        onSkip={() => {
          setIsOnboardingOpen(false);
          setCurrentView('dashboard');
        }}
      />

      {/* Modal do Atlas Geográfico Bíblico */}
      <AtlasModal
        isOpen={isAtlasModalOpen}
        onClose={() => {
          setIsAtlasModalOpen(false);
          setAtlasInitialPoint(null);
        }}
        initialPoint={atlasInitialPoint}
        onSelectVerseReference={(refStr) => {
          // Exemplo refStr: "Gn 11:31" ou "Ex 19:1"
          const parts = refStr.split(' ');
          if (parts.length >= 2) {
            const bookAbbr = parts[0].toLowerCase();
            const chapVerse = parts[1].split(':');
            const targetChap = parseInt(chapVerse[0], 10);
            const targetVerse = chapVerse[1] ? parseInt(chapVerse[1].split('-')[0], 10) : 1;

            let resolvedBook = book;
            if (bookAbbr.startsWith('gn')) resolvedBook = 'Gênesis';
            else if (bookAbbr.startsWith('ex') || bookAbbr.startsWith('êx')) resolvedBook = 'Êxodo';
            else if (bookAbbr.startsWith('nm')) resolvedBook = 'Números';
            else if (bookAbbr.startsWith('dt')) resolvedBook = 'Deuteronômio';
            else if (bookAbbr.startsWith('sl')) resolvedBook = 'Salmos';
            else if (bookAbbr.startsWith('jo')) resolvedBook = 'João';
            else if (bookAbbr.startsWith('gl')) resolvedBook = 'Gálatas';
            else if (bookAbbr.startsWith('rm')) resolvedBook = 'Romanos';

            setBook(resolvedBook);
            if (!Number.isNaN(targetChap)) {
              setChapter(targetChap);
            }
            if (!Number.isNaN(targetVerse)) {
              setTimeout(() => handleSelectVerse(targetVerse), 300);
            }
            setIsAtlasModalOpen(false);
            setAtlasInitialPoint(null);
            setCurrentView('reader');
          }
        }}
      />

      {/* Modal de Conexões Cruzadas */}
      <ConnectionDetailModal
        isOpen={isConnectionDetailOpen}
        onClose={() => setIsConnectionDetailOpen(false)}
        connections={activeConnections}
        currentBook={book}
        currentChapter={chapter}
        currentVerse={selectedVerse || 1}
        onNavigateToVerse={(targetBook, targetChap, targetV) => {
          setBook(targetBook);
          setChapter(targetChap);
          setTimeout(() => handleSelectVerse(targetV), 300);
          setCurrentView('reader');
        }}
      />

      {/* Modal de Busca Global Unificada (Cmd+K / Ctrl+K) */}
      <GlobalSearchModal
        isOpen={isGlobalSearchOpen}
        onClose={() => setIsGlobalSearchOpen(false)}
        selectedVersion={selectedVersion}
        readerTheme={readerTheme}
        onNavigateToPassage={(targetBook, targetChap, targetVerse) => {
          setBook(targetBook);
          setChapter(targetChap);
          if (targetVerse) {
            setTimeout(() => handleSelectVerse(targetVerse), 250);
          } else {
            setSelectedVerse(null);
          }
          setCurrentView('reader');
        }}
        onSelectAtlasPoint={(pt) => {
          setAtlasInitialPoint(pt);
          setIsAtlasModalOpen(true);
        }}
        onSelectThematicStudy={(studyId, moduleOrder) => {
          setSelectedThematicTarget({
            studyId,
            moduleOrder: moduleOrder || 1,
          });
          setCurrentView('thematic-studies');
        }}
      />

      {/* Modal Apoiar o Hagah */}
      <SupportModal
        isOpen={isSupportModalOpen}
        onClose={() => setIsSupportModalOpen(false)}
        readerTheme={readerTheme}
      />
    </div>
  );
}
