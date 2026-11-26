import { CheckCircle2, Flag, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import { AppMode, Question } from '../types/quiz';
import { isQuestionAnswered, isQuestionCorrect } from '../utils/grading';

interface QuestionCardProps {
  question: Question;
  answer: string;
  isFlagged: boolean;
  isChecked: boolean;
  isSubmitted: boolean;
  mode: AppMode;
  isActive: boolean;
  onSelect: () => void;
  onChangeAnswer: (value: string) => void;
  onToggleFlag: () => void;
  onCheckQuestion: () => void;
  onResetQuestion: () => void;
}

function renderUnderlinedWord(word: string, segment?: string) {
  if (!segment) return word;
  const idx =
    segment === 'ed' || segment === 's'
      ? word.lastIndexOf(segment)
      : word.indexOf(segment);
  if (idx === -1) return word;

  const before = word.slice(0, idx);
  const match = word.slice(idx, idx + segment.length);
  const after = word.slice(idx + segment.length);

  return (
    <span>
      {before}
      <span className="underline decoration-2 underline-offset-4 decoration-slate-900">
        {match}
      </span>
      {after}
    </span>
  );
}

export function QuestionCard({
  question,
  answer,
  isFlagged,
  isChecked,
  isSubmitted,
  mode,
  isActive,
  onSelect,
  onChangeAnswer,
  onToggleFlag,
  onCheckQuestion,
  onResetQuestion,
}: QuestionCardProps) {
  const showFeedback = isSubmitted || (mode === 'practice' && isChecked);
  const answered = isQuestionAnswered(answer);
  const correct = isQuestionCorrect(question, answer);

  const renderPromptWithInlineBlank = () => {
    if (question.type !== 'fill-blank' || !question.prompt.includes('_____')) {
      return (
        <p className="text-[16px] leading-relaxed font-medium text-slate-900">
          {question.prompt}
        </p>
      );
    }

    const parts = question.prompt.split('_____');
    return (
      <div className="text-[16px] leading-loose font-medium text-slate-900">
        <span>{parts[0]}</span>
        <input
          type="text"
          value={answer}
          disabled={isSubmitted}
          onFocus={onSelect}
          onChange={(e) => onChangeAnswer(e.target.value)}
          placeholder="nhập đáp án..."
          aria-label={`Đáp án cho câu ${question.id}`}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          className={`mx-1.5 inline-block min-w-[148px] max-w-[230px] rounded-md border px-2.5 py-0.5 font-mono text-[15px] font-medium transition-colors duration-150 focus:outline-none ${
            showFeedback
              ? correct
                ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                : 'border-rose-600 bg-rose-50 text-rose-900'
              : 'border-slate-300 bg-slate-50 text-slate-900 focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-100'
          }`}
        />
        <span>{parts.slice(1).join('_____')}</span>
      </div>
    );
  };

  return (
    <article
      id={`question-${question.id}`}
      onClick={onSelect}
      className={`scroll-mt-24 rounded-xl border bg-white p-5 sm:p-6 transition-colors duration-150 ${
        isActive ? 'border-blue-600 ring-1 ring-blue-100' : 'border-slate-200'
      }`}
    >
      {/* Metadata header: zero-pill unboxed inline text */}
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <span className="font-mono font-semibold text-slate-800 tabular-nums">
            Câu {String(question.id).padStart(2, '0')}
          </span>
          <span aria-hidden="true">·</span>
          <span>{question.topic}</span>
          <span aria-hidden="true">·</span>
          <span>
            {question.type === 'multiple-choice' ? 'Trắc nghiệm' : 'Điền chỗ trống'}
          </span>
          {question.blankHint && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-slate-600">{question.blankHint}</span>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFlag();
          }}
          aria-pressed={isFlagged}
          className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
            isFlagged
              ? 'bg-amber-50 text-amber-800 ring-1 ring-amber-300'
              : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
          }`}
        >
          <Flag className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="whitespace-nowrap">{isFlagged ? 'Đã đánh dấu' : 'Đánh dấu'}</span>
        </button>
      </div>

      {/* Prompt */}
      <div className="mb-4">{renderPromptWithInlineBlank()}</div>

      {/* Multiple Choice Options */}
      {question.type === 'multiple-choice' && question.options && (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2" role="radiogroup" aria-label={`Các lựa chọn cho câu ${question.id}`}>
          {question.options.map((opt) => {
            const isSelected = answer === opt.key;
            const isCorrectOption = question.correctAnswer === opt.key;

            let optionStyle =
              'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50';
            let keyBoxStyle = 'border-slate-300 bg-slate-50 text-slate-700';

            if (showFeedback) {
              if (isCorrectOption) {
                optionStyle = 'border-emerald-600 bg-emerald-50/70 text-emerald-950';
                keyBoxStyle = 'border-emerald-600 bg-emerald-600 text-white';
              } else if (isSelected && !isCorrectOption) {
                optionStyle = 'border-rose-500 bg-rose-50/70 text-rose-950';
                keyBoxStyle = 'border-rose-600 bg-rose-600 text-white';
              } else {
                optionStyle = 'border-slate-200 bg-slate-50/50 text-slate-500';
                keyBoxStyle = 'border-slate-200 bg-white text-slate-400';
              }
            } else if (isSelected) {
              optionStyle = 'border-blue-600 bg-blue-50/60 text-slate-950';
              keyBoxStyle = 'border-blue-700 bg-blue-700 text-white';
            }

            return (
              <button
                key={opt.key}
                type="button"
                role="radio"
                aria-checked={isSelected}
                disabled={isSubmitted}
                onClick={() => {
                  onSelect();
                  onChangeAnswer(opt.key);
                }}
                className={`flex min-h-[44px] items-center gap-3 rounded-lg border px-3.5 py-2.5 text-left text-[15px] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${optionStyle}`}
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded font-mono text-xs font-semibold border transition-colors ${keyBoxStyle}`}
                >
                  {opt.key}
                </span>
                <span className="flex-1 leading-snug">
                  {renderUnderlinedWord(opt.text, opt.underlinedSegment)}
                </span>
                {showFeedback && isCorrectOption && (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" aria-label="Đáp án đúng" />
                )}
                {showFeedback && isSelected && !isCorrectOption && (
                  <XCircle className="h-4 w-4 shrink-0 text-rose-600" aria-label="Bạn chọn sai" />
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Practice Mode Action Bar */}
      {mode === 'practice' && !isSubmitted && (
        <div className="mt-4 flex flex-wrap items-center gap-3">
          {!isChecked ? (
            <button
              type="button"
              onClick={onCheckQuestion}
              disabled={!answered}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                answered
                  ? 'bg-slate-900 text-white hover:bg-slate-800'
                  : 'cursor-not-allowed bg-slate-100 text-slate-400'
              }`}
            >
              <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Kiểm tra đáp án</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onResetQuestion}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 transition-colors duration-150 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Làm lại câu này</span>
            </button>
          )}
        </div>
      )}

      {/* Feedback & Vietnamese Grammar Explanation */}
      {showFeedback && (
        <div
          className={`mt-4 rounded-lg border p-3.5 text-sm ${
            correct
              ? 'border-emerald-200 bg-emerald-50/60 text-emerald-950'
              : 'border-rose-200 bg-rose-50/60 text-rose-950'
          }`}
        >
          <div className="mb-1.5 flex flex-wrap items-center gap-2 font-semibold">
            {correct ? (
              <>
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                <span className="text-emerald-800">Chính xác</span>
              </>
            ) : (
              <>
                <XCircle className="h-4 w-4 shrink-0 text-rose-700" aria-hidden="true" />
                <span className="text-rose-800">
                  {answered ? 'Chưa đúng' : 'Chưa trả lời'}
                </span>
                <span aria-hidden="true" className="text-slate-400">·</span>
                <span className="text-slate-900">
                  Đáp án đúng:{' '}
                  <span className="font-mono font-semibold text-emerald-800">
                    {question.correctAnswer}
                  </span>
                  {question.acceptedAnswers && question.acceptedAnswers.length > 1 && (
                    <span className="font-normal text-slate-600">
                      {' '}
                      (hoặc {question.acceptedAnswers.slice(1).join(' / ')})
                    </span>
                  )}
                </span>
              </>
            )}
          </div>
          <p className="leading-relaxed text-slate-700">{question.explanation}</p>
        </div>
      )}
    </article>
  );
}
