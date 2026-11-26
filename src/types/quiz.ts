export type QuestionType = 'multiple-choice' | 'fill-blank';

export type SectionId = 'phonetics' | 'grammar' | 'fill-in' | 'reading';

export interface SectionInfo {
  id: SectionId;
  title: string;
  subtitle: string;
  range: string;
}

export interface Question {
  id: number;
  section: SectionId;
  type: QuestionType;
  topic: string;
  prompt: string;
  /** Optional underlined part markup using `...` inside [u]...[/u] for phonetics questions */
  options?: {
    key: 'A' | 'B' | 'C' | 'D';
    text: string;
    underlinedSegment?: string;
  }[];
  /** For multiple choice: 'A' | 'B' | 'C' | 'D'. For fill-blank: primary answer */
  correctAnswer: string;
  /** Additional accepted answers for fill-in-the-blank (case-insensitive) */
  acceptedAnswers?: string[];
  /** Optional short clue shown next to fill-in-the-blank (e.g. word root or part of speech) */
  blankHint?: string;
  explanation: string;
}

export type AppMode = 'practice' | 'exam';
export type ActiveTab = 'test' | 'grammar' | 'results';
export type FilterType = 'all' | 'multiple-choice' | 'fill-blank';
