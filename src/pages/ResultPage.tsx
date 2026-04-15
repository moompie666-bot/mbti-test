import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTest } from '../context/TestContext';
import { getPersonalityType } from '../data/personality-types';
import { DimensionBarChart } from '../components/DimensionBarChart';
import { RadarChartComponent } from '../components/RadarChart';
import { TypeReport } from '../components/TypeReport';
import { RefreshCw, Share2, Home, Wand2 } from 'lucide-react';
import {
  getAllDimensionDescriptions,
  getIntensityLevel,
  getIntensityLabel,
  getIntensityColor,
} from '../utils/personalizedDescription';

// 职业发展建议生成器
function generateCareerDevelopmentAdvice(result: ReturnType<typeof useTest>['state']['result']): {
  title: string;
  content: string;
}[] {
  if (!result) return [];

  const { dimensions } = result;
  const advices: { title: string; content: string }[] = [];

  // 根据 E/I 强度建议
  const eiPct = Math.max(dimensions.EI.left, dimensions.EI.right);
  const eiDom = dimensions.EI.left >= dimensions.EI.right ? 'E' : 'I';
  const eiLevel = getIntensityLevel(eiPct);

  if (eiDom === 'E' && eiPct >= 80) {
    advices.push({
      title: '🔴 善用你的社交动员力',
      content: `你的外向倾向极强（E ${eiPct}%），这是你最天然的职业资产。
        在需要动员团队、快速建立人际网络、推动多方协作的角色中，
        你几乎不需要刻意努力就能表现得比大多数人出色。
        建议主动寻找需要大量人际互动的工作——演讲、培训、项目统筹、
        销售与业务拓展等方向会让你能量充沛，而非消耗。`,
    });
  } else if (eiDom === 'E' && eiPct >= 65) {
    advices.push({
      title: '🟠 平衡社交与专注时间',
      content: `你的外向倾向较为明显（E ${eiPct}%），能享受社交但也需要独处时间。
        建议选择有一定人际互动但也有独立工作空间的工作模式，
        避免长期被困在纯独立研究或过度社交的两端。
        团队协作中的协调者、培训师、客户服务等角色可能适合你。`,
    });
  } else if (eiDom === 'I' && eiPct >= 80) {
    advices.push({
      title: '🔴 守护你的深度思考空间',
      content: `你的内向倾向极强（I ${eiPct}%），独处是你恢复能量的方式。
        在职场中，你需要刻意保护不受干扰的深度工作时间段。
        研究型、独立专家型、幕后策划型的工作会让你发挥最佳水平。
        避免选择需要频繁会议和社交应酬的岗位——那会消耗你的精力。`,
    });
  } else if (eiDom === 'I' && eiPct >= 65) {
    advices.push({
      title: '🟠 预留独处缓冲时间',
      content: `你的内向倾向较为明显（I ${eiPct}%），在需要深度专注的工作中表现出色，
        但也具备一定的社交能力。建议在大工作量社交后给自己预留恢复时间，
        选择能让你在独立与协作间保持平衡的工作环境。`,
    });
  } else {
    advices.push({
      title: '⚪ 灵活切换是你的优势',
      content: `你在外向与内向维度上较为平衡（E ${dimensions.EI.left}% / I ${dimensions.EI.right}%），
        这种灵活性在现代复合型职场中非常珍贵。
        你可以尝试需要灵活切换工作模式的岗位，如跨部门协调、项目管理。`,
    });
  }

  // 根据 S/N 强度建议
  const snPct = Math.max(dimensions.SN.left, dimensions.SN.right);
  const snDom = dimensions.SN.left >= dimensions.SN.right ? 'S' : 'N';
  const snLevel = getIntensityLevel(snPct);

  if (snDom === 'S' && snPct >= 80) {
    advices.push({
      title: '🔴 发挥你的务实执行力',
      content: `你的感觉型倾向极强（S ${snPct}%），你是天生的执行者。
        你擅长精准复制、优化流程、发现细节偏差，适合需要扎实执行的工作。
        质量监管、财务审计、医疗护理、行政管理等方向能充分发挥你的优势。
        在创新领域，担任"落地执行者"的角色比"概念设计者"更适合你。`,
    });
  } else if (snDom === 'S' && snPct >= 65) {
    advices.push({
      title: '🟠 结合务实与创新',
      content: `你的感觉型倾向较为明显（S ${snPct}%），你擅长处理具体现实问题，
        但也具备一定的创新思维。建议选择以执行为主、有一定创新空间的岗位。`,
    });
  } else if (snDom === 'N' && snPct >= 80) {
    advices.push({
      title: '🔴 释放你的战略想象力',
      content: `你的直觉型倾向极强（N ${snPct}%），你是天生的战略家。
        你擅长发现别人看不到的可能性和模式，适合需要创新和战略规划的工作。
        研发规划、战略咨询、商业模式设计、创新项目负责人等角色能最大化你的价值。`,
    });
  } else if (snDom === 'N' && snPct >= 65) {
    advices.push({
      title: '🟠 平衡创意与落地',
      content: `你的直觉型倾向较为明显（N ${snPct}%），你对可能性有敏锐的感知能力，
        但也重视现实可行性。建议在创新驱动但也需要落地的团队中工作。`,
    });
  } else {
    advices.push({
      title: '⚪ 兼具务实与远见',
      content: `你在感觉与直觉维度上较为平衡（S ${dimensions.SN.left}% / N ${dimensions.SN.right}%），
        能同时关注现实和可能性，是综合型问题解决者。`,
    });
  }

  // 根据 T/F 强度建议
  const tfPct = Math.max(dimensions.TF.left, dimensions.TF.right);
  const tfDom = dimensions.TF.left >= dimensions.TF.right ? 'T' : 'F';
  const tfLevel = getIntensityLevel(tfPct);

  if (tfDom === 'T' && tfPct >= 80) {
    advices.push({
      title: '🔴 发挥你的逻辑分析优势',
      content: `你的思考型倾向极强（T ${tfPct}%），你的逻辑和分析能力是你最锋利的武器。
        在需要客观分析、系统评估、技术问题解决的专业领域，你会远超同行。
        法律、数据分析、工程、金融、物理等领域是你的天然战场。
        需要注意的是：他人不一定用逻辑行事，在人际沟通中适当放慢判断节奏。`,
    });
  } else if (tfDom === 'T' && tfPct >= 65) {
    advices.push({
      title: '🟠 结合理性与情感智慧',
      content: `你的思考型倾向较为明显（T ${tfPct}%），你具备良好的逻辑能力，
        但也能感知他人的情感需求。建议在需要分析同时也重视人际的岗位上发展。`,
    });
  } else if (tfDom === 'F' && tfPct >= 80) {
    advices.push({
      title: '🔴 善用你的情感智慧',
      content: `你的情感型倾向极强（F ${tfPct}%），你对他人感受的感知和回应能力超越大多数人。
        在需要深度理解他人、调解冲突、支持陪伴的角色中，你有无可比拟的优势。
        心理咨询、医疗、护理、教育、人力资源、创意等"以人为核心"的领域会让你大放异彩。`,
    });
  } else if (tfDom === 'F' && tfPct >= 65) {
    advices.push({
      title: '🟠 平衡情感与理性决策',
      content: `你的情感型倾向较为明显（F ${tfPct}%），你重视人际和谐与他人感受，
        但也具备一定的客观分析能力。建议在需要既理性又有人情味的工作中发展。`,
    });
  } else {
    advices.push({
      title: '⚪ 理性与情感兼备',
      content: `你在思考与情感维度上较为平衡（T ${dimensions.TF.left}% / F ${dimensions.TF.right}%），
        能根据情境在理性与情感之间灵活切换。`,
    });
  }

  // 根据 J/P 强度建议
  const jpPct = Math.max(dimensions.JP.left, dimensions.JP.right);
  const jpDom = dimensions.JP.left >= dimensions.JP.right ? 'J' : 'P';
  const jpLevel = getIntensityLevel(jpPct);

  if (jpDom === 'J' && jpPct >= 80) {
    advices.push({
      title: '🔴 拥抱你的组织管理天赋',
      content: `你的判断型倾向极强（J ${jpPct}%），你天生喜欢有序和掌控感。
        项目管理、流程优化、行政管理、企业运营等需要规划和组织的领域
        会让你如鱼得水。你是团队中那个确保一切按计划推进的人。
        注意：学会接纳不确定性，对过度计划保持觉察。`,
    });
  } else if (jpDom === 'J' && jpPct >= 65) {
    advices.push({
      title: '🟠 平衡计划与灵活',
      content: `你的判断型倾向较为明显（J ${jpPct}%），你偏好有计划的工作方式，
        但也能适应必要的灵活调整。建议在有一定结构但也需要应变的工作中发展。`,
    });
  } else if (jpDom === 'P' && jpPct >= 80) {
    advices.push({
      title: '🔴 让适应力成为核心竞争力',
      content: `你的知觉型倾向极强（P ${jpPct}%），你在不确定性中反而更加自在。
        你是天生的适应者，在变化频繁、需要即兴发挥的领域表现出色。
        咨询、自由职业、创业、应急响应、创意策划等方向能最大化你的优势。
        注意：发展一定的计划性，避免过度拖延。`,
    });
  } else if (jpDom === 'P' && jpPct >= 65) {
    advices.push({
      title: '🟠 发挥你的灵活应变优势',
      content: `你的知觉型倾向较为明显（P ${jpPct}%），你擅长在变化中调整，
        但也能在需要时展现决断力。建议在需要多线程处理和快速响应的环境中工作。`,
    });
  } else {
    advices.push({
      title: '⚪ 灵活与有序兼备',
      content: `你在判断与知觉维度上较为平衡（J ${dimensions.JP.left}% / P ${dimensions.JP.right}%），
        能在需要时展现决断力，在需要灵活时也能开放接纳。`,
    });
  }

  return advices;
}

