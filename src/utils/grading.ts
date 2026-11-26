import { Question, SectionId } from '../types/quiz';
import { QUESTIONS, SECTIONS } from '../data/questions';

export function normalizeAnswer(value: string): string {
  return value
    .replace(/[’‘]/g, "'")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

export function isQuestionAnswered(answer: string | undefined): boolean {
  return Boolean(answer && answer.trim().length > 0);
}

export function isQuestionCorrect(question: Question, userAnswer: string | undefined): boolean {
  if (!userAnswer) return false;
  const normalized = normalizeAnswer(userAnswer);
  if (!normalized) return false;

  if (question.type === 'multiple-choice') {
    return normalized === normalizeAnswer(question.correctAnswer);
  }

  const validList = question.acceptedAnswers?.length
    ? question.acceptedAnswers
    : [question.correctAnswer];

  return validList.some((ans) => normalizeAnswer(ans) === normalized);
}

export interface SectionStat {
  id: SectionId;
  title: string;
  range: string;
  total: number;
  answered: number;
  correct: number;
}

export interface ScoreSummary {
  totalQuestions: number;
  answeredCount: number;
  correctCount: number;
  scoreOutOf10: string;
  percentage: number;
  ratingLabel: string;
  sectionStats: SectionStat[];
}

export function calculateScoreSummary(answers: Record<number, string>): ScoreSummary {
  const totalQuestions = QUESTIONS.length;
  let answeredCount = 0;
  let correctCount = 0;

  for (const q of QUESTIONS) {
    const ans = answers[q.id];
    if (isQuestionAnswered(ans)) {
      answeredCount += 1;
      if (isQuestionCorrect(q, ans)) {
        correctCount += 1;
      }
    }
  }

  const rawScore = (correctCount / totalQuestions) * 10;
  const scoreOutOf10 = rawScore.toFixed(2).replace(/\.00$/, '.0');
  const percentage = Math.round((correctCount / totalQuestions) * 100);

  let ratingLabel = 'Cần ôn tập thêm';
  if (rawScore >= 9) ratingLabel = 'Xuất sắc';
  else if (rawScore >= 8) ratingLabel = 'Giỏi';
  else if (rawScore >= 6.5) ratingLabel = 'Khá';
  else if (rawScore >= 5) ratingLabel = 'Trung bình';

  const sectionStats: SectionStat[] = SECTIONS.map((sec) => {
    const secQuestions = QUESTIONS.filter((q) => q.section === sec.id);
    const answered = secQuestions.filter((q) => isQuestionAnswered(answers[q.id])).length;
    const correct = secQuestions.filter((q) => isQuestionCorrect(q, answers[q.id])).length;
    return {
      id: sec.id,
      title: sec.title,
      range: sec.range,
      total: secQuestions.length,
      answered,
      correct,
    };
  });

  return {
    totalQuestions,
    answeredCount,
    correctCount,
    scoreOutOf10,
    percentage,
    ratingLabel,
    sectionStats,
  };
}

export function formatDuration(seconds: number): string {
  const safeSeconds = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safeSeconds / 60);
  const secs = safeSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
