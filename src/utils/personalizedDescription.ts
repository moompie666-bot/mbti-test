import { TestResult, DimensionScore, Dimension } from '../types';

export type IntensityLevel = 'very_high' | 'high' | 'moderate' | 'balanced';

export function getIntensityLevel(percentage: number): IntensityLevel {
  if (percentage >= 80) return 'very_high';
  if (percentage >= 65) return 'high';
  if (percentage >= 55) return 'moderate';
  return 'balanced';
}

export function getIntensityLabel(level: IntensityLevel): string {
  return {
    very_high: '极强倾向',
    high: '较强倾向',
    moderate: '中等倾向',
    balanced: '倾向不明显',
  }[level];
}

export function getIntensityColor(level: IntensityLevel): string {
  return {
    very_high: 'text-red-500',
    high: 'text-orange-500',
    moderate: 'text-yellow-500',
    balanced: 'text-gray-400',
  }[level];
}

function getEIDescription(score: DimensionScore): string {
  const e = score.left, i = score.right;
  const dom = e >= i ? 'E' : 'I';
  const lvl = getIntensityLevel(Math.max(e, i));

  if (dom === 'E') {
    if (lvl === 'very_high') return `你是一个典型且强烈的外向型人格（E ${e}%）。你能量的主要来源是外部世界——社交活动、与人交流、外界刺激能让你迅速恢复活力。在人多嘈杂的环境中，你反而更加活跃；在需要快速反应和即时协作的场景中，你的内向同伴往往需要额外准备，而你能自然快速投入。`;
    if (lvl === 'high') return `你表现出明显的外向型倾向（E ${e}%）。你享受社交互动并从中获得能量，但不像典型外向者那样对社交有持续强烈需求。你能够根据情境灵活切换外向与内向——在熟悉的社交环境中自然展现外向一面，在需要深度思考时也能安静下来。这种灵活性说明你具备良好的环境适应能力。`;
    if (lvl === 'moderate') return `你呈现出轻微至中等的外向型倾向（E ${e}%）。你并非典型外向者，但也不完全符合内向描述。你在社交中获得乐趣的同时不排斥独处，做决策时可能更多依赖外部信息，但保留了对内在思考的需求。这种"半外向"的特质让你具备较强的社交灵活性。`;
    return `你在外向与内向维度上较为平衡（E ${e}% / I ${i}%）。这意味着你能根据情境灵活调动两种倾向——在需要时展现社交能力，在需要专注时也能安静下来。在社交要求多样的现代环境中，这种平衡本身是一种竞争优势。`;
  } else {
    if (lvl === 'very_high') return `你是一个典型且强烈的内向型人格（I ${i}%）。你的能量主要来源于独处和内省——社交活动虽能参与，但会让你感到疲惫，需要在安静的环境中"充电"。你倾向于先思考再行动，在开口之前往往已经想得很深。在需要深度专注和独立思考的工作中，你的表现往往远超外向型选手。`;
    if (lvl === 'high') return `你表现出明显的内向型倾向（I ${i}%）。你更喜欢深度的小范围交流而非广泛的社交，在人多嘈杂的环境中容易感到不适。这并不意味着你不喜欢朋友——恰恰相反，你交友不多但关系深厚。你是优秀的倾听者，因为你真正对他人内心世界感兴趣，而非仅仅是表面寒暄。`;
    if (lvl === 'moderate') return `你呈现出轻微至中等程度的内向型倾向（I ${i}%）。虽然你可以在社交中表现得自如，但更倾向于在安静的环境中处理信息。你做重要决定时更依赖自己的分析和判断，而非外部的赞同。在需要深度思考和专业能力的情境中，这种倾向是你的优势。`;
    return `你在外向与内向维度上较为平衡（E ${e}% / I ${i}%）。你既不完全是外向者，也不完全是内向者。这种平衡让你能够灵活适应不同的社交要求——在需要时展现社交能力，在需要专注时也能沉静下来。这是一种珍贵的社会适应力。`;
  }
}

