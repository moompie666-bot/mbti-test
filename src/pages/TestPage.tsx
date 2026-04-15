import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useTest } from '../context/TestContext';
import { questionsQuick } from '../data/questions-quick';
import { questionsStandard } from '../data/questions-standard';
import { questionsFull } from '../data/questions-full';
import { calculateResult } from '../utils/scoring';
import { QuestionCard } from '../components/QuestionCard';
import { ProgressBar } from '../components/ProgressBar';
import { ArrowLeft, ArrowRight, Send } from 'lucide-react';

export function TestPage() {
  const { state, dispatch } = useTest();
  const [direction, setDirection] = useState(1);
  const [elapsedTime, setElapsedTime] = useState(0);

  const questions = useMemo(() => {
    switch (state.testMode) {
      case 'quick':
        return questionsQuick;
      case 'standard':
        return questionsStandard;
      case 'full':
        return questionsFull;
      default:
        return questionsQuick;
    }
  }, [state.testMode]);

  const currentQuestion = questions[state.currentQuestionIndex];
  const totalQuestions = questions.length;
  const answeredCount = state.answers.length;
  const isLastQuestion = state.currentQuestionIndex === totalQuestions - 1;
  const allAnswered = answeredCount === totalQuestions;

  // Timer
  useEffect(() => {
    if (!state.startTime) return;

    const startTime = state.startTime;
    const interval = setInterval(() => {
      setElapsedTime(Math.floor((Date.now() - startTime) / 1000));
    }, 1000);

    return () => clearInterval(interval);
  }, [state.startTime]);

  const currentAnswer = state.answers.find(
    (a) => a.questionId === currentQuestion.id
  );

  const handleSelectAnswer = (polarity: 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P') => {
    dispatch({
      type: 'ANSWER_QUESTION',
      payload: { questionId: currentQuestion.id, selectedPolarity: polarity },
    });
  };

  const handleNext = () => {
    if (!isLastQuestion) {
      setDirection(1);
      dispatch({ type: 'NEXT_QUESTION' });
    }
  };

  const handlePrev = () => {
    if (state.currentQuestionIndex > 0) {
      setDirection(-1);
      dispatch({ type: 'PREV_QUESTION' });
    }
  };

  const handleSubmit = () => {
    const result = calculateResult(questions, state.answers);
    dispatch({ type: 'SUBMIT_TEST', payload: result });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-100/50 dark:from-primary-900 dark:via-primary-800 dark:to-primary-900">
      {/* Top Bar */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-primary-800/80 backdrop-blur-md border-b border-primary-100 dark:border-primary-700/50 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <ProgressBar
            current={state.currentQuestionIndex + 1}
            total={totalQuestions}
            showTime={true}
            elapsedTime={elapsedTime}
          />
        </div>
      </header>

      {/* Question Area */}
      <main className="max-w-4xl mx-auto px-4 py-8 md:py-12">
        <QuestionCard
          question={currentQuestion}
          selectedAnswer={currentAnswer?.selectedPolarity ?? null}
          onSelectAnswer={handleSelectAnswer}
          questionNumber={state.currentQuestionIndex + 1}
          totalQuestions={totalQuestions}
          direction={direction}
        />

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8 max-w-2xl mx-auto">
          <button
            onClick={handlePrev}
            disabled={state.currentQuestionIndex === 0}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
              state.currentQuestionIndex === 0
                ? 'text-gray-300 cursor-not-allowed'
                : 'text-primary-600 dark:text-primary-400 hover:bg-primary-100 dark:hover:bg-primary-700/50'
            }`}
          >
            <ArrowLeft className="w-5 h-5" />
            上一题
          </button>

          <div className="text-sm text-gray-500 dark:text-gray-400">
            {answeredCount} / {totalQuestions} 已答
          </div>

          {isLastQuestion ? (
            <button
              onClick={handleSubmit}
              disabled={!allAnswered}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
                allAnswered
                  ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white hover:shadow-lg hover:shadow-primary-500/30 hover:-translate-y-0.5'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
              }`}
            >
              提交测试
              <Send className="w-5 h-5" />
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-medium bg-gradient-to-r from-primary-500 to-primary-600 text-white hover:shadow-lg hover:shadow-primary-500/30 hover:-translate-y-0.5 transition-all"
            >
              下一题
              <ArrowRight className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Question Quick Nav */}
        <div className="mt-8 p-4 bg-white/60 dark:bg-primary-800/40 rounded-2xl backdrop-blur-sm">
          <div className="text-xs text-gray-500 dark:text-gray-400 mb-3 text-center">
            点击切换题目
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {questions.map((q, index) => {
              const isAnswered = state.answers.some((a) => a.questionId === q.id);
              const isCurrent = index === state.currentQuestionIndex;
              return (
                <button
                  key={q.id}
                  onClick={() => {
                    setDirection(index > state.currentQuestionIndex ? 1 : -1);
                    dispatch({ type: 'GO_TO_QUESTION', payload: index });
                  }}
                  className={`w-8 h-8 rounded-lg text-xs font-medium transition-all ${
                    isCurrent
                      ? 'bg-primary-500 text-white shadow-md'
                      : isAnswered
                      ? 'bg-primary-100 dark:bg-primary-700/50 text-primary-700 dark:text-primary-300 hover:bg-primary-200 dark:hover:bg-primary-600/50'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  {index + 1}
                </button>
              );
            })}
          </div>
        </div>
      </main>

      {/* Bottom Decoration */}
      <div className="fixed bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white/50 to-transparent dark:from-primary-900/50 pointer-events-none" />
    </div>
  );
}
