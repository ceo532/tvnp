import { useEffect, useMemo, useRef, useState } from 'react';
import { ControlDeck } from './components/ControlDeck';
import { GrammarReferenceView } from './components/GrammarReferenceView';
import { Header } from './components/Header';
import { QuestionCard } from './components/QuestionCard';
import { ReadingPassageCard } from './components/ReadingPassageCard';
import { ResultsView } from './components/ResultsView';
import { QUESTIONS, SECTIONS } from './data/questions';
import { ActiveTab, AppMode, FilterType, SectionId } from './types/quiz';
import { calculateScoreSummary, isQuestionAnswered } from './utils/grading';

const EXAM_DURATION_SECONDS = 45 * 60;
const STORAGE_KEY = 'grade9_english_40q_state_v1';

interface SavedState {
  mode: AppMode;
  answers: Record<number, string>;
  flagged: Record<number, boolean>;
  checkedQuestions: Record<number, boolean>;
  isSubmitted: boolean;
  remainingSeconds: number;
  elapsedSeconds: number;
}

function loadSavedState(): SavedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SavedState>;
      return {
        mode: parsed.mode === 'exam' ? 'exam' : 'practice',
        answers: parsed.answers ?? {},
        flagged: parsed.flagged ?? {},
        checkedQuestions: parsed.checkedQuestions ?? {},
        isSubmitted: Boolean(parsed.isSubmitted),
        remainingSeconds:
          typeof parsed.remainingSeconds === 'number'
            ? parsed.remainingSeconds
            : EXAM_DURATION_SECONDS,
        elapsedSeconds:
          typeof parsed.elapsedSeconds === 'number' ? parsed.elapsedSeconds : 0,
      };
    }
  } catch {
    // Ignore malformed storage
  }
  return {
    mode: 'practice',
    answers: {},
    flagged: {},
    checkedQuestions: {},
    isSubmitted: false,
    remainingSeconds: EXAM_DURATION_SECONDS,
    elapsedSeconds: 0,
  };
}

