import { ArrowRight } from 'lucide-react';
import { GRAMMAR_TOPICS } from '../data/grammarNotes';

interface GrammarReferenceViewProps {
  onStartPractice: () => void;
}

export function GrammarReferenceView({ onStartPractice }: GrammarReferenceViewProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium text-slate-500">
            Tổng hợp kiến thức ôn thi vào lớp 10
          </p>
          <h2 className="font-display mt-1 text-2xl font-bold tracking-tight text-slate-900">
            8 Chuyên đề Ngữ pháp trọng tâm Tiếng Anh lớp 9
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600">
            Ôn nhanh công thức và lưu ý thường gặp trước hoặc sau khi làm bài luyện 40 câu.
          </p>
        </div>

        <button
          type="button"
          onClick={onStartPractice}
          className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap"
        >
          <span>Vào làm bài 40 câu</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {GRAMMAR_TOPICS.map((topic, index) => (
          <article
            key={topic.id}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
          >
            <div>
              <p className="text-xs font-medium text-slate-500 tabular-nums">
                Chuyên đề {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="font-display mt-1 text-lg font-semibold text-slate-900">
                {topic.title}
              </h3>

              <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-xs leading-relaxed font-medium text-slate-900">
                {topic.formula}
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                <span className="font-semibold text-slate-900">Cách dùng: </span>
                {topic.usage}
              </p>

              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                <span className="font-semibold text-slate-900">Ví dụ: </span>
                <span className="italic text-slate-800">{topic.example}</span>
              </p>
            </div>

            <p className="mt-4 border-t border-slate-100 pt-3 text-xs leading-relaxed text-slate-600">
              <span className="font-semibold text-blue-700">Lưu ý thi cử: </span>
              {topic.note}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
