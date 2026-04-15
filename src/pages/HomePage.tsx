import { motion } from 'framer-motion';
import { useTest } from '../context/TestContext';
import { TestMode } from '../types';
import { Brain, Clock, Zap, Target, Users, Lightbulb } from 'lucide-react';

const testModes: { mode: TestMode; title: string; questions: number; time: string; desc: string; icon: React.ReactNode; recommended?: boolean }[] = [
  {
    mode: 'quick',
    title: '快速测试',
    questions: 28,
    time: '约5分钟',
    desc: '适合想要快速了解自己人格类型的人群',
    icon: <Zap className="w-6 h-6" />,
  },
  {
    mode: 'standard',
    title: '标准测试',
    questions: 48,
    time: '约10分钟',
    desc: '平衡准确性与测试时长，推荐使用',
    icon: <Target className="w-6 h-6" />,
    recommended: true,
  },
  {
    mode: 'full',
    title: '完整测试',
    questions: 93,
    time: '约20分钟',
    desc: '最全面详细的测评，提供更精确的结果',
    icon: <Brain className="w-6 h-6" />,
  },
];

const dimensionInfo = [
  {
    title: 'E / I',
    subtitle: '外向 · 内向',
    desc: '注意力的方向和精力的来源',
    color: 'bg-blue-500',
    lightColor: 'bg-blue-100 dark:bg-blue-900/30',
    icon: <Users className="w-5 h-5" />,
  },
  {
    title: 'S / N',
    subtitle: '感觉 · 直觉',
    desc: '获取信息的方式',
    color: 'bg-green-500',
    lightColor: 'bg-green-100 dark:bg-green-900/30',
    icon: <Lightbulb className="w-5 h-5" />,
  },
  {
    title: 'T / F',
    subtitle: '思考 · 情感',
    desc: '做决定的方式',
    color: 'bg-orange-500',
    lightColor: 'bg-orange-100 dark:bg-orange-900/30',
    icon: <Target className="w-5 h-5" />,
  },
  {
    title: 'J / P',
    subtitle: '判断 · 知觉',
    desc: '对待外部世界的方式',
    color: 'bg-purple-500',
    lightColor: 'bg-purple-100 dark:bg-purple-900/30',
    icon: <Clock className="w-5 h-5" />,
  },
];

