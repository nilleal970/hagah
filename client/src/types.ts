export interface BibleVersion {
  id: string;
  name: string;
  abbreviation: string;
  type?: 'offline' | 'online';
}

export interface Verse {
  id: number;
  version_id: string;
  book: string;
  chapter: number;
  verse: number;
  text: string;
  has_commentary?: number; // 1 se possui comentário, 0 caso contrário
}

export interface Commentary {
  id: number;
  book: string;
  chapter: number;
  verse: number;
  historical_context: string;
  exegetical_meaning: string;
  practical_application: string;
  created_at: string;
}

export interface UserNote {
  id: number;
  user_identifier: string;
  book: string;
  chapter: number;
  verse: number | null;
  note_text: string;
  created_at: string;
  updated_at: string;
}

export interface ChapterAudioInfo {
  available: boolean;
  audio_url: string;
  duration_seconds: number;
  narrator?: string;
}

export interface DevotionalStep {
  id: string;
  type: 'verse' | 'historical' | 'meaning' | 'application' | 'prayer';
  badge: string;
  reference: string;
  content: string;
  prompt?: string;
  question?: string;
}

export interface DailyDevotional {
  title: string;
  date: string;
  book: string;
  chapter: number;
  verse: number;
  verse_range?: string;
  section_title?: string;
  steps: DevotionalStep[];
}

export interface BibleBookInfo {
  name: string;
  testament: 'Antigo Testamento' | 'Novo Testamento';
  chapters: number;
}

export interface BooksResponse {
  total: number;
  oldTestament: BibleBookInfo[];
  newTestament: BibleBookInfo[];
  all: BibleBookInfo[];
}

export interface StreakStats {
  streak: number;
  completedToday: boolean;
  lastCompletedDate: string | null;
}

export interface CoverageStats {
  totalVerses: number;
  totalCommentaries: number;
  percentage: number;
}

export interface ProfilePreferences {
  purpose: string;
  dailyTime: string;
  studyApproach: string;
  habitTime: string;
  completedAt?: string;
}

export interface BiblicalLocation {
  id: number;
  name: string;
  ancient_name: string | null;
  latitude: number;
  longitude: number;
  era: string;
  description: string;
  key_verses: string[];
}

export interface BiblicalRouteStop {
  name: string;
  lat: number;
  lng: number;
  order: number;
}

export interface BiblicalRoute {
  id: number;
  title: string;
  biblical_character: string;
  description: string;
  era: string;
  color: string;
  coordinates: [number, number][];
  stops?: BiblicalRouteStop[];
}

export interface CrossReference {
  id: number;
  source_book: string;
  source_chapter: number;
  source_verse: number;
  target_book: string;
  target_chapter: number;
  target_verse: number;
  connection_type: 'cumprimento_profetico' | 'tipo_sombra' | 'citacao_direta' | 'eco_teologico';
  title: string;
  explanation: string;
}

export interface User {
  id: number | 'guest';
  name: string;
  email: string;
  profile_preferences?: ProfilePreferences | null;
}

export interface CounselingStudy {
  id: number;
  book: string;
  chapter: number;
  theme: string;
  category: string;
  pain_diagnosis: string;
  biblical_counsel: string;
  pastoral_steps: string[];
  guided_prayer: string;
}

export interface CounselingVerseNote {
  id: number;
  book: string;
  chapter: number;
  verse: number;
  title: string | null;
  note: string;
  practical_application: string | null;
}

export interface BookExpositionSection {
  id: number;
  book: string;
  chapter: number;
  section_order: number;
  section_title: string;
  verse_range: string;
  biblical_text: string | null;
  exposition: string;
  life_application: string;
}

export interface DashboardStats {
  streak: number;
  completedToday: boolean;
  chaptersRead: number;
  journalNotesCount: number;
  audioListenedCount: number;
  lastReading: {
    book: string;
    chapter: number;
  };
}

export type AppTheme = 'blue' | 'green' | 'purple' | 'dark';
export type FontSizeSetting = 'normal' | 'large' | 'extra';

export interface ThematicAtlasPoint {
  name: string;
  ancient_name?: string;
  lat: number;
  lng: number;
  era: string;
  description: string;
  key_verses?: string[];
}

export interface ThematicGlossaryEntry {
  term: string;
  original?: string;
  strong?: string;
  definition: string;
}

export interface UserStudyNote {
  module_id: number;
  notes: string;
  completed: number;
  updated_at?: string | null;
}

export interface ThematicModule {
  id: number;
  study_id: number;
  module_order: number;
  title: string;
  subtitle: string | null;
  biblical_references: string[];
  exegetical_content: string;
  theological_synthesis: string | null;
  practical_application: string | null;
  atlas_points: ThematicAtlasPoint[];
  deep_content?: string | null;
  glossary_json?: string | null;
  glossary?: ThematicGlossaryEntry[];
  day_label?: string | null;
  estimated_days?: string | null;
  user_notes?: string;
  user_completed?: number;
  user_updated_at?: string | null;
}

export interface ThematicStudy {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  era: string;
  description: string;
  cover_badge?: string | null;
  estimated_time?: string | null;
  key_books: string[];
  is_featured?: number;
  modules_count?: number;
  completed_modules_count?: number;
  modules?: ThematicModule[];
}

export interface LexiconEntry {
  strong: string;
  word: string;
  transliteration: string;
  meaning: string;
  language: 'Hebrew' | 'Greek';
}
