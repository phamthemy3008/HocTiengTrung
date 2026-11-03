import { Card, Deck } from '../types';
import { HSK3_CARDS_PART1 } from './hsk3Deck_part1';
import { HSK3_CARDS_PART2 } from './hsk3Deck_part2';
import { HSK3_CARDS_PART3 } from './hsk3Deck_part3';

export const HSK3_CARDS: Card[] = [
  ...HSK3_CARDS_PART1,
  ...HSK3_CARDS_PART2,
  ...HSK3_CARDS_PART3,
];

export const HSK3_DECK: Deck = {
  id: 'deck-hsk3-core',
  userId: 'system',
  title: 'Giáo Trình Chuẩn HSK 3 (18 Bài)',
  description: 'Trọn bộ từ vựng chuẩn HSK 3 đầy đủ 18 bài học (hiện có 17 bài, bài 8 đang cập nhật), kèm ngữ pháp bối cảnh, phiên âm, dịch nghĩa và phân chia theo bài.',
  color: '#059669', // Emerald Green to distinguish from HSK 1 Red and HSK 2 Blue
  cardCount: HSK3_CARDS.length,
  isPublic: true,
  isSystem: true,
  createdAt: '2026-11-03T12:00:00.000Z',
  updatedAt: '2026-11-03T12:00:00.000Z',
};