function getSNDescription(score: DimensionScore): string {
  const s = score.left, n = score.right;
  const dom = s >= n ? 'S' : 'N';
  const lvl = getIntensityLevel(Math.max(s, n));

  if (dom === 'S') {
    if (lvl === 'very_high') return `你是一个极度务实的感觉型人格（S ${s}%）。你高度关注眼前的、具体的、可验证的信息，对抽象理论和未来的可能性不太感兴趣。你能精准注意到环境中的细微变化——别人今天换了发型、说话语气有微妙的不同。在需要精准执行、遵循既定流程、手工操作的工作中，你往往比直觉型表现更出色。`;
    if (lvl === 'high') return `你表现出较强的感觉型倾向（S ${s}%）。你更相信直接经验和具体事实，对"凭空想象"持谨慎态度。你注重实际问题的务实解决方案，倾向于一步一步地处理工作。你对细节的记忆力强，能够基于过去的经验做出可靠的判断。在需要精准执行的工作中，这种能力尤为突出。`;
    if (lvl === 'moderate') return `你呈现出中等程度的感觉型倾向（S ${s}%）。你既关注现实细节，也不完全排斥可能性和理论框架。你能脚踏实地处理日常工作，也能调动直觉思维来应对创新性挑战。这种灵活性让你在常规任务和非常规问题面前都能有所表现。`;
    return `你在感觉与直觉维度上相对平衡（S ${s}% / N ${n}%）。你既能关注当下的具体现实，也能展望未来的可能性。这种平衡意味着你可以在务实和创新之间灵活切换——在需要脚踏实地时展现S的一面，在需要突破性思维时调动N的创造力。`;
  } else {
    if (lvl === 'very_high') return `你是一个极具想象力的直觉型人格（N ${n}%）。你天然关注模式、可能性和事物间的联系，对眼前的细节容易忽略。你的大脑总是在"模式识别"模式——看到A就能想到B、C直到XYZ。你对未来的洞察力往往令人惊讶，因为在信息尚不完整时你就能感知发展趋势。在需要创新和战略规划的场景中，这种能力是你的核心优势。`;
    if (lvl === 'high') return `你表现出较强的直觉型倾向（N ${n}%）。你更关注事物发展的可能性和潜在意义，而非眼前的既成事实。你喜欢探索新想法，对重复性的日常工作容易感到无聊。你善于看到表面现象背后的深层模式，这种能力使你在战略思考、创新研发、解决复杂问题方面具有优势。`;
    if (lvl === 'moderate') return `你呈现出中等程度的直觉型倾向（N ${n}%）。你对抽象概念和未来的可能性有相当的欣赏和关注，但也不会完全脱离现实基础。你能在理想和现实之间寻找平衡点——既保持对可能性的开放态度，又能量化评估其实施可行性。这种特质在需要创新但受资源约束的环境中特别有价值。`;
    return `你在感觉与直觉维度上相对平衡（S ${s}% / N ${n}%）。你既能看到眼前的现实细节，也能展望未来的可能性。这种平衡让你在处理问题时兼具务实性和前瞻性——既能脚踏实地，又能仰望星空。这是应对复杂多变的现代环境非常有价值的认知灵活性。`;
  }
}

function getTFDescription(score: DimensionScore): string {
  const t = score.left, f = score.right;
  const dom = t >= f ? 'T' : 'F';
  const lvl = getIntensityLevel(Math.max(t, f));

  if (dom === 'T') {
    if (lvl === 'very_high') return `你是一个极度理性的思考型人格（T ${t}%）。你用逻辑和因果关系来导航世界，对情感因素的考量相对靠后。这让你在做决策时非常客观、不受个人情感干扰，在分析利弊、评估证据、解决技术问题时表现出色。但你也需要提醒自己：他人并不总是用逻辑行事，有时"感受"比"对错"更重要。`;
    if (lvl === 'high') return `你表现出较强的思考型倾向（T ${t}%）。你在做决策时主要依赖逻辑分析，客观真理对你而言很重要。你能够把个人情感暂时搁置，专注于问题的本质。你善于分析，能快速发现论证中的逻辑漏洞。但在与情感细腻的人互动时，可能需要更加关注对方的感受。`;
    if (lvl === 'moderate') return `你呈现出中等程度的思考型倾向（T ${t}%）。你具备良好的逻辑分析能力，但也不会完全忽视情感因素。你能在两者之间寻找平衡——既看重决策的逻辑基础，也考虑相关人员的感受。这种平衡使你在需要既理性又有人情味的场景中表现出色。`;
    return `你在思考与情感维度上相对平衡（T ${t}% / F ${f}%）。你能根据情境灵活调用理性思维和情感考量——在需要客观分析时展现T的一面，在需要同理心时展现F的一面。这种认知灵活性在复杂情境中特别有价值。`;
  } else {
    if (lvl === 'very_high') return `你是一个极具同理心的情感型人格（F ${f}%）。你的决策主要由价值观和他人感受驱动——这件事"对不对"、"会不会伤害到别人"对你至关重要。你天然能感知他人的情绪变化，对人际和谐有强烈的需求。你在需要情感智慧、调解冲突、支持他人的角色中往往表现出色。但也需要提醒自己：有时候"温暖的"决定不一定"正确"。`;
    if (lvl === 'high') return `你表现出较强的情感型倾向（F ${f}%）。你做决定时高度关注对他人的影响，善于站在他人角度思考问题。你重视人际和谐，在团队中往往是"粘合剂"式的存在。你对情感的细腻感知让你在需要同理心的工作（如咨询、护理、教育）中具有天然优势。`;
    if (lvl === 'moderate') return `你呈现出中等程度的情感型倾向（F ${f}%）。你对他人的感受有相当的关注，但也不是纯粹由情感驱动决策。你能够在考虑情感的同时保持一定的客观性——既重视人际因素，也不完全放弃逻辑判断。这种平衡让你在需要既理性又有人情味的决策中表现得体。`;
    return `你在思考与情感维度上相对平衡（T ${t}% / F ${f}%）。你既具备逻辑分析的能力，也拥有对情感的敏感和同理心。你能根据情境选择优先使用哪种决策方式——在需要客观分析时调用T，在需要情感智慧时调用F。这种灵活性在复杂的人际场景中特别有价值。`;
  }
}

