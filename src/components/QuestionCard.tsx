import { motion } from 'framer-motion';
import { Question, Polarity } from '../types';
import { Check } from 'lucide-react';

interface QuestionCardProps {
  question: Question;
  selectedAnswer: Polarity | null;
  onSelectAnswer: (polarity: Polarity) => void;
  questionNumber: number;
  totalQuestions: number;
  direction: number;
}

const dimensionLabels: Record<string, { label: string; color: string }> = {
  EI: { label: '外向/内向', color: 'bg-blue-500' },
  SN: { label: '感觉/直觉', color: 'bg-green-500' },
  TF: { label: '思考/情感', color: 'bg-orange-500' },
  JP: { label: '判断/知觉', color: 'bg-purple-500' },
};

export function QuestionCard({
  question,
  selectedAnswer,
  onSelectAnswer,
  questionNumber,
  totalQuestions,
  direction,
}: QuestionCardProps) {
  const dimInfo = dimensionLabels[question.dimension];

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
    }),
  };

  return (
    <motion.div
      key={question.id}
      custom={direction}
      variants={variants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="w-full max-w-2xl mx-auto"
    >
      <div className="bg-white/95 dark:bg-primary-800/50 backdrop-blur-sm rounded-3xl shadow-xl border border-primary-100 dark:border-primary-700/50 overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-primary-50 to-primary-100/50 dark:from-primary-800/30 dark:to-primary-700/30 border-b border-primary-100 dark:border-primary-700/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {questionNumber} / {totalQuestions}
              </span>
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium text-white ${dimInfo.color}`}>
                <span className="w-1.5 h-1.5 bg-white/80 rounded-full" />
                {dimInfo.label}
              </span>
            </div>
          </div>
        </div>

        {/* Question */}
        <div className="p-8">
          <h2 className="text-xl md:text-2xl font-medium text-primary-900 dark:text-primary-100 leading-relaxed text-center mb-10">
            {question.text}
          </h2>

          {/* Options */}
          <div className="space-y-4">
            {/* Option A */}
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onSelectAnswer(question.optionA.polarity)}
              className={`w-full p-5 rounded-2xl border-2 transition-all duration-300 text-left ${
                selectedAnswer === question.optionA.polarity
                  ? 'border-primary-500 bg-primary-50 dark:bg-primary-700/30 shadow-lg shadow-primary-500/20'
                  : 'border-primary-200 dark:border-primary-600/30 bg-white dark:bg-primary-800/20 hover:border-primary-300 dark:hover:border-primary-500/50 hover:bg-primary-50/50 dark:hover:bg-primary-700/20'
              }`}
            >
              <div className="flex items-center gap-4">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg font-bold transition-colors ${
                    selectedAnswer === question.optionA.polarity
                      ? 'bg-primary-500 text-white'
                      : 'bg-primary-100 dark:bg-primary-700/50 text-primary-600 dark:text-primary-300'
                  }`}
                >
                  A
                </div>
                <span className={`flex-1 text-base md:text-lg ${
                  selectedAnswer === question.optionA.polarity
                    ? 'text-primary-800 dark:text-primary-100 font-medium'
                    : 'text-primary-700 dark:text-primary-200'
                }`}>
                  {question.optionA.text}
                </span>
                {selectedAnswer === question.optionA.polarity && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center"
                  >
                    <Check className="w-4 h-4 text-white" />
                  </motion.div>
                )}
              </div>
            </motion.button>

            {/* Option B */}
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onSelectAnswer(question.optionB.polarity)}
              className={`w-full p-5 rounded-2xl border-2 transition-all duration-300 text-left ${
                selectedAnswer === question.optionB.polarity
                  ? 'border-primary-500 bg-primary-50 dark:bg-primary-700/30 shadow-lg shadow-primary-500/20'
                  : 'border-primary-200 dark:border-primary-600/30 bg-white dark:bg-primary-800/20 hover:border-primary-300 dark:hover:border-primary-500/50 hover:bg-primary-50/50 dark:hover:bg-primary-700/20'
              }`}
            >
              <div className="flex items-center gap-4">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg font-bold transition-colors ${
                    selectedAnswer === question.optionB.polarity
                      ? 'bg-primary-500 text-white'
                      : 'bg-primary-100 dark:bg-primary-700/50 text-primary-600 dark:text-primary-300'
                  }`}
                >
                  B
                </div>
                <span className={`flex-1 text-base md:text-lg ${
                  selectedAnswer === question.optionB.polarity
                    ? 'text-primary-800 dark:text-primary-100 font-medium'
                    : 'text-primary-700 dark:text-primary-200'
                }`}>
                  {question.optionB.text}
                </span>
                {selectedAnswer === question.optionB.polarity && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center"
                  >
                    <Check className="w-4 h-4 text-white" />
                  </motion.div>
                )}
              </div>
            </motion.button>
          </div>
        </div>

        {/* Hint */}
        <div className="px-6 py-3 bg-primary-50/50 dark:bg-primary-800/20 border-t border-primary-100 dark:border-primary-700/30">
          <p className="text-xs text-center text-gray-400">
            选择最接近你真实想法的选项，没有对错之分
          </p>
        </div>
      </div>
    </motion.div>
  );
}