export default function App() {
  const initial = useMemo(() => loadSavedState(), []);

  const [activeTab, setActiveTab] = useState<ActiveTab>('test');
  const [mode, setMode] = useState<AppMode>(initial.mode);
  const [activeSection, setActiveSection] = useState<SectionId | 'all'>('all');
  const [filterType, setFilterType] = useState<FilterType>('all');
  const [answers, setAnswers] = useState<Record<number, string>>(initial.answers);
  const [flagged, setFlagged] = useState<Record<number, boolean>>(initial.flagged);
  const [checkedQuestions, setCheckedQuestions] = useState<Record<number, boolean>>(
    initial.checkedQuestions
  );
  const [isSubmitted, setIsSubmitted] = useState<boolean>(initial.isSubmitted);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(initial.remainingSeconds);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(initial.elapsedSeconds);
  const [activeQuestionId, setActiveQuestionId] = useState<number>(1);
  const [confirmModal, setConfirmModal] = useState<'submit' | 'reset' | null>(null);

  const pendingScrollIdRef = useRef<number | null>(null);

  // Persist state to localStorage
  useEffect(() => {
    try {
      const payload: SavedState = {
        mode,
        answers,
        flagged,
        checkedQuestions,
        isSubmitted,
        remainingSeconds,
        elapsedSeconds,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [mode, answers, flagged, checkedQuestions, isSubmitted, remainingSeconds, elapsedSeconds]);

  // Timer tick when user is actively taking the test
  useEffect(() => {
    if (isSubmitted || activeTab !== 'test') return;

    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
      if (mode === 'exam') {
        setRemainingSeconds((prev) => {
          if (prev <= 1) {
            setIsSubmitted(true);
            setActiveTab('results');
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isSubmitted, activeTab, mode]);

  // Scroll to target question after any filter adjustment
  useEffect(() => {
    if (pendingScrollIdRef.current !== null && activeTab === 'test') {
      const targetId = pendingScrollIdRef.current;
      pendingScrollIdRef.current = null;
      requestAnimationFrame(() => {
        const el = document.getElementById(`question-${targetId}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
    }
  }, [activeSection, filterType, activeTab]);

  const handleChangeAnswer = (questionId: number, value: string) => {
    if (isSubmitted) return;
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
    // If student edits a checked fill-blank or MCQ in practice mode, allow re-checking
    if (checkedQuestions[questionId]) {
      setCheckedQuestions((prev) => ({ ...prev, [questionId]: false }));
    }
  };

  const handleToggleFlag = (questionId: number) => {
    setFlagged((prev) => ({ ...prev, [questionId]: !prev[questionId] }));
  };

  const handleCheckQuestion = (questionId: number) => {
    setCheckedQuestions((prev) => ({ ...prev, [questionId]: true }));
  };

  const handleResetQuestion = (questionId: number) => {
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
    setCheckedQuestions((prev) => {
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
  };

  const handleJumpToQuestion = (questionId: number) => {
    const q = QUESTIONS.find((item) => item.id === questionId);
    if (!q) return;

    setActiveQuestionId(questionId);

    if (activeSection !== 'all' && activeSection !== q.section) {
      setActiveSection('all');
    }
    if (filterType !== 'all' && filterType !== q.type) {
      setFilterType('all');
    }

    pendingScrollIdRef.current = questionId;
    if (activeTab !== 'test') {
      setActiveTab('test');
    } else {
      // Trigger scroll directly if filters didn't change
      requestAnimationFrame(() => {
        const el = document.getElementById(`question-${questionId}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
    }
  };

  const performSubmit = () => {
    setConfirmModal(null);
    setIsSubmitted(true);
    setActiveTab('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRequestSubmit = () => {
    const answeredCount = QUESTIONS.filter((q) => isQuestionAnswered(answers[q.id])).length;
    if (answeredCount < QUESTIONS.length) {
      setConfirmModal('submit');
    } else {
      performSubmit();
    }
  };

  const performResetAll = () => {
    setConfirmModal(null);
    setAnswers({});
    setFlagged({});
    setCheckedQuestions({});
    setIsSubmitted(false);
    setRemainingSeconds(EXAM_DURATION_SECONDS);
    setElapsedSeconds(0);
    setActiveQuestionId(1);
    setActiveSection('all');
    setFilterType('all');
    setActiveTab('test');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrimaryHeaderAction = () => {
    if (activeTab === 'grammar') {
      setActiveTab('test');
      return;
    }
    if (isSubmitted) {
      setConfirmModal('reset');
    } else {
      handleRequestSubmit();
    }
  };

  const visibleSections = SECTIONS.filter(
    (s) => activeSection === 'all' || s.id === activeSection
  );

  const summary = useMemo(() => calculateScoreSummary(answers), [answers]);
  const unansweredCount = QUESTIONS.length - summary.answeredCount;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        isSubmitted={isSubmitted}
        onPrimaryAction={handlePrimaryHeaderAction}
      />

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        {activeTab === 'test' && (
          <>
            {/* Focused Editorial Intro Strip */}
            <section className="mb-6 border-b border-slate-200 pb-6">
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span>Chương trình Tiếng Anh Lớp 9</span>
                    <span aria-hidden="true">·</span>
                    <span>23 Trắc nghiệm</span>
                    <span aria-hidden="true">·</span>
                    <span>17 Điền chỗ trống</span>
                    <span aria-hidden="true">·</span>
                    <span>Thang điểm 10</span>
                  </div>
                  <h1 className="font-display mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
                    Bài Luyện Tiếng Anh Lớp 9 Tổng Hợp (40 Câu)
                  </h1>
                  <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600">
                    Tổng hợp ngữ âm, trọng âm, ngữ pháp trọng tâm thi vào lớp 10, chia dạng từ và đọc hiểu đoạn văn. Có giải thích chi tiết từng câu.
                  </p>
                </div>

                {isSubmitted && (
                  <div className="shrink-0 rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3">
                    <p className="text-xs font-medium text-emerald-800">Bài đã chấm điểm</p>
                    <p className="font-mono text-xl font-bold text-emerald-950 tabular-nums">
                      {summary.scoreOutOf10} / 10 điểm{' '}
                      <span className="text-xs font-medium text-emerald-800">
                        ({summary.correctCount}/40 câu)
                      </span>
                    </p>
                  </div>
                )}
              </div>
            </section>

            {/* Two-Zone Education Workspace */}
            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
              {/* Left / Primary Stage (~67%) */}
              <div className="space-y-8 lg:col-span-8">
                {visibleSections.map((sec) => {
                  const secQuestions = QUESTIONS.filter(
                    (q) =>
                      q.section === sec.id &&
                      (filterType === 'all' || q.type === filterType)
                  );

                  if (secQuestions.length === 0) return null;

                  return (
                    <section key={sec.id} aria-labelledby={`section-heading-${sec.id}`}>
                      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                        <div>
                          <h2
                            id={`section-heading-${sec.id}`}
                            className="font-display text-lg font-bold text-slate-900"
                          >
                            {sec.title}
                          </h2>
                          <p className="mt-0.5 text-sm text-slate-600">{sec.subtitle}</p>
                        </div>
                        <span className="font-mono text-xs font-medium text-slate-500 tabular-nums">
                          {sec.range}
                        </span>
                      </div>

                      <div className="space-y-3.5">
                        {sec.id === 'reading' && (
                          <ReadingPassageCard
                            answers={answers}
                            checkedQuestions={checkedQuestions}
                            isSubmitted={isSubmitted}
                            mode={mode}
                            activeQuestionId={activeQuestionId}
                            onSelectQuestion={setActiveQuestionId}
                            onChangeAnswer={handleChangeAnswer}
                          />
                        )}

                        {secQuestions.map((q) => (
                          <QuestionCard
                            key={q.id}
                            question={q}
                            answer={answers[q.id] ?? ''}
                            isFlagged={Boolean(flagged[q.id])}
                            isChecked={Boolean(checkedQuestions[q.id])}
                            isSubmitted={isSubmitted}
                            mode={mode}
                            isActive={activeQuestionId === q.id}
                            onSelect={() => setActiveQuestionId(q.id)}
                            onChangeAnswer={(val) => handleChangeAnswer(q.id, val)}
                            onToggleFlag={() => handleToggleFlag(q.id)}
                            onCheckQuestion={() => handleCheckQuestion(q.id)}
                            onResetQuestion={() => handleResetQuestion(q.id)}
                          />
                        ))}
                      </div>
                    </section>
                  );
                })}
              </div>

              {/* Right Sticky Control Deck (~33%) */}
              <div className="lg:col-span-4">
                <ControlDeck
                  mode={mode}
                  onChangeMode={setMode}
                  activeSection={activeSection}
                  onChangeSection={setActiveSection}
                  filterType={filterType}
                  onChangeFilterType={setFilterType}
                  answers={answers}
                  flagged={flagged}
                  checkedQuestions={checkedQuestions}
                  isSubmitted={isSubmitted}
                  activeQuestionId={activeQuestionId}
                  remainingSeconds={remainingSeconds}
                  onJumpToQuestion={handleJumpToQuestion}
                  onSubmit={handleRequestSubmit}
                  onResetAll={() => setConfirmModal('reset')}
                  onViewResults={() => setActiveTab('results')}
                />
              </div>
            </div>
          </>
        )}

        {activeTab === 'grammar' && (
          <GrammarReferenceView onStartPractice={() => setActiveTab('test')} />
        )}

        {activeTab === 'results' && (
          <ResultsView
            answers={answers}
            flagged={flagged}
            isSubmitted={isSubmitted}
            elapsedSeconds={elapsedSeconds}
            onSubmitNow={performSubmit}
            onResetAll={() => setConfirmModal('reset')}
            onReturnToTest={() => setActiveTab('test')}
          />
        )}
      </main>

      {/* Clean Footer */}
      <footer className="mt-12 border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:px-6">
          <span>Anh Ngữ Lớp 9 · Bộ đề luyện tập 40 câu bám sát chương trình THCS</span>
          <span className="tabular-nums">Tiến độ tự động lưu trên trình duyệt</span>
        </div>
      </footer>

      {/* Accessible Confirmation Dialog (No window.confirm) */}
      {confirmModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[1px]"
          onClick={() => setConfirmModal(null)}
        >
          <div
            className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 id="modal-title" className="font-display text-lg font-bold text-slate-900">
              {confirmModal === 'submit'
                ? 'Xác nhận nộp bài kiểm tra?'
                : 'Làm lại toàn bộ bài luyện?'}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {confirmModal === 'submit'
                ? `Bạn vẫn còn ${unansweredCount} câu chưa trả lời. Sau khi nộp, hệ thống sẽ chấm điểm trên thang 10 và hiển thị đáp án chi tiết.`
                : 'Tất cả đáp án đã chọn, câu đã đánh dấu và đồng hồ làm bài sẽ được đặt lại về trạng thái ban đầu.'}
            </p>
            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmModal(null)}
                className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={confirmModal === 'submit' ? performSubmit : performResetAll}
                className={`rounded-lg px-4 py-2 text-sm font-semibold text-white transition-colors ${
                  confirmModal === 'submit'
                    ? 'bg-blue-700 hover:bg-blue-800'
                    : 'bg-rose-600 hover:bg-rose-700'
                }`}
              >
                {confirmModal === 'submit' ? 'Nộp bài ngay' : 'Xác nhận làm lại'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
