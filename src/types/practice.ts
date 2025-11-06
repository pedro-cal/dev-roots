export type QuestionType = 'open-ended' | 'mcq';

export type Question = {
  id: string;
  section: 'Open-Ended' | 'Code Reading' | 'Billing' | 'Architecture' | 'Theory';
  type: QuestionType;
  question: string;
  code?: string;
  choices?: { id: string; text: string }[];
  correctChoiceId?: string;
  answer?: string;
  explanation: string;
  tags?: string[];
};

export type QuestionSet = {
  title: string;
  total: number;
  items: Question[];
};

export type PracticeSession = {
  id: string;
  title: string;
  description: string;
  totalQuestions: number;
  dataFile: string;
};

