import { CheckCircle2, XCircle } from 'lucide-react';
import { QUESTIONS, READING_PASSAGE } from '../data/questions';
import { AppMode } from '../types/quiz';
import { isQuestionCorrect } from '../utils/grading';

interface ReadingPassageCardProps {
  answers: Record<number, string>;
  checkedQuestions: Record<number, boolean>;
  isSubmitted: boolean;
  mode: AppMode;
  activeQuestionId: number;
  onSelectQuestion: (id: number) => void;
  onChangeAnswer: (id: number, value: string) => void;
}

export function ReadingPassageCard({
  answers,
  checkedQuestions,
  isSubmitted,
  mode,
  activeQuestionId,
  onSelectQuestion,
  onChangeAnswer,
}: ReadingPassageCardProps) {
  return (
    <section
      aria-label="Đoạn văn đọc hiểu và điền từ"
      className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
    >
      <div className="mb-4 border-b border-slate-100 pb-3">
        <p className="text-xs font-medium text-slate-500">
          Bài đọc hiểu &amp; Điền từ đoạn văn · Câu 33 – 40
        </p>
        <h3 className="font-display mt-1 text-lg font-semibold text-slate-900">
          {READING_PASSAGE.title}
        </h3>
      </div>

      <div className="space-y-4 text-[15.5px] leading-[1.9] text-slate-800">
        {READING_PASSAGE.paragraphs.map((para, pIndex) => (
          <p key={pIndex}>
            {para.segments.map((seg, sIndex) => {
              if (seg.type === 'text') {
                return <span key={sIndex}>{seg.content}</span>;
              }

              const qId = seg.questionId;
              const question = QUESTIONS.find((q) => q.id === qId);
              const userVal = answers[qId] ?? '';
              const showFeedback =
                isSubmitted || (mode === 'practice' && Boolean(checkedQuestions[qId]));
              const correct = question ? isQuestionCorrect(question, userVal) : false;

              return (
                <span key={sIndex} className="mx-1 inline-flex items-center gap-1 align-baseline">
                  <span className="font-mono text-xs font-semibold text-blue-700">
                    ({qId})
                  </span>
                  <input
                    type="text"
                    value={userVal}
                    disabled={isSubmitted}
                    onFocus={() => onSelectQuestion(qId)}
                    onChange={(e) => onChangeAnswer(qId, e.target.value)}
                    placeholder="..."
                    aria-label={`Điền vào chỗ trống số ${qId}`}
                    autoComplete="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    className={`w-28 rounded-md border px-2 py-0.5 font-mono text-sm font-medium leading-snug transition-colors duration-150 focus:outline-none ${
                      showFeedback
                        ? correct
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                          : 'border-rose-600 bg-rose-50 text-rose-900'
                        : activeQuestionId === qId
                          ? 'border-blue-600 bg-blue-50/40 text-slate-900 ring-2 ring-blue-100'
                          : 'border-slate-300 bg-slate-50 text-slate-900 focus:border-blue-600 focus:bg-white'
                    }`}
                  />
                  {showFeedback &&
                    (correct ? (
                      <CheckCircle2
                        className="h-3.5 w-3.5 shrink-0 text-emerald-700"
                        aria-label="Đúng"
                      />
                    ) : (
                      <XCircle
                        className="h-3.5 w-3.5 shrink-0 text-rose-600"
                        aria-label="Sai"
                      />
                    ))}
                </span>
              );
            })}
          </p>
        ))}
      </div>
    </section>
  );
}
