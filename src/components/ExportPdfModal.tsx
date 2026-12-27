import React, { useMemo, useState, useEffect, useCallback } from 'react';
import { X, Printer, FileDown, Loader2, BookOpen, Check } from 'lucide-react';
import { Card, Deck } from '../types';
import { groupVocabularyForPdf } from '../services/pdfGrouping';
import { VocabPdfDocument } from './VocabPdfDocument';

interface ExportPdfModalProps {
  isOpen: boolean;
  onClose: () => void;
  cards: Card[];
  decks: Deck[];
}

export const ExportPdfModal: React.FC<ExportPdfModalProps> = ({
  isOpen,
  onClose,
  cards,
  decks,
}) => {
  const [includeDetails, setIncludeDetails] = useState<boolean>(true);
  const [includeCustomDecks, setIncludeCustomDecks] = useState<boolean>(true);
  const [isPrinting, setIsPrinting] = useState<boolean>(false);

  const grouped = useMemo(
    () => groupVocabularyForPdf(cards, decks, includeCustomDecks),
    [cards, decks, includeCustomDecks]
  );

  const hasCustomDecks = useMemo(() => {
    const full = groupVocabularyForPdf(cards, decks, true);
    return full.customGroups.length > 0;
  }, [cards, decks]);

  const exportDate = useMemo(() => {
    const now = new Date();
    return now.toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  }, []);

  const cleanupPrintState = useCallback((originalTitle?: string) => {
    document.body.classList.remove('printing-vocab-pdf');
    if (originalTitle !== undefined) {
      document.title = originalTitle;
    }
    setIsPrinting(false);
  }, []);

  useEffect(() => {
    return () => {
      document.body.classList.remove('printing-vocab-pdf');
    };
  }, []);

  const handlePrintPdf = async () => {
    if (grouped.totalCards === 0 || isPrinting) return;

    const originalTitle = document.title;
    const dateStamp = new Date().toISOString().slice(0, 10);
    setIsPrinting(true);
    document.title = `TuVung_HSK_TheoBai_${dateStamp}`;
    document.body.classList.add('printing-vocab-pdf');

    const handleAfterPrint = () => {
      cleanupPrintState(originalTitle);
    };
    window.addEventListener('afterprint', handleAfterPrint, { once: true });

    try {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }
    } catch {
      // Proceed even if font readiness API throws
    }

    // Wait two animation frames so the full portal table finishes laying out
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        try {
          window.print();
        } catch {
          window.removeEventListener('afterprint', handleAfterPrint);
          cleanupPrintState(originalTitle);
        }
      });
    });

    // Safety fallback in case a browser does not fire afterprint
    window.setTimeout(() => {
      if (document.body.classList.contains('printing-vocab-pdf')) {
        window.removeEventListener('afterprint', handleAfterPrint);
        cleanupPrintState(originalTitle);
      }
    }, 60000);
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg border border-stone-200 overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-stone-200 bg-stone-50">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-red-700 text-white flex items-center justify-center shadow-xs">
                <FileDown className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-stone-900">
                  Xuất Toàn Bộ Từ Vựng Ra File PDF
                </h3>
                <p className="text-[11px] text-stone-500">
                  Tự động nhóm theo cấp độ HSK và từng bài học (Bài 1 → hết)
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              disabled={isPrinting}
              className="p-1.5 text-stone-400 hover:text-stone-700 rounded-lg hover:bg-stone-200/70 transition-colors disabled:opacity-50"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-5 space-y-4">
            {/* Summary Preview */}
            <div className="bg-stone-50 rounded-xl border border-stone-200 p-3.5 space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-stone-700 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-red-700" />
                  <span>Cấu trúc file PDF sẽ xuất:</span>
                </span>
                <span className="font-bold text-red-700">
                  {grouped.totalCards} từ • {grouped.totalLessons} bài
                </span>
              </div>

              <div className="max-h-48 overflow-y-auto space-y-1.5 pr-1">
                {grouped.allGroups.map((group) => {
                  const dotColor =
                    group.accentKey === 'hsk1'
                      ? 'bg-red-600'
                      : group.accentKey === 'hsk2'
                      ? 'bg-blue-600'
                      : group.accentKey === 'hsk3'
                      ? 'bg-emerald-600'
                      : group.accentKey === 'hsk4'
                      ? 'bg-amber-600'
                      : 'bg-stone-500';
                  return (
                    <div
                      key={group.key}
                      className="flex items-center justify-between bg-white rounded-lg border border-stone-200 px-3 py-2 text-xs"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${dotColor}`} />
                        <span className="font-bold text-stone-900 truncate">{group.title}</span>
                        <span className="text-[11px] text-stone-500 shrink-0">
                          ({group.lessons.length} bài)
                        </span>
                      </div>
                      <span className="font-semibold text-stone-700 shrink-0">
                        {group.totalCards} từ
                      </span>
                    </div>
                  );
                })}
                {grouped.allGroups.length === 0 && (
                  <p className="text-xs text-stone-400 text-center py-3">
                    Chưa có từ vựng nào để xuất.
                  </p>
                )}
              </div>
            </div>

            {/* Options */}
            <div className="space-y-1.5">
              <button
                type="button"
                role="checkbox"
                aria-checked={includeDetails}
                onClick={() => setIncludeDetails((prev) => !prev)}
                className="w-full flex items-center gap-2.5 text-xs text-stone-700 text-left cursor-pointer select-none p-2 rounded-lg hover:bg-stone-50 transition-colors"
              >
                <span
                  className={`w-4 h-4 rounded border flex items-center justify-center transition-colors shrink-0 ${
                    includeDetails
                      ? 'bg-red-700 border-red-700 text-white'
                      : 'bg-white border-stone-300'
                  }`}
                >
                  {includeDetails && <Check className="w-3 h-3" />}
                </span>
                <span>Kèm cột Ngữ cảnh / Ví dụ minh họa</span>
              </button>

              {hasCustomDecks && (
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={includeCustomDecks}
                  onClick={() => setIncludeCustomDecks((prev) => !prev)}
                  className="w-full flex items-center gap-2.5 text-xs text-stone-700 text-left cursor-pointer select-none p-2 rounded-lg hover:bg-stone-50 transition-colors"
                >
                  <span
                    className={`w-4 h-4 rounded border flex items-center justify-center transition-colors shrink-0 ${
                      includeCustomDecks
                        ? 'bg-red-700 border-red-700 text-white'
                        : 'bg-white border-stone-300'
                    }`}
                  >
                    {includeCustomDecks && <Check className="w-3 h-3" />}
                  </span>
                  <span>Bao gồm cả các bộ từ cá nhân ngoài HSK</span>
                </button>
              )}
            </div>

            <div className="text-[11px] text-stone-500 bg-amber-50/80 border border-amber-200 rounded-lg px-3 py-2">
              Trong hộp thoại in hiện ra, chọn mục <strong>Đích đến / Máy in</strong> là{' '}
              <strong>"Lưu dưới dạng PDF" (Save as PDF)</strong> để tải 1 file PDF duy nhất, rõ nét cả chữ Hán và dấu tiếng Việt.
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-2 px-5 py-3.5 bg-stone-50 border-t border-stone-200">
            <button
              type="button"
              onClick={onClose}
              disabled={isPrinting}
              className="px-3.5 py-2 text-xs font-medium text-stone-600 hover:bg-stone-200/70 rounded-xl transition-colors disabled:opacity-50"
            >
              Đóng
            </button>
            <button
              type="button"
              onClick={handlePrintPdf}
              disabled={isPrinting || grouped.totalCards === 0}
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-red-700 hover:bg-red-800 rounded-xl shadow-xs transition-colors disabled:opacity-60"
            >
              {isPrinting ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Đang tạo PDF...</span>
                </>
              ) : (
                <>
                  <Printer className="w-3.5 h-3.5" />
                  <span>Xuất PDF ({grouped.totalCards} từ)</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Render print portal whenever modal is open so fonts & layout are ready */}
      {isPrinting && (
        <VocabPdfDocument
          groups={grouped.allGroups}
          totalCards={grouped.totalCards}
          totalLessons={grouped.totalLessons}
          exportDate={exportDate}
          includeDetails={includeDetails}
        />
      )}
    </>
  );
};
