import React from 'react';
import { createPortal } from 'react-dom';
import { HskPdfGroup } from '../services/pdfGrouping';

interface VocabPdfDocumentProps {
  groups: HskPdfGroup[];
  totalCards: number;
  totalLessons: number;
  exportDate: string;
  includeDetails: boolean;
}

const ACCENT_STYLES: Record<
  HskPdfGroup['accentKey'],
  {
    banner: string;
    lessonBorder: string;
    lessonBadge: string;
    pinyinText: string;
    tocBar: string;
  }
> = {
  hsk1: {
    banner: 'bg-red-700 text-white',
    lessonBorder: 'border-red-600',
    lessonBadge: 'bg-red-50 text-red-800 border-red-200',
    pinyinText: 'text-red-700',
    tocBar: 'border-l-red-600',
  },
  hsk2: {
    banner: 'bg-blue-700 text-white',
    lessonBorder: 'border-blue-600',
    lessonBadge: 'bg-blue-50 text-blue-800 border-blue-200',
    pinyinText: 'text-blue-700',
    tocBar: 'border-l-blue-600',
  },
  hsk3: {
    banner: 'bg-emerald-700 text-white',
    lessonBorder: 'border-emerald-600',
    lessonBadge: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    pinyinText: 'text-emerald-700',
    tocBar: 'border-l-emerald-600',
  },
  hsk4: {
    banner: 'bg-amber-700 text-white',
    lessonBorder: 'border-amber-600',
    lessonBadge: 'bg-amber-50 text-amber-800 border-amber-200',
    pinyinText: 'text-amber-800',
    tocBar: 'border-l-amber-600',
  },
  custom: {
    banner: 'bg-stone-800 text-white',
    lessonBorder: 'border-stone-500',
    lessonBadge: 'bg-stone-100 text-stone-700 border-stone-300',
    pinyinText: 'text-stone-700',
    tocBar: 'border-l-stone-600',
  },
};

