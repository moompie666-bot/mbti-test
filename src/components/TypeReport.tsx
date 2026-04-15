import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PersonalityType, TestResult } from '../types';
import {
  ChevronDown,
  Sparkles,
  ThumbsUp,
  ThumbsDown,
  Briefcase,
  Users,
  TrendingUp,
  Brain,
  Home,
  Zap,
} from 'lucide-react';
import {
  getIntensityLevel,
  getIntensityLabel,
  getIntensityColor,
} from '../utils/personalizedDescription';

interface TypeReportProps {
  type: PersonalityType;
  result: TestResult;
}

// 根据维度强度生成个性化的认知功能描述
function getPersonalizedCognitiveDescription(
  funcKey: 'dominant' | 'auxiliary' | 'tertiary' | 'inferior',
  type: PersonalityType,
  result: TestResult
): string {
  const cf = type.cognitiveFunctions[funcKey];
  const dimMap: Record<string, 'EI' | 'SN' | 'TF' | 'JP'> = {
    '内倾直觉': 'EI',
    '外倾直觉': 'SN',
    '内倾思考': 'TF',
    '外倾思考': 'JP',
    '内倾情感': 'TF',
    '外倾情感': 'JP',
    '内倾感觉': 'SN',
    '外倾感觉': 'EI',
  };

  // 提取认知功能对应的维度
  const dimKey = dimMap[cf.name];
  if (!dimKey) return cf.description;

  const score = result.dimensions[dimKey];
  const pctMax = Math.max(score.left, score.right);
  const level = getIntensityLevel(pctMax);
  const domLabel = dimKey === 'EI' ? (score.left >= score.right ? 'E' : 'I') :
                   dimKey === 'SN' ? (score.left >= score.right ? 'S' : 'N') :
                   dimKey === 'TF' ? (score.left >= score.right ? 'T' : 'F') :
                   (score.left >= score.right ? 'J' : 'P');

  // 根据功能位置和维度强度生成个性化描述
  const levelDesc: Record<string, string> = {
    very_high: '极强',
    high: '较强',
    moderate: '中等',
    balanced: '一般',
  };

  const funcDesc: Record<string, Record<string, string>> = {
    dominant: {
      very_high: `你的主导功能${cf.name}极为强大（${domLabel} ${pctMax}%），
        这是你人格的核心驱动力。你几乎本能地运用这一功能，
        它塑造了你看待世界的主要方式。这个功能在你人生的大部分时间里都在主导你的决策，
        使你在相关领域表现出远超常人的天赋。`,
      high: `你的主导功能${cf.name}表现得相当突出（${domLabel} ${pctMax}%），
        是你人格的中坚力量。这个功能在大多数情况下能很好地为你服务，
        但不像极强倾向者那样几乎成为本能。它为你提供了稳定的认知优势。`,
      moderate: `你的主导功能${cf.name}发展得较为充分（${domLabel} ${pctMax}%），
        是你人格的重要组成部分。这个功能能够在需要时被有效调用，
        但有时候可能需要你有意识地调动它。`,
      balanced: `你的主导功能${cf.name}处于均衡状态（${domLabel} ${pctMax}%）。
        这意味着你对这个功能的运用是弹性的——你可以根据情境灵活调用它，
        而不会被它过度主导。这是一个成熟型人格的标志。`,
    },
    auxiliary: {
      very_high: `你的辅助功能${cf.name}发展极强（${domLabel} ${pctMax}%），
        这让你在主导功能之外拥有了极为强大的第二认知支柱。
        这种双强的组合使你在需要两种功能的复杂情境中如鱼得水。`,
      high: `你的辅助功能${cf.name}发展良好（${domLabel} ${pctMax}%），
        是主导功能的有力补充。这个功能帮助你平衡单一功能的局限性，
        让你看问题更加全面。`,
      moderate: `你的辅助功能${cf.name}处于中等发展水平（${domLabel} ${pctMax}%），
        在需要时能为你的主导功能提供一定支持。
        持续刻意练习可以帮助这个功能进一步发展成熟。`,
      balanced: `你的辅助功能${cf.name}发展相对均衡（${domLabel} ${pctMax}%），
        它能够灵活地为你的认知提供补充，而不会过度影响你的核心决策方式。`,
    },
    tertiary: {
      very_high: `你的第三功能${cf.name}出乎意料地强大（${domLabel} ${pctMax}%），
        通常这个位置的功能发展不会这么强。这可能意味着你有一种独特的认知模式，
        第三功能在某些情境下会积极涌现，带来意想不到的创造力。`,
      high: `你的第三功能${cf.name}发展得不错（${domLabel} ${pctMax}%），
        在主导和辅助功能之余，这个功能偶尔会给你带来惊喜，
        尤其在放松或压力情境下可能会有所表现。`,
      moderate: `你的第三功能${cf.name}处于自然发展状态（${domLabel} ${pctMax}%），
        这是大多数人在中年之前所处的阶段。它会在生活中偶尔露头，
        带来一些有价值的视角转换。`,
      balanced: `你的第三功能${cf.name}处于相对休眠状态（${domLabel} ${pctMax}%）。
        它目前不是你的主要认知工具，但通过有意识的练习，
        你可以在未来唤醒它的发展。`,
    },
    inferior: {
      very_high: `你的劣势功能${cf.name}竟然也相当强大（${domLabel} ${pctMax}%），
        这是一种相当罕见的人格配置。你的第四功能如此发展良好，
        意味着你在完全发展的道路上走得比大多数人更远。`,
      high: `你的劣势功能${cf.name}有一定发展（${domLabel} ${pctMax}%），
        这可能让你在压力情境下调用这个功能时不至于完全失控。
        当你感到安全时，这个功能有时会出人意料地发挥作用。`,
      moderate: `你的劣势功能${cf.name}处于典型的发展中状态（${domLabel} ${pctMax}%），
        这是大多数人四五十岁才可能开始真正发展的功能。
        认识到它的存在，是发展它的第一步。`,
      balanced: `你的劣势功能${cf.name}保持自然状态（${domLabel} ${pctMax}%），
        这是你人格中相对不发达的领域。在压力下，
        这个功能可能会以不成熟的形式爆发出来。`,
    },
  };

  return funcDesc[funcKey]?.[level] ?? cf.description;
}