function getJPDescription(score: DimensionScore): string {
  const j = score.left, p = score.right;
  const dom = j >= p ? 'J' : 'P';
  const lvl = getIntensityLevel(Math.max(j, p));

  if (dom === 'J') {
    if (lvl === 'very_high') return `你是一个极度有序的判断型人格（J ${j}%）。你强烈偏好有计划、有结构的生活方式——你喜欢提前规划、做决定、关闭选项。你的桌面可能整洁有序，倾向于按时完成任务并遵守既定规则。突如其来的变化会让你感到不适，你对"有秩序"的需求既是核心优势，也可能成为需要觉察的执念。`;
    if (lvl === 'high') return `你表现出较强的判断型倾向（J ${j}%）。你偏好有计划、有目标的生活方式，对混乱和不确定性耐受度较低。你喜欢做决定并执行，一旦制定了计划就会坚持完成。你在有结构、有deadline的工作环境中表现最佳；面对随意开放式的"可能性"时容易感到不安。`;
    if (lvl === 'moderate') return `你呈现出中等程度的判断型倾向（J ${j}%）。你倾向于喜欢有计划的生活，但也能接受适度的灵活性。你能够在计划性和适应性之间找到平衡——既享受有序带来的安全感，又不至于对变化过度抗拒。这种灵活性在需要同时处理多项任务的环境中特别有价值。`;
    return `你在判断与知觉维度上相对平衡（J ${j}% / P ${p}%）。你既欣赏有序和计划，也不排斥灵活性和可能性。你能根据情境调整——在需要明确方向时展现J的决断力，在需要开放探索时展现P的适应性。这种平衡是应对不确定性时代的重要心理资源。`;
  } else {
    if (lvl === 'very_high') return `你是一个极度自发的知觉型人格（P ${p}%）。你对"选项开放"的状态天然有好感——你喜欢保持可能性，不急于做决定，让事物自然发展。突如其来的计划外事件对你来说不是干扰而是刺激。你在混乱和未知中反而感到自在，这种在不确定性中茁壮成长的能力在需要创新和适应的场景中非常珍贵。`;
    if (lvl === 'high') return `你表现出较强的知觉型倾向（P ${p}%）。你偏好保持开放选项、不急于下定论。你对突如其来的变化适应性很强，能够在混乱中灵活调整方向。你倾向于"先行动后反思"而非"先计划再执行"，这种特质使你在需要快速响应和即兴发挥的环境中表现出色。`;
    if (lvl === 'moderate') return `你呈现出中等程度的知觉型倾向（P ${p}%）。你不喜欢过度约束和僵化的计划，但也不是完全排斥结构。你能在有秩序和开放性之间找到平衡——既享受一定的框架带来的安全感，又不至于被计划束缚。这种灵活性让你既能应对有序的工作要求，也能适应需要即兴发挥的场景。`;
    return `你在判断与知觉维度上相对平衡（J ${j}% / P ${p}%）。你既能展现J的决断力和计划性，也能展现P的适应性和开放性。你能根据情境灵活选择——在需要明确方向时果断行动，在需要保持开放时顺其自然。这种心理灵活性在复杂多变的现代环境中是一种重要的竞争优势。`;
  }
}

export function getDimensionDescription(dimension: Dimension, score: DimensionScore): string {
  switch (dimension) {
    case 'EI': return getEIDescription(score);
    case 'SN': return getSNDescription(score);
    case 'TF': return getTFDescription(score);
    case 'JP': return getJPDescription(score);
  }
}

export function getAllDimensionDescriptions(result: TestResult): Record<Dimension, string> {
  return {
    EI: getDimensionDescription('EI', result.dimensions.EI),
    SN: getDimensionDescription('SN', result.dimensions.SN),
    TF: getDimensionDescription('TF', result.dimensions.TF),
    JP: getDimensionDescription('JP', result.dimensions.JP),
  };
}