export const VocabPdfDocument: React.FC<VocabPdfDocumentProps> = ({
  groups,
  totalCards,
  totalLessons,
  exportDate,
  includeDetails,
}) => {
  if (typeof document === 'undefined') return null;

  return createPortal(
    <div id="vocab-pdf-print-root" className="pdf-color-exact text-stone-900 bg-white font-vietnamese">
      {/* Cover / Summary Header */}
      <div className="border-b-2 border-red-700 pb-4 mb-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-red-700 mb-1">
              Học Tiếng Trung • Tổng Hợp Từ Vựng
            </p>
            <h1 className="text-2xl font-extrabold text-stone-900 tracking-tight">
              Danh Sách Từ Vựng Theo Cấp Độ HSK & Bài Học
            </h1>
            <p className="text-xs text-stone-500 mt-1">
              Ngày xuất: {exportDate} • Tổng cộng {totalCards} từ vựng • {groups.length} nhóm • {totalLessons} bài học
            </p>
          </div>
          <div className="text-right shrink-0">
            <div className="font-hanzi text-2xl font-bold text-red-700">词汇表</div>
            <div className="text-[10px] text-stone-400">Hán Ngữ Chuẩn</div>
          </div>
        </div>

        {/* Summary Table of Contents */}
        <div className="mt-4 grid grid-cols-3 gap-2.5">
          {groups.map((group) => {
            const accent = ACCENT_STYLES[group.accentKey];
            return (
              <div
                key={`toc-${group.key}`}
                className={`border border-stone-200 border-l-4 ${accent.tocBar} rounded-md px-3 py-2 bg-stone-50/70 pdf-avoid-break`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-stone-900">{group.title}</span>
                  <span className="text-[11px] font-semibold text-stone-700">
                    {group.totalCards} từ
                  </span>
                </div>
                <div className="text-[10px] text-stone-500 mt-0.5 truncate">
                  {group.lessons.length} bài học
                  {group.subtitle && !group.subtitle.includes(group.title) ? ` • ${group.subtitle}` : ''}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Groups by HSK Level / Custom Deck */}
      {groups.map((group, groupIndex) => {
        const accent = ACCENT_STYLES[group.accentKey];
        return (
          <section
            key={group.key}
            className={groupIndex > 0 ? 'pdf-page-break' : ''}
          >
            {/* HSK Level Header Banner */}
            <div
              className={`${accent.banner} rounded-lg px-4 py-2.5 mb-3.5 flex items-center justify-between pdf-avoid-break pdf-keep-with-next`}
            >
              <div>
                <h2 className="text-lg font-extrabold tracking-tight leading-tight">
                  {group.title}
                </h2>
                {group.subtitle && (
                  <p className="text-[11px] text-white/90 mt-0.5">{group.subtitle}</p>
                )}
              </div>
              <div className="text-right text-xs font-bold">
                <div>{group.totalCards} từ vựng</div>
                <div className="text-[10px] font-medium text-white/85">
                  {group.lessons.length} bài học
                </div>
              </div>
            </div>

            {/* Lessons within this HSK group */}
            <div className="space-y-4">
              {group.lessons.map((lesson) => (
                <div key={`${group.key}-${lesson.key}`} className="mb-3">
                  {/* Lesson Subheader */}
                  <div
                    className={`flex items-center justify-between border-b-2 ${accent.lessonBorder} pb-1 mb-1.5 pdf-avoid-break pdf-keep-with-next`}
                  >
                    <h3 className="text-xs font-bold text-stone-900 uppercase tracking-wide">
                      {group.title} — {lesson.label}
                    </h3>
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded border ${accent.lessonBadge}`}
                    >
                      {lesson.cards.length} từ
                    </span>
                  </div>

                  {/* Lesson Vocabulary Table */}
                  <table className="w-full border-collapse text-[11px] leading-snug">
                    <thead className="pdf-thead-repeat">
                      <tr className="bg-stone-100 text-stone-700 border-b border-stone-300">
                        <th className="py-1.5 px-2 text-center font-bold w-9 border-x border-t border-stone-200">
                          STT
                        </th>
                        <th className="py-1.5 px-2 text-left font-bold w-24 border-r border-t border-stone-200">
                          Chữ Hán
                        </th>
                        <th className="py-1.5 px-2 text-left font-bold w-28 border-r border-t border-stone-200">
                          Pinyin
                        </th>
                        <th
                          className={`py-1.5 px-2 text-left font-bold border-r border-t border-stone-200 ${
                            includeDetails ? 'w-44' : ''
                          }`}
                        >
                          Nghĩa Tiếng Việt
                        </th>
                        {includeDetails && (
                          <th className="py-1.5 px-2 text-left font-bold border-r border-t border-stone-200">
                            Ngữ Cảnh / Ví Dụ
                          </th>
                        )}
                      </tr>
                    </thead>
                    <tbody>
                      {lesson.cards.map((card, idx) => {
                        const detailText = card.exampleSentence
                          ? `${card.exampleSentence}${card.exampleMeaning ? ` — ${card.exampleMeaning}` : ''}`
                          : card.contextClue || '';

                        return (
                          <tr
                            key={card.id}
                            className={`pdf-avoid-break border-b border-stone-200 ${
                              idx % 2 === 1 ? 'bg-stone-50/70' : 'bg-white'
                            }`}
                          >
                            <td className="py-1 px-2 text-center text-stone-500 border-x border-stone-200 align-top">
                              {idx + 1}
                            </td>
                            <td className="py-1 px-2 font-hanzi text-sm font-bold text-stone-900 border-r border-stone-200 align-top">
                              {card.hanzi}
                            </td>
                            <td className={`py-1 px-2 font-medium ${accent.pinyinText} border-r border-stone-200 align-top`}>
                              {card.pinyin || '—'}
                            </td>
                            <td className="py-1 px-2 text-stone-900 font-medium border-r border-stone-200 align-top">
                              {card.meaning}
                            </td>
                            {includeDetails && (
                              <td className="py-1 px-2 text-[10px] text-stone-600 border-r border-stone-200 align-top">
                                {detailText || '—'}
                              </td>
                            )}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>,
    document.body
  );
};
