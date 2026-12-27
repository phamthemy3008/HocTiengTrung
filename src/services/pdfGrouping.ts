import { Card, Deck } from '../types';

export interface LessonPdfGroup {
  key: string;
  label: string;
  lessonNumber: number | null;
  cards: Card[];
}

export interface HskPdfGroup {
  key: string;
  title: string;
  subtitle?: string;
  hskLevel: number | null;
  isSystemHsk: boolean;
  totalCards: number;
  accentKey: 'hsk1' | 'hsk2' | 'hsk3' | 'hsk4' | 'custom';
  lessons: LessonPdfGroup[];
}

export interface GroupedVocabResult {
  hskGroups: HskPdfGroup[];
  customGroups: HskPdfGroup[];
  allGroups: HskPdfGroup[];
  totalCards: number;
  totalLessons: number;
}

const HSK_TAG_REGEX = /^HSK\s*(\d+)$/i;
const HSK_TITLE_REGEX = /HSK\s*(\d+)/i;
const LESSON_TAG_REGEX = /^(?:Bài|Bai|Lesson)\s*_?0*(\d+)$/i;

function getHskAccentKey(level: number | null): HskPdfGroup['accentKey'] {
  if (level === 1) return 'hsk1';
  if (level === 2) return 'hsk2';
  if (level === 3) return 'hsk3';
  if (level !== null && level >= 4) return 'hsk4';
  return 'custom';
}

function extractHskLevel(card: Card, deck?: Deck): number | null {
  if (card.tags && card.tags.length > 0) {
    for (const rawTag of card.tags) {
      const m = rawTag.trim().match(HSK_TAG_REGEX);
      if (m) return parseInt(m[1], 10);
    }
  }
  if (deck?.id) {
    const idMatch = deck.id.match(/deck-hsk(\d+)/i);
    if (idMatch) return parseInt(idMatch[1], 10);
  }
  if (deck?.title) {
    const titleMatch = deck.title.match(HSK_TITLE_REGEX);
    if (titleMatch) return parseInt(titleMatch[1], 10);
  }
  return null;
}

function extractLesson(card: Card): { key: string; label: string; lessonNumber: number | null } {
  if (card.tags && card.tags.length > 0) {
    for (const rawTag of card.tags) {
      const trimmed = rawTag.trim();
      const m = trimmed.match(LESSON_TAG_REGEX);
      if (m) {
        const num = parseInt(m[1], 10);
        return {
          key: `lesson-${num}`,
          label: `Bài ${num}`,
          lessonNumber: num,
        };
      }
    }
  }
  return {
    key: 'lesson-other',
    label: 'Từ vựng khác (chưa gắn bài)',
    lessonNumber: null,
  };
}

function extractCardOrder(card: Card): number | null {
  // System card IDs follow patterns like card-hsk1-12 or card-hsk3-8-14
  const m = card.id.match(/(\d+)$/);
  return m ? parseInt(m[1], 10) : null;
}

function sortCardsWithinLesson(cards: Card[]): Card[] {
  return [...cards].sort((a, b) => {
    const orderA = extractCardOrder(a);
    const orderB = extractCardOrder(b);
    const sameSystem = a.userId === 'system' && b.userId === 'system';
    if (sameSystem && orderA !== null && orderB !== null && orderA !== orderB) {
      return orderA - orderB;
    }
    return a.createdAt.localeCompare(b.createdAt);
  });
}

export function groupVocabularyForPdf(
  cards: Card[],
  decks: Deck[],
  includeCustomDecks = true
): GroupedVocabResult {
  const deckMap = new Map<string, Deck>();
  decks.forEach((d) => deckMap.set(d.id, d));

  const groupBuckets = new Map<
    string,
    {
      key: string;
      title: string;
      subtitle?: string;
      hskLevel: number | null;
      isSystemHsk: boolean;
      lessonMap: Map<string, LessonPdfGroup>;
    }
  >();

  for (const card of cards) {
    const deck = deckMap.get(card.deckId);
    const hskLevel = extractHskLevel(card, deck);
    const isSystemHsk = hskLevel !== null;

    if (!isSystemHsk && !includeCustomDecks) {
      continue;
    }

    const groupKey = isSystemHsk ? `hsk-${hskLevel}` : `deck-${card.deckId || 'uncategorized'}`;
    if (!groupBuckets.has(groupKey)) {
      groupBuckets.set(groupKey, {
        key: groupKey,
        title: isSystemHsk ? `HSK ${hskLevel}` : deck?.title || 'Bộ từ vựng khác',
        subtitle: isSystemHsk
          ? deck?.title || `Giáo Trình Chuẩn HSK ${hskLevel}`
          : deck?.description || 'Bộ từ vựng cá nhân',
        hskLevel,
        isSystemHsk,
        lessonMap: new Map<string, LessonPdfGroup>(),
      });
    }

    const bucket = groupBuckets.get(groupKey)!;
    const lessonInfo = extractLesson(card);
    if (!bucket.lessonMap.has(lessonInfo.key)) {
      bucket.lessonMap.set(lessonInfo.key, {
        key: lessonInfo.key,
        label: lessonInfo.label,
        lessonNumber: lessonInfo.lessonNumber,
        cards: [],
      });
    }
    bucket.lessonMap.get(lessonInfo.key)!.cards.push(card);
  }

  const hskGroups: HskPdfGroup[] = [];
  const customGroups: HskPdfGroup[] = [];

  for (const bucket of groupBuckets.values()) {
    const lessons = Array.from(bucket.lessonMap.values())
      .map((lesson) => ({
        ...lesson,
        cards: sortCardsWithinLesson(lesson.cards),
      }))
      .sort((a, b) => {
        if (a.lessonNumber !== null && b.lessonNumber !== null) {
          return a.lessonNumber - b.lessonNumber;
        }
        if (a.lessonNumber !== null) return -1;
        if (b.lessonNumber !== null) return 1;
        return a.label.localeCompare(b.label, 'vi', { numeric: true });
      });

    const totalCards = lessons.reduce((sum, l) => sum + l.cards.length, 0);
    const group: HskPdfGroup = {
      key: bucket.key,
      title: bucket.title,
      subtitle: bucket.subtitle,
      hskLevel: bucket.hskLevel,
      isSystemHsk: bucket.isSystemHsk,
      totalCards,
      accentKey: getHskAccentKey(bucket.hskLevel),
      lessons,
    };

    if (group.isSystemHsk) {
      hskGroups.push(group);
    } else {
      customGroups.push(group);
    }
  }

  hskGroups.sort((a, b) => (a.hskLevel ?? 999) - (b.hskLevel ?? 999));
  customGroups.sort((a, b) => a.title.localeCompare(b.title, 'vi', { numeric: true }));

  const allGroups = [...hskGroups, ...customGroups];
  const totalCards = allGroups.reduce((sum, g) => sum + g.totalCards, 0);
  const totalLessons = allGroups.reduce((sum, g) => sum + g.lessons.length, 0);

  return {
    hskGroups,
    customGroups,
    allGroups,
    totalCards,
    totalLessons,
  };
}
