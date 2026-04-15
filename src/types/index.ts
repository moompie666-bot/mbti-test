// MBTI 核心类型定义

export type Dimension = 'EI' | 'SN' | 'TF' | 'JP';
export type Polarity = 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';

export type TestMode = 'quick' | 'standard' | 'full';
export type AppPage = 'home' | 'test' | 'result';

export interface QuestionOption {
  text: string;
  polarity: Polarity;
}

export interface Question {
  id: number;
  dimension: Dimension;
  text: string;
  optionA: QuestionOption;
  optionB: QuestionOption;
}

export interface Answer {
  questionId: number;
  selectedPolarity: Polarity;
}

export interface DimensionScore {
  left: number;   // E, S, T, J 的得分百分比
  right: number;  // I, N, F, P 的得分百分比
  leftLabel: Polarity;
  rightLabel: Polarity;
}

export interface TestResult {
  type: string; // 如 "INTJ"
  dimensions: {
    EI: DimensionScore;
    SN: DimensionScore;
    TF: DimensionScore;
    JP: DimensionScore;
  };
}

export interface CognitiveFunction {
  name: string;
  description: string;
}

export interface PersonalityType {
  code: string;
  name: string;
  alias: string;
  emoji: string;
  description: string;
  traits: string[];
  strengths: string[];
  weaknesses: string[];
  careers: string[];
  idealEnvironments: string[]; // 新增：理想工作环境描述列表
  relationships: string;
  growth: string;
  cognitiveFunctions: {
    dominant: CognitiveFunction;
    auxiliary: CognitiveFunction;
    tertiary: CognitiveFunction;
    inferior: CognitiveFunction;
  };
}

// Context 相关类型
export interface TestState {
  currentPage: AppPage;
  testMode: TestMode | null;
  currentQuestionIndex: number;
  answers: Answer[];
  result: TestResult | null;
  startTime: number | null;
}

export type TestAction =
  | { type: 'SELECT_MODE'; payload: TestMode }
  | { type: 'ANSWER_QUESTION'; payload: Answer }
  | { type: 'NEXT_QUESTION' }
  | { type: 'PREV_QUESTION' }
  | { type: 'GO_TO_QUESTION'; payload: number }
  | { type: 'SUBMIT_TEST'; payload: TestResult }
  | { type: 'RESET' };