export function ResultPage() {
  const { state, dispatch } = useTest();
  const [sharing, setSharing] = useState(false);

  if (!state.result) return null;

  const personalityType = getPersonalityType(state.result.type);
  const dimensionDescs = getAllDimensionDescriptions(state.result);
  const careerAdvices = generateCareerDevelopmentAdvice(state.result);

  const dimensionLabels: Record<keyof typeof state.result.dimensions, { name: string; left: string; right: string }> = {
    EI: { name: '外向 ↔ 内向', left: 'E', right: 'I' },
    SN: { name: '感觉 ↔ 直觉', left: 'S', right: 'N' },
    TF: { name: '思考 ↔ 情感', left: 'T', right: 'F' },
    JP: { name: '判断 ↔ 知觉', left: 'J', right: 'P' },
  };

  const handleRetest = () => dispatch({ type: 'RESET' });
  const handleHome = () => dispatch({ type: 'RESET' });

  // 一键复制全部结果到剪贴板
  const handleShare = async () => {
    if (sharing) return;
    setSharing(true);
    try {
      const dim = state.result!.dimensions;
      const type = personalityType;

      // 构造完整分享文本
      const lines: string[] = [];
      lines.push(`【MBTI 人格类型测试结果】`);
      lines.push('');
      lines.push(`我的 MBTI 人格类型是：${state.result!.type} ${type?.name ?? ''} ${type?.emoji ?? ''}`);
      lines.push(`英文名：${type?.alias ?? ''}`);
      lines.push('');
      lines.push('─── 四维度倾向 ───');
      lines.push(`外向 ↔ 内向（E/I）：E ${dim.EI.left}% / I ${dim.EI.right}%`);
      lines.push(`感觉 ↔ 直觉（S/N）：S ${dim.SN.left}% / N ${dim.SN.right}%`);
      lines.push(`思考 ↔ 情感（T/F）：T ${dim.TF.left}% / F ${dim.TF.right}%`);
      lines.push(`判断 ↔ 知觉（J/P）：J ${dim.JP.left}% / P ${dim.JP.right}%`);
      lines.push('');

      lines.push('─── 个性化人格画像 ───');
      (Object.keys(dim) as Array<keyof typeof dim>).forEach((d) => {
        const score = dim[d];
        const pctMax = Math.max(score.left, score.right);
        const label = d === 'EI' ? (score.left >= score.right ? 'E' : 'I') :
                      d === 'SN' ? (score.left >= score.right ? 'S' : 'N') :
                      d === 'TF' ? (score.left >= score.right ? 'T' : 'F') :
                      (score.left >= score.right ? 'J' : 'P');
        const dimNames: Record<string, string> = { EI: '外向 ↔ 内向', SN: '感觉 ↔ 直觉', TF: '思考 ↔ 情感', JP: '判断 ↔ 知觉' };
        lines.push(`【${label} ${pctMax}%】${dimNames[d]}：${dimensionDescs[d]}`);
      });
      lines.push('');

      lines.push('─── 个性化职业发展建议 ───');
      careerAdvices.forEach((adv) => {
        lines.push(`${adv.title}`);
        lines.push(adv.content.replace(/\s+/g, ' ').trim());
        lines.push('');
      });

      if (type) {
        lines.push('─── 核心特质 ───');
        lines.push(type.traits.join('、'));
        lines.push('');
        lines.push('─── 性格优势 ───');
        type.strengths.forEach((s) => lines.push('• ' + s));
        lines.push('');
        lines.push('─── 性格劣势 ───');
        type.weaknesses.forEach((w) => lines.push('• ' + w));
        lines.push('');
        lines.push('─── 理想工作环境 ───');
        type.idealEnvironments.forEach((e) => lines.push('• ' + e));
        lines.push('');
        lines.push('─── 适合职业 ───');
        lines.push(type.careers.join('、'));
        lines.push('');
        lines.push('─── 人际关系 ───');
        lines.push(type.relationships);
        lines.push('');
        lines.push('─── 成长建议 ───');
        lines.push(type.growth);
      }

      lines.push('');
      lines.push('─────────────────────');
      lines.push('来源：MBTI 人格测试');

      const text = lines.join('\n');
      await navigator.clipboard.writeText(text);
      alert('结果已完整复制到剪贴板，可以直接粘贴分享~');
    } catch {
      alert('复制失败，请稍后重试');
    } finally {
      setSharing(false);
    }
  };

  const typeColors = ['text-blue-500', 'text-green-500', 'text-orange-400', 'text-purple-500'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-100/50 dark:from-primary-900 dark:via-primary-800 dark:to-primary-900">

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 dark:from-primary-800 dark:via-primary-900 dark:to-primary-950">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 -right-20 w-60 h-60 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute top-40 -left-10 w-40 h-40 bg-accent/20 rounded-full blur-2xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
            <span className="text-sm font-medium text-primary-200/80 uppercase tracking-wider">
              你的 MBTI 人格类型是
            </span>

            {/* Type Code */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="flex justify-center gap-3 md:gap-4 mt-6 mb-6"
            >
              {state.result.type.split('').map((letter, index) => (
                <motion.div
                  key={index}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 + index * 0.1, type: 'spring', stiffness: 200 }}
                  className={`text-6xl md:text-8xl font-bold ${typeColors[index]} drop-shadow-lg`}
                >
                  {letter}
                </motion.div>
              ))}
            </motion.div>

            {/* Type Name + Badge */}
            {personalityType && (
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="inline-flex items-center gap-3 px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-6"
              >
                <span className="text-2xl">{personalityType.emoji}</span>
                <div className="text-left">
                  <div className="text-xl font-bold text-white">{personalityType.name}</div>
                  <div className="text-sm text-primary-200/80">{personalityType.alias}</div>
                </div>
              </motion.div>
            )}

            {personalityType && (
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.9 }}
                className="mt-6 text-lg text-primary-100/90 max-w-xl mx-auto leading-relaxed"
              >
                {personalityType.description}
              </motion.p>
            )}

            {/* Intensity Summary Badges */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.0 }}
              className="flex flex-wrap justify-center gap-3 mt-8"
            >
              {(Object.keys(state.result.dimensions) as Array<keyof typeof state.result.dimensions>).map((dim) => {
                const score = state.result!.dimensions[dim];
                const pctMax = Math.max(score.left, score.right);
                const level = getIntensityLevel(pctMax);
                const label = dim === 'EI' ? (score.left >= score.right ? 'E' : 'I') :
                              dim === 'SN' ? (score.left >= score.right ? 'S' : 'N') :
                              dim === 'TF' ? (score.left >= score.right ? 'T' : 'F') :
                              (score.left >= score.right ? 'J' : 'P');
                return (
                  <div key={dim} className="flex items-center gap-2 px-3 py-1.5 bg-white/10 rounded-full border border-white/15">
                    <span className="text-white/70 text-xs">{dimensionLabels[dim].name}</span>
                    <span className={`text-sm font-bold ${getIntensityColor(level)}`}>
                      {label} {pctMax}%
                    </span>
                    <span className="text-white/50 text-xs">{getIntensityLabel(level)}</span>
                  </div>
                );
              })}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Charts Section */}
      <section className="py-12 md:py-16">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/90 dark:bg-primary-800/50 backdrop-blur-sm rounded-3xl p-6 shadow-xl border border-primary-100 dark:border-primary-700/30">
              <h3 className="text-lg font-bold text-primary-900 dark:text-primary-100 mb-6 text-center">
                四维度倾向分析
              </h3>
              <DimensionBarChart result={state.result} />
            </div>
            <div className="bg-white/90 dark:bg-primary-800/50 backdrop-blur-sm rounded-3xl p-6 shadow-xl border border-primary-100 dark:border-primary-700/30">
              <h3 className="text-lg font-bold text-primary-900 dark:text-primary-100 mb-6 text-center">
                八项指标轮廓
              </h3>
              <RadarChartComponent result={state.result} />
            </div>
          </div>
        </div>
      </section>

      {/* Personalized Dimension Descriptions */}
      <section className="py-8 md:py-12 bg-white/40 dark:bg-primary-900/30">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h3 className="text-2xl font-bold text-primary-900 dark:text-primary-100">
              你的个性化人格画像
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mt-2">
              根据你的倾向强度，深度解读你在每个维度的具体表现
            </p>
          </motion.div>

          <div className="space-y-6">
            {(Object.keys(state.result.dimensions) as Array<keyof typeof state.result.dimensions>).map((dim, index) => {
              const score = state.result!.dimensions[dim];
              const level = getIntensityLevel(Math.max(score.left, score.right));
              const pctMax = Math.max(score.left, score.right);
              const label = dim === 'EI' ? (score.left >= score.right ? 'E' : 'I') :
                            dim === 'SN' ? (score.left >= score.right ? 'S' : 'N') :
                            dim === 'TF' ? (score.left >= score.right ? 'T' : 'F') :
                            (score.left >= score.right ? 'J' : 'P');
              const dimLabel = dimensionLabels[dim];

              return (
                <motion.div
                  key={dim}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/80 dark:bg-primary-800/40 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-primary-100 dark:border-primary-700/30"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`text-xl font-bold ${getIntensityColor(level)}`}>
                        {label} {pctMax}%
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">{dimLabel.name}</div>
                    </div>
                    <div className={`text-xs font-medium px-2.5 py-1 rounded-full ${getIntensityColor(level)} bg-current/10`}>
                      {getIntensityLabel(level)}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs text-gray-500 dark:text-gray-400 w-6 text-right">{score.left}%</span>
                    <div className="flex-1 h-2 bg-gray-200 dark:bg-primary-700/50 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${score.left}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className={`h-full rounded-full ${dim === 'EI' ? 'bg-blue-500' : dim === 'SN' ? 'bg-green-500' : dim === 'TF' ? 'bg-orange-400' : 'bg-purple-500'}`}
                      />
                    </div>
                    <span className="text-xs text-gray-500 dark:text-gray-400 w-6">{score.right}%</span>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-sm">
                    {dimensionDescs[dim]}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Career Development Advice */}
      <section className="py-8 md:py-12">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h3 className="text-2xl font-bold text-primary-900 dark:text-primary-100 flex items-center justify-center gap-2">
              <Wand2 className="w-6 h-6 text-accent" />
              个性化职业发展建议
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mt-2">
              基于你的四维度倾向强度，为你量身定制的职场洞察
            </p>
          </motion.div>

          <div className="space-y-4">
            {careerAdvices.map((advice, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="bg-white/80 dark:bg-primary-800/40 backdrop-blur-sm rounded-2xl p-5 shadow-lg border border-primary-100 dark:border-primary-700/30"
              >
                <h4 className="text-base font-semibold text-primary-800 dark:text-primary-200 mb-2">
                  {advice.title}
                </h4>
                <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line">
                  {advice.content}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Report */}
      {personalityType && (
        <section className="py-8 md:py-12 bg-white/40 dark:bg-primary-900/30">
          <div className="max-w-3xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-8"
            >
              <h3 className="text-2xl font-bold text-primary-900 dark:text-primary-100">
                人格类型详细解析
              </h3>
              <p className="text-gray-500 dark:text-gray-400 mt-2">
                深入了解你的性格特点、优势与发展方向
              </p>
            </motion.div>
            <TypeReport type={personalityType} result={state.result} />
          </div>
        </section>
      )}

      {/* Actions */}
      <section className="py-12">
        <div className="max-w-2xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">

            {/* Share Button */}
            <button
              onClick={handleShare}
              disabled={sharing}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary-700 font-bold rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all disabled:opacity-60 border-2 border-white/80 hover:border-white"
            >
              {sharing ? (
                <>
                  <Share2 className="w-5 h-5 animate-pulse" />
                  复制中...
                </>
              ) : (
                <>
                  <Share2 className="w-5 h-5" />
                  一键复制全部结果
                </>
              )}
            </button>

            <button
              onClick={handleRetest}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-white/80 dark:bg-primary-800/60 text-primary-700 dark:text-primary-300 font-medium rounded-2xl border border-primary-200 dark:border-primary-600/50 hover:bg-primary-50 dark:hover:bg-primary-700/50 transition-all"
            >
              <RefreshCw className="w-5 h-5" />
              重新测试
            </button>

            <button
              onClick={handleHome}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-white/80 dark:bg-primary-800/60 text-primary-700 dark:text-primary-300 font-medium rounded-2xl border border-primary-200 dark:border-primary-600/50 hover:bg-primary-50 dark:hover:bg-primary-700/50 transition-all"
            >
              <Home className="w-5 h-5" />
              返回首页
            </button>
          </div>

          <p className="text-center text-xs text-gray-400 dark:text-gray-500 mt-6">
            点击"一键复制"将完整结果和分析复制到剪贴板，可直接粘贴分享
          </p>
        </div>
      </section>

      {/* Disclaimer */}
      <footer className="py-8 border-t border-primary-100 dark:border-primary-800">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            本测试结果仅供参考，不作为专业心理诊断依据
          </p>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
            MBTI理论基于荣格心理类型学说 · 结果因人而异
          </p>
        </div>
      </footer>

    </div>
  );
}
