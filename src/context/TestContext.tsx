import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { TestState, TestAction, AppPage } from '../types';

const initialState: TestState = {
  currentPage: 'home',
  testMode: null,
  currentQuestionIndex: 0,
  answers: [],
  result: null,
  startTime: null,
};

function testReducer(state: TestState, action: TestAction): TestState {
  switch (action.type) {
    case 'SELECT_MODE':
      return {
        ...state,
        testMode: action.payload,
        currentPage: 'test' as AppPage,
        currentQuestionIndex: 0,
        answers: [],
        result: null,
        startTime: Date.now(),
      };

    case 'ANSWER_QUESTION': {
      const existingIndex = state.answers.findIndex(
        (a) => a.questionId === action.payload.questionId
      );
      const newAnswers = [...state.answers];
      if (existingIndex >= 0) {
        newAnswers[existingIndex] = action.payload;
      } else {
        newAnswers.push(action.payload);
      }
      return {
        ...state,
        answers: newAnswers,
      };
    }

    case 'NEXT_QUESTION':
      return {
        ...state,
        currentQuestionIndex: state.currentQuestionIndex + 1,
      };

    case 'PREV_QUESTION':
      return {
        ...state,
        currentQuestionIndex: Math.max(0, state.currentQuestionIndex - 1),
      };

    case 'GO_TO_QUESTION':
      return {
        ...state,
        currentQuestionIndex: action.payload,
      };

    case 'SUBMIT_TEST':
      return {
        ...state,
        currentPage: 'result' as AppPage,
        result: action.payload,
      };

    case 'RESET':
      return { ...initialState };

    default:
      return state;
  }
}

interface TestContextType {
  state: TestState;
  dispatch: React.Dispatch<TestAction>;
}

const TestContext = createContext<TestContextType | undefined>(undefined);

export function TestProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(testReducer, initialState);

  return (
    <TestContext.Provider value={{ state, dispatch }}>
      {children}
    </TestContext.Provider>
  );
}

export function useTest(): TestContextType {
  const context = useContext(TestContext);
  if (context === undefined) {
    throw new Error('useTest must be used within a TestProvider');
  }
  return context;
}