export function HomePage() {
  const { dispatch } = useTest();

  const handleStartTest = (mode: TestMode) => {
    dispatch({ type: 'SELECT_MODE', payload: mode });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-100/50 dark:from-primary-900 dark:via-primary-800 dark:to-primary-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-200/30 dark:bg-primary-700/20 rounded-full blur-3xl" />
          <div className="absolute top-40 -left-20 w-60 h-60 bg-accent-light/20 dark:bg-accent/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-40 h-40 bg-primary-300/20 dark:bg-primary-600/10 rounded-full blur-2xl" />
        </div>

        <div className="relative max-w-6xl mx-auto px-6 py-20 md:py-32">
          {/* Header Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-center mb-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100/80 dark:bg-primary-800/60 backdrop-blur-sm rounded-full border border-primary-200 dark:border-primary-700">
              <Brain className="w-4 h-4 text-primary-600 dark:text-primary-300" />
              <span className="text-sm font-medium text-primary-700 dark:text-primary-300">
                基于荣格心理学理论
              </span>
            </div>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold text-center text-primary-900 dark:text-primary-100 mb-6"
          >
            探索你的人格类型
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-center text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-16"
          >
            MBTI人格测试基于卡尔·荣格的心理类型理论，通过四个维度帮助你了解自己的性格特点、思维方式和行为模式
          </motion.p>

          {/* Dimension Cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto"
          >
            {dimensionInfo.map((dim, index) => (
              <motion.div
                key={dim.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className={`${dim.lightColor} rounded-2xl p-5 text-center border border-primary-200/50 dark:border-primary-700/30`}
              >
                <div className="flex justify-center mb-3">
                  <div className={`w-12 h-12 ${dim.color} rounded-xl flex items-center justify-center text-white shadow-lg`}>
                    {dim.icon}
                  </div>
                </div>
                <h3 className="text-lg font-bold text-primary-800 dark:text-primary-200 mb-1">
                  {dim.title}
                </h3>
                <p className="text-sm font-medium text-primary-600/80 dark:text-primary-400/80 mb-2">
                  {dim.subtitle}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {dim.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Theory Introduction */}
      <section className="py-16 bg-white/50 dark:bg-primary-800/30 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-primary-900 dark:text-primary-100 mb-4">
              关于 MBTI
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              MBTI（Myers-Briggs Type Indicator）是一种自我报告式的人格评估工具，由Katharine Cook Briggs和Isabel Briggs Myers在卡尔·荣格的心理类型理论基础上开发
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-6 bg-primary-50/80 dark:bg-primary-800/40 rounded-2xl"
            >
              <h3 className="text-lg font-semibold text-primary-800 dark:text-primary-200 mb-3">
                荣格心理类型理论
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                1921年，瑞士心理学家卡尔·荣格在《心理类型》一书中提出了人格类型学说。他认为人的心理可以按照注意力的方向（外向/内向）和认知判断的方式分为不同的类型。这一理论为MBTI的诞生奠定了基础。
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-6 bg-primary-50/80 dark:bg-primary-800/40 rounded-2xl"
            >
              <h3 className="text-lg font-semibold text-primary-800 dark:text-primary-200 mb-3">
                四个维度与16种人格
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                MBTI通过四个维度将人格分为16种类型：外向(E)或内向(I)、感觉(S)或直觉(N)、思考(T)或情感(F)、判断(J)或知觉(P)。每个人格类型都有其独特的特点、优势和成长方向。
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Test Mode Selection */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-primary-900 dark:text-primary-100 mb-4">
              选择你的测试
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              三种不同题量的测试任你选择，找到最适合你的方式
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testModes.map((mode, index) => (
              <motion.div
                key={mode.mode}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className={`relative ${mode.recommended ? 'md:-mt-4 md:mb-[-16px]' : ''}`}
              >
                {mode.recommended && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                    <span className="px-4 py-1 bg-accent text-white text-xs font-medium rounded-full shadow-lg">
                      推荐
                    </span>
                  </div>
                )}
                <div
                  className={`h-full p-6 rounded-3xl border-2 transition-all duration-300 cursor-pointer ${
                    mode.recommended
                      ? 'bg-white dark:bg-primary-800/60 border-primary-400 dark:border-primary-500 shadow-xl shadow-primary-500/10'
                      : 'bg-white/80 dark:bg-primary-800/40 border-primary-200 dark:border-primary-700/50 hover:border-primary-300 dark:hover:border-primary-500/50 hover:shadow-lg'
                  }`}
                  onClick={() => handleStartTest(mode.mode)}
                >
                  <div
                    className={`w-14 h-14 ${mode.recommended ? 'bg-primary-500' : 'bg-primary-100 dark:bg-primary-700/50'} rounded-2xl flex items-center justify-center text-primary-600 dark:text-primary-300 mb-5`}
                  >
                    {mode.icon}
                  </div>
                  <h3 className="text-xl font-bold text-primary-900 dark:text-primary-100 mb-2">
                    {mode.title}
                  </h3>
                  <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-3">
                    <span className="flex items-center gap-1">
                      <Brain className="w-4 h-4" />
                      {mode.questions}题
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {mode.time}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {mode.desc}
                  </p>
                  <div
                    className={`mt-6 py-3 text-center font-medium rounded-xl transition-colors ${
                      mode.recommended
                        ? 'bg-primary-500 text-white hover:bg-primary-600'
                        : 'bg-primary-100 dark:bg-primary-700/50 text-primary-700 dark:text-primary-300 hover:bg-primary-200 dark:hover:bg-primary-600/50'
                    }`}
                  >
                    开始测试
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-primary-100 dark:border-primary-800">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            本测试仅供参考，不作为专业心理诊断依据
          </p>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
            基于荣格心理类型理论 · MBTI人格测试
          </p>
        </div>
      </footer>
    </div>
  );
}
