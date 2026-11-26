import { useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { QUESTIONS } from '../data/questions';
import {
  calculateScoreSummary,
  formatDuration,
  isQuestionAnswered,
  isQuestionCorrect,
} from '../utils/grading';

interface ResultsViewProps {
  answers: Record<number, string>;
  flagged: Record<number, boolean>;
  isSubmitted: boolean;
  elapsedSeconds: number;
  onSubmitNow: () => void;
  onResetAll: () => void;
  onReturnToTest: () => void;
}

type ReviewFilter = 'all' | 'incorrect' | 'unanswered' | 'flagged';

export function ResultsView({
  answers,
  flagged,
  isSubmitted,
  elapsedSeconds,
  onSubmitNow,
  onResetAll,
  onReturnToTest,
}: ResultsViewProps) {
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('all');

  if (!isSubmitted) {
    const answeredCount = QUESTIONS.filter((q) => isQuestionAnswered(answers[q.id])).length;
    return (
      <section className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-8 text-center">
        <h2 className="font-display text-2xl font-bold text-slate-900">
          Bạn chưa nộp bài kiểm tra
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Hiện tại bạn đã hoàn thành{' '}
          <span className="font-mono font-semibold text-slate-900 tabular-nums">
            {answeredCount}/40
          </span>{' '}
          câu hỏi. Hãy nộp bài để hệ thống chấm điểm trên thang 10 và mở khóa toàn bộ giải thích chi tiết.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onReturnToTest}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
          >
            Quay lại làm tiếp
          </button>
          <button
            type="button"
            onClick={onSubmitNow}
            className="rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
          >
            Nộp bài &amp; Xem điểm ngay
          </button>
        </div>
      </section>
    );
  }

  const summary = calculateScoreSummary(answers);

  const filteredQuestions = QUESTIONS.filter((q) => {
    const ans = answers[q.id];
    if (reviewFilter === 'incorrect') {
      return isQuestionAnswered(ans) && !isQuestionCorrect(q, ans);
    }
    if (reviewFilter === 'unanswered') {
      return !isQuestionAnswered(ans);
    }
    if (reviewFilter === 'flagged') {
      return Boolean(flagged[q.id]);
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Score Summary Banner */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-medium text-slate-500">
              Kết quả bài luyện Tiếng Anh lớp 9 · 40 câu
            </p>
            <div className="mt-2 flex flex-wrap items-baseline gap-3">
              <h2 className="font-display text-4xl font-bold tracking-tight text-slate-900 tabular-nums">
                {summary.scoreOutOf10} <span className="text-xl font-medium text-slate-400">/ 10 điểm</span>
              </h2>
              <span className="text-sm font-semibold text-blue-700">
                Xếp loại: {summary.ratingLabel}
              </span>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-slate-600">
              <span className="tabular-nums">
                Đúng {summary.correctCount}/{summary.totalQuestions} câu ({summary.percentage}%)
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                Đã trả lời {summary.answeredCount}/40 câu
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                Thời gian làm: {formatDuration(elapsedSeconds)}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onReturnToTest}
              className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
            >
              Xem trên đề thi
            </button>
            <button
              type="button"
              onClick={onResetAll}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Làm lại bài</span>
            </button>
          </div>
        </div>

        {/* Section-by-section accuracy breakdown */}
        <div className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-100 pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {summary.sectionStats.map((sec) => {
            const pct = Math.round((sec.correct / sec.total) * 100);
            return (
              <div
                key={sec.id}
                className="rounded-lg border border-slate-200 bg-slate-50/60 p-4"
              >
                <p className="text-xs font-medium text-slate-500">{sec.range}</p>
                <p className="mt-0.5 truncate text-sm font-semibold text-slate-900">
                  {sec.title.replace(/^Phần \d+\.\s*/, '')}
                </p>
                <div className="mt-3 flex items-baseline justify-between">
                  <span className="font-mono text-lg font-bold text-slate-900 tabular-nums">
                    {sec.correct}/{sec.total}
                  </span>
                  <span className="font-mono text-xs font-medium text-slate-600 tabular-nums">
                    {pct}%
                  </span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-blue-700"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Review Filter Bar & Question List */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-display text-lg font-semibold text-slate-900">
            Chi tiết đáp án &amp; Giải thích ({filteredQuestions.length} câu)
          </h3>
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1">
            {(
              [
                { id: 'all', label: 'Tất cả (40)' },
                { id: 'incorrect', label: 'Câu làm sai' },
                { id: 'unanswered', label: 'Chưa làm' },
                { id: 'flagged', label: 'Đã đánh dấu' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setReviewFilter(tab.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  reviewFilter === tab.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {filteredQuestions.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
            Không có câu hỏi nào thuộc bộ lọc này.
          </div>
        ) : (
          <div className="space-y-3">
            {filteredQuestions.map((q) => {
              const userAns = answers[q.id] ?? '';
              const answered = isQuestionAnswered(userAns);
              const correct = isQuestionCorrect(q, userAns);
              const selectedOptionText =
                q.type === 'multiple-choice' && q.options
                  ? q.options.find((o) => o.key === userAns)?.text
                  : undefined;
              const correctOptionText =
                q.type === 'multiple-choice' && q.options
                  ? q.options.find((o) => o.key === q.correctAnswer)?.text
                  : undefined;

              return (
                <article
                  key={q.id}
                  className="rounded-xl border border-slate-200 bg-white p-5"
                >
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-semibold text-slate-900 tabular-nums">
                        Câu {String(q.id).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{q.topic}</span>
                    </div>

                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold">
                      {correct ? (
                        <>
                          <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                          <span className="text-emerald-800">Đúng (+0.25đ)</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4 text-rose-600" aria-hidden="true" />
                          <span className="text-rose-700">
                            {answered ? 'Sai' : 'Bỏ trống'}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <p className="text-[15px] font-medium text-slate-900">{q.prompt}</p>

                  {q.type === 'multiple-choice' && q.options && (
                    <p className="mt-1.5 text-xs text-slate-500">
                      {q.options.map((o) => `${o.key}. ${o.text}`).join('   ·   ')}
                    </p>
                  )}

                  <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-1 border-t border-slate-100 pt-3 text-sm">
                    <div>
                      <span className="text-slate-500">Bạn chọn/điền: </span>
                      <span
                        className={`font-mono font-semibold ${
                          correct ? 'text-emerald-800' : 'text-rose-700'
                        }`}
                      >
                        {answered
                          ? selectedOptionText
                            ? `${userAns} (${selectedOptionText})`
                            : userAns
                          : '(Chưa trả lời)'}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-500">Đáp án đúng: </span>
                      <span className="font-mono font-semibold text-emerald-800">
                        {correctOptionText
                          ? `${q.correctAnswer} (${correctOptionText})`
                          : q.correctAnswer}
                      </span>
                    </div>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                    {q.explanation}
                  </p>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