interface Section {
  id: string;
  title: string;
  icon: React.ReactNode;
}

const sections: Section[] = [
  { id: 'traits', title: '核心特质', icon: <Sparkles className="w-5 h-5" /> },
  { id: 'strengths', title: '性格优势', icon: <ThumbsUp className="w-5 h-5" /> },
  { id: 'weaknesses', title: '性格劣势', icon: <ThumbsDown className="w-5 h-5" /> },
  { id: 'environments', title: '理想工作环境', icon: <Home className="w-5 h-5" /> },
  { id: 'careers', title: '适合职业', icon: <Briefcase className="w-5 h-5" /> },
  { id: 'relationships', title: '人际关系', icon: <Users className="w-5 h-5" /> },
  { id: 'growth', title: '成长建议', icon: <TrendingUp className="w-5 h-5" /> },
  { id: 'cognitive', title: '认知功能', icon: <Brain className="w-5 h-5" /> },
];

export function TypeReport({ type, result }: TypeReportProps) {
  const [openSection, setOpenSection] = useState<string>('traits');

  const toggleSection = (id: string) => {
    setOpenSection(openSection === id ? '' : id);
  };

  // 获取认知功能颜色映射
  const funcColors = ['bg-blue-500', 'bg-green-500', 'bg-orange-400', 'bg-purple-500'];
  const funcLabels: Record<string, string> = {
    dominant: '主导功能',
    auxiliary: '辅助功能',
    tertiary: '第三功能',
    inferior: '劣势功能',
  };

  const renderContent = (id: string) => {
    switch (id) {
      case 'traits':
        return (
          <div className="flex flex-wrap gap-2">
            {type.traits.map((trait, index) => (
              <motion.span
                key={trait}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className="px-4 py-2 bg-primary-50 dark:bg-primary-700/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium"
              >
                {trait}
              </motion.span>
            ))}
          </div>
        );
      case 'strengths':
        return (
          <ul className="space-y-3">
            {type.strengths.map((strength, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex items-start gap-3"
              >
                <span className="w-2 h-2 mt-2 rounded-full bg-green-400 flex-shrink-0" />
                <span className="text-gray-700 dark:text-gray-300">{strength}</span>
              </motion.li>
            ))}
          </ul>
        );
      case 'weaknesses':
        return (
          <ul className="space-y-3">
            {type.weaknesses.map((weakness, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex items-start gap-3"
              >
                <span className="w-2 h-2 mt-2 rounded-full bg-orange-400 flex-shrink-0" />
                <span className="text-gray-700 dark:text-gray-300">{weakness}</span>
              </motion.li>
            ))}
          </ul>
        );
      case 'environments':
        return (
          <div className="space-y-3">
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
              根据你的人格特质，以下工作环境能最大程度发挥你的优势：
            </p>
            {type.idealEnvironments.map((env, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06 }}
                className="flex items-start gap-3 p-3 bg-primary-50/60 dark:bg-primary-800/30 rounded-xl"
              >
                <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                <span className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">{env}</span>
              </motion.div>
            ))}
          </div>
        );
      case 'careers':
        return (
          <div className="space-y-4">
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
              基于你的人格类型和维度倾向，以下职业方向特别适合你：
            </p>
            <div className="grid grid-cols-2 gap-3">
              {type.careers.map((career, index) => (
                <motion.div
                  key={career}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="px-4 py-3 bg-primary-50 dark:bg-primary-700/20 rounded-xl text-sm text-primary-700 dark:text-primary-300 font-medium text-center"
                >
                  {career}
                </motion.div>
              ))}
            </div>
            {/* 根据维度强度给出个性化职业建议 */}
            <div className="mt-4 p-4 bg-accent/10 dark:bg-accent/20 rounded-xl border border-accent/20">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-4 h-4 text-accent" />
                <span className="text-sm font-semibold text-accent">个性化职业洞察</span>
              </div>
              <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                {generateCareerInsight(type, result)}
              </p>
            </div>
          </div>
        );
      case 'relationships':
        return (
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            {type.relationships}
          </p>
        );
      case 'growth':
        return (
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            {type.growth}
          </p>
        );
      case 'cognitive':
        return (
          <div className="space-y-4">
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
              MBTI 的认知功能理论认为，每个人格类型由四个认知功能组成，
              它们按发展程度分为主导、辅助、第三和劣势。以下解读结合了你的维度测试结果：
            </p>
            {(['dominant', 'auxiliary', 'tertiary', 'inferior'] as const).map((funcKey, index) => (
              <motion.div
                key={funcKey}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                className="p-4 bg-primary-50/50 dark:bg-primary-800/30 rounded-xl"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className={`w-2 h-2 rounded-full ${funcColors[index]}`} />
                  <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                    {funcLabels[funcKey]}
                  </span>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${funcColors[index].replace('bg-', 'bg-').replace('500', '100').replace('400', '100')} ${funcColors[index].replace('bg-', 'text-').replace('500', '600').replace('400', '500')}`}>
                    {type.cognitiveFunctions[funcKey].name}
                  </span>
                </div>
                <div className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                  {getPersonalizedCognitiveDescription(funcKey, type, result)}
                </div>
              </motion.div>
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-3">
      {sections.map((section) => (
        <div
          key={section.id}
          className="bg-white/90 dark:bg-primary-800/40 backdrop-blur-sm rounded-2xl border border-primary-100 dark:border-primary-700/30 overflow-hidden shadow-sm"
        >
          <button
            onClick={() => toggleSection(section.id)}
            className="w-full px-6 py-4 flex items-center justify-between hover:bg-primary-50/50 dark:hover:bg-primary-700/20 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary-100 dark:bg-primary-700/50 flex items-center justify-center text-primary-600 dark:text-primary-300">
                {section.icon}
              </div>
              <span className="text-lg font-medium text-primary-800 dark:text-primary-100">
                {section.title}
              </span>
            </div>
            <motion.div
              animate={{ rotate: openSection === section.id ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronDown className="w-5 h-5 text-gray-400" />
            </motion.div>
          </button>

          <AnimatePresence>
            {openSection === section.id && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="px-6 pb-6 pt-2">
                  {renderContent(section.id)}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

// 生成个性化职业洞察
function generateCareerInsight(type: PersonalityType, result: TestResult): string {
  const ei = result.dimensions.EI;
  const sn = result.dimensions.SN;
  const tf = result.dimensions.TF;
  const jp = result.dimensions.JP;

  const eiDom = ei.left >= ei.right ? 'E' : 'I';
  const snDom = sn.left >= sn.right ? 'S' : 'N';
  const tfDom = tf.left >= tf.right ? 'T' : 'F';
  const jpDom = jp.left >= jp.right ? 'J' : 'P';

  const eiPct = Math.max(ei.left, ei.right);
  const snPct = Math.max(sn.left, sn.right);
  const tfPct = Math.max(tf.left, tf.right);
  const jpPct = Math.max(jp.left, jp.right);

  // 社交偏好
  const socialInsight = eiDom === 'E'
    ? eiPct >= 80 ? '你天然的社交能量极强，在需要大量人际互动的环境中会如鱼得水，比如销售、演讲、团队管理等角色。'
      : eiPct >= 65 ? '你善于社交，在需要沟通协调的岗位上能发挥优势，但也享受独处思考的时间。'
      : '你具备良好的社交灵活性，既能在团队中协作，也能在独立工作中表现出色。'
    : eiPct >= 80 ? '深度独立工作的环境最适合你，比如研究、写作、编程等需要专注的职业。'
      : eiPct >= 65 ? '你偏好独立深度工作，但在必要的社交场合也能良好表现。'
      : '你能根据需要在社交与独处间灵活切换，这是现代职场中珍贵的适应能力。';

  // 信息获取
  const infoInsight = snDom === 'S'
    ? snPct >= 80 ? '你对细节和数据有天然的敏感度，适合需要精准执行和质量把控的工作。'
      : snPct >= 65 ? '你脚踏实地，注重可落地的方案，在需要务实分析的场景中表现出色。'
      : '你能兼顾现实细节与创新可能，在复杂环境中做出全面判断。'
    : snPct >= 80 ? '你擅长发现模式和可能性，在创新、战略、研发等领域有天然优势。'
      : snPct >= 65 ? '你善于抽象思考和创新，但也能在必要时关注现实细节。'
      : '你的信息获取方式灵活，能在具体与抽象之间找到平衡点。';

  // 决策风格
  const decisionInsight = tfDom === 'T'
    ? tfPct >= 80 ? '你的决策以逻辑和分析为基础，在需要客观判断的专业领域（法律、金融、工程）有优势。'
      : tfPct >= 65 ? '你善于理性分析，但也会考虑情感因素，在需要既客观又有人情味的岗位上表现优异。'
      : '你能灵活运用逻辑和情感进行决策，在复杂的人际场景中得心应手。'
    : tfPct >= 80 ? '你以价值观和他人感受为核心，在需要同理心的领域（咨询、教育、医疗）有天然优势。'
      : tfPct >= 65 ? '你重视人际和谐，在需要协调多方利益的岗位上表现突出。'
      : '你的决策风格兼顾逻辑与情感，能在理性与感性之间找到最佳平衡点。';

  // 工作方式
  const workStyleInsight = jpDom === 'J'
    ? jpPct >= 80 ? '你偏好有计划、有结构的工作方式，在需要项目管理、流程优化的岗位上如鱼得水。'
      : jpPct >= 65 ? '你注重目标达成，但也能适应必要的灵活调整。'
      : '你能在计划性与开放性之间灵活切换，在需要同时管理多项任务的环境中表现出色。'
    : jpPct >= 80 ? '你享受自由度和不确定性，在需要创新、应变能力的岗位上更能发挥优势。'
      : jpPct >= 65 ? '你灵活适应变化，在需要快速响应和多线程处理的工作中表现出色。'
      : '你能根据情境需要调整工作节奏，这种灵活性在复杂多变的现代职场中非常珍贵。';

  return `${socialInsight} ${infoInsight} ${decisionInsight} ${workStyleInsight}`;
}
