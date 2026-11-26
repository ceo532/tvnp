import { Check, Clock, Flag, RotateCcw, Send, X } from 'lucide-react';
import { QUESTIONS, SECTIONS } from '../data/questions';
import { AppMode, FilterType, SectionId } from '../types/quiz';
import { formatDuration, isQuestionAnswered, isQuestionCorrect } from '../utils/grading';

interface ControlDeckProps {
  mode: AppMode;
  onChangeMode: (mode: AppMode) => void;
  activeSection: SectionId | 'all';
  onChangeSection: (section: SectionId | 'all') => void;
  filterType: FilterType;
  onChangeFilterType: (filter: FilterType) => void;
  answers: Record<number, string>;
  flagged: Record<number, boolean>;
  checkedQuestions: Record<number, boolean>;
  isSubmitted: boolean;
  activeQuestionId: number;
  remainingSeconds: number;
  onJumpToQuestion: (id: number) => void;
  onSubmit: () => void;
  onResetAll: () => void;
  onViewResults: () => void;
}

export function ControlDeck({
  mode,
  onChangeMode,
  activeSection,
  onChangeSection,
  filterType,
  onChangeFilterType,
  answers,
  flagged,
  checkedQuestions,
  isSubmitted,
  activeQuestionId,
  remainingSeconds,
  onJumpToQuestion,
  onSubmit,
  onResetAll,
  onViewResults,
}: ControlDeckProps) {
  const answeredCount = QUESTIONS.filter((q) => isQuestionAnswered(answers[q.id])).length;
  const flaggedCount = QUESTIONS.filter((q) => Boolean(flagged[q.id])).length;
  const progressPercent = Math.round((answeredCount / QUESTIONS.length) * 100);

  return (
    <aside
      aria-label="Bảng điều khiển và điều hướng câu hỏi"
      className="space-y-5 lg:sticky lg:top-20"
    >
      {/* Mode & Progress Panel */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="mb-4">
          <p className="mb-2 text-xs font-medium text-slate-500">Chế độ làm bài</p>
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1">
            <button
              type="button"
              disabled={isSubmitted}
              onClick={() => onChangeMode('practice')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap ${
                mode === 'practice'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              } ${isSubmitted ? 'cursor-not-allowed opacity-70' : ''}`}
            >
              Tự luyện
            </button>
            <button
              type="button"
              disabled={isSubmitted}
              onClick={() => onChangeMode('exam')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap ${
                mode === 'exam'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              } ${isSubmitted ? 'cursor-not-allowed opacity-70' : ''}`}
            >
              Thi thử 45 phút
            </button>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-500">
            {mode === 'practice'
              ? 'Kiểm tra đáp án và xem giải thích ngay sau mỗi câu.'
              : 'Tính giờ 45 phút như thi thật, chấm điểm toàn bài khi nộp.'}
          </p>
        </div>

        {/* Metrics Row */}
        <div className="grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
          <div>
            <p className="text-xs text-slate-500">Tiến độ</p>
            <p className="mt-0.5 font-mono text-lg font-semibold text-slate-900 tabular-nums">
              {answeredCount}/40 <span className="text-xs font-normal text-slate-500">câu</span>
            </p>
          </div>
          <div>
            {mode === 'exam' ? (
              <>
                <p className="text-xs text-slate-500">Thời gian còn lại</p>
                <p
                  className={`mt-0.5 flex items-center gap-1.5 font-mono text-lg font-semibold tabular-nums ${
                    remainingSeconds <= 300 && !isSubmitted
                      ? 'text-rose-600'
                      : 'text-slate-900'
                  }`}
                >
                  <Clock className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  <span>{formatDuration(remainingSeconds)}</span>
                </p>
              </>
            ) : (
              <>
                <p className="text-xs text-slate-500">Đang đánh dấu</p>
                <p className="mt-0.5 flex items-center gap-1.5 font-mono text-lg font-semibold text-slate-900 tabular-nums">
                  <Flag className="h-4 w-4 text-amber-600" aria-hidden="true" />
                  <span>{flaggedCount} câu</span>
                </p>
              </>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-3">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-blue-700 transition-all duration-200"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Filters & 40-Question Grid */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="mb-4 space-y-3">
          <div>
            <label
              htmlFor="section-filter"
              className="mb-1.5 block text-xs font-medium text-slate-500"
            >
              Lọc theo phần thi
            </label>
            <select
              id="section-filter"
              value={activeSection}
              onChange={(e) => onChangeSection(e.target.value as SectionId | 'all')}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-800 focus:border-blue-600 focus:bg-white focus:outline-none"
            >
              <option value="all">Tất cả 4 phần (Câu 1 – 40)</option>
              {SECTIONS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title} ({s.range})
                </option>
              ))}
            </select>
          </div>

          <div>
            <p className="mb-1.5 text-xs font-medium text-slate-500">Dạng câu hỏi</p>
            <div className="grid grid-cols-3 gap-1 rounded-lg bg-slate-100 p-1">
              {(
                [
                  { id: 'all', label: 'Tất cả' },
                  { id: 'multiple-choice', label: 'Trắc nghiệm' },
                  { id: 'fill-blank', label: 'Điền từ' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChangeFilterType(item.id)}
                  className={`rounded-md px-2 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    filterType === item.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-4">
          <div className="mb-2.5 flex items-center justify-between text-xs text-slate-500">
            <span className="font-medium text-slate-700">Mục lục 40 câu hỏi</span>
            <span className="tabular-nums">{answeredCount}/40</span>
          </div>

          <div className="grid grid-cols-8 gap-1.5 sm:grid-cols-10 lg:grid-cols-8">
            {QUESTIONS.map((q) => {
              const answered = isQuestionAnswered(answers[q.id]);
              const isFlagged = Boolean(flagged[q.id]);
              const showStatus = isSubmitted || (mode === 'practice' && Boolean(checkedQuestions[q.id]));
              const correct = isQuestionCorrect(q, answers[q.id]);
              const isCurrent = activeQuestionId === q.id;

              let cellStyle =
                'border-slate-200 bg-white text-slate-700 hover:border-slate-400';

              if (showStatus) {
                if (correct) {
                  cellStyle = 'border-emerald-600 bg-emerald-50 text-emerald-900 font-semibold';
                } else {
                  cellStyle = 'border-rose-500 bg-rose-50 text-rose-900 font-semibold';
                }
              } else if (answered) {
                cellStyle = 'border-blue-600 bg-blue-700 text-white font-semibold';
              }

              if (isFlagged && !showStatus) {
                cellStyle = answered
                  ? 'border-amber-500 bg-blue-700 text-white ring-2 ring-amber-300 font-semibold'
                  : 'border-amber-500 bg-amber-50 text-amber-900 font-semibold';
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => onJumpToQuestion(q.id)}
                  title={`Câu ${q.id}${isFlagged ? ' (Đã đánh dấu)' : ''}`}
                  aria-label={`Đi tới câu ${q.id}`}
                  className={`relative flex h-8 w-full items-center justify-center rounded-md border font-mono text-xs tabular-nums transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600 ${cellStyle} ${
                    isCurrent ? 'ring-2 ring-blue-600 ring-offset-1' : ''
                  }`}
                >
                  <span>{q.id}</span>
                  {showStatus && (
                    <span className="sr-only">{correct ? 'Đúng' : 'Sai'}</span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Compact accessible legend */}
          <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-xs bg-blue-700" aria-hidden="true" />
              Đã làm
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-xs border border-amber-500 bg-amber-50" aria-hidden="true" />
              Đánh dấu
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3 w-3 text-emerald-700" aria-hidden="true" />
              Đúng
            </span>
            <span className="inline-flex items-center gap-1.5">
              <X className="h-3 w-3 text-rose-600" aria-hidden="true" />
              Sai
            </span>
          </div>
        </div>

        {/* Submit / Reset Controls */}
        <div className="mt-5 space-y-2.5 border-t border-slate-100 pt-4">
          {!isSubmitted ? (
            <button
              type="button"
              onClick={onSubmit}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Nộp bài &amp; Chấm điểm</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onViewResults}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              <span>Xem bảng kết quả</span>
            </button>
          )}

          <button
            type="button"
            onClick={onResetAll}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 transition-colors duration-150 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Làm lại từ đầu</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
