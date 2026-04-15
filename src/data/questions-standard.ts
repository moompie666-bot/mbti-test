import { Question } from '../types';

export const questionsStandard: Question[] = [
  // ===== E/I 维度 (12题) =====
  {
    id: 1, dimension: 'EI',
    text: '在社交聚会中，你通常：',
    optionA: { text: '积极与各种人交流，是活跃的中心人物', polarity: 'E' },
    optionB: { text: '选择在安静的角落与少数人深入交谈', polarity: 'I' },
  },
  {
    id: 2, dimension: 'EI',
    text: '当你需要恢复精力时，你更倾向于：',
    optionA: { text: '参加聚会或社交活动来获取能量', polarity: 'E' },
    optionB: { text: '独处或进行安静的个人活动', polarity: 'I' },
  },
  {
    id: 3, dimension: 'EI',
    text: '在团队合作中，你更喜欢：',
    optionA: { text: '通过讨论和交流来推进工作', polarity: 'E' },
    optionB: { text: '先独立思考再分享成果', polarity: 'I' },
  },
  {
    id: 4, dimension: 'EI',
    text: '别人通常认为你是：',
    optionA: { text: '开朗健谈、容易接近的人', polarity: 'E' },
    optionB: { text: '沉稳内敛、深思熟虑的人', polarity: 'I' },
  },
  {
    id: 5, dimension: 'EI',
    text: '你的思考方式更接近：',
    optionA: { text: '边说边想，通过表达来整理思路', polarity: 'E' },
    optionB: { text: '先在脑海中构思完整，再表达出来', polarity: 'I' },
  },
  {
    id: 6, dimension: 'EI',
    text: '在电话铃响时，你的反应通常是：',
    optionA: { text: '立即接听，乐于与人通话', polarity: 'E' },
    optionB: { text: '查看来电人后决定是否接听，更喜欢短信沟通', polarity: 'I' },
  },
  {
    id: 7, dimension: 'EI',
    text: '你理想的周末是：',
    optionA: { text: '安排丰富的社交活动和户外聚会', polarity: 'E' },
    optionB: { text: '在家看书、看电影或从事个人爱好', polarity: 'I' },
  },
  {
    id: 8, dimension: 'EI',
    text: '在一个新环境中，你通常：',
    optionA: { text: '很快认识新朋友，适应能力强', polarity: 'E' },
    optionB: { text: '需要一段时间慢慢适应和观察', polarity: 'I' },
  },
  {
    id: 9, dimension: 'EI',
    text: '你更享受哪种学习方式？',
    optionA: { text: '小组讨论、课堂互动和角色扮演', polarity: 'E' },
    optionB: { text: '自学、阅读和独立研究', polarity: 'I' },
  },
  {
    id: 10, dimension: 'EI',
    text: '在表达情感时，你更倾向于：',
    optionA: { text: '直接用语言和行动表达自己的感受', polarity: 'E' },
    optionB: { text: '通过书写、艺术等间接方式表达内心', polarity: 'I' },
  },
  {
    id: 11, dimension: 'EI',
    text: '当遇到问题时，你更倾向于：',
    optionA: { text: '马上找人商量，在对话中找到解决方案', polarity: 'E' },
    optionB: { text: '自己先查资料和思考，必要时再请教他人', polarity: 'I' },
  },
  {
    id: 12, dimension: 'EI',
    text: '你的朋友圈子通常是：',
    optionA: { text: '广泛多元，来自不同领域和背景', polarity: 'E' },
    optionB: { text: '小而精，是经过时间沉淀的知心好友', polarity: 'I' },
  },

  // ===== S/N 维度 (12题) =====
  {
    id: 13, dimension: 'SN',
    text: '在接收信息时，你更关注：',
    optionA: { text: '具体的事实、数据和细节', polarity: 'S' },
    optionB: { text: '整体的模式、趋势和潜在含义', polarity: 'N' },
  },
  {
    id: 14, dimension: 'SN',
    text: '你更喜欢哪种类型的工作？',
    optionA: { text: '有明确流程和标准的操作性工作', polarity: 'S' },
    optionB: { text: '需要创新和探索的概念性工作', polarity: 'N' },
  },
  {
    id: 15, dimension: 'SN',
    text: '在回忆过去的事件时，你更可能记住：',
    optionA: { text: '具体的场景、对话和感官体验', polarity: 'S' },
    optionB: { text: '当时的整体感受和事件的深层意义', polarity: 'N' },
  },
  {
    id: 16, dimension: 'SN',
    text: '面对一个新项目，你首先关注：',
    optionA: { text: '需要完成的具体任务和步骤清单', polarity: 'S' },
    optionB: { text: '项目的愿景、目标和创新机会', polarity: 'N' },
  },
  {
    id: 17, dimension: 'SN',
    text: '你对"传统"的态度更接近：',
    optionA: { text: '尊重传统，它们是经过验证的智慧结晶', polarity: 'S' },
    optionB: { text: '传统可以被质疑和改进，创新更重要', polarity: 'N' },
  },
  {
    id: 18, dimension: 'SN',
    text: '在选择餐厅时，你更倾向于：',
    optionA: { text: '选择熟悉的、确定好吃的餐厅', polarity: 'S' },
    optionB: { text: '尝试新开的、风格独特的餐厅', polarity: 'N' },
  },
  {
    id: 19, dimension: 'SN',
    text: '你在交谈中更喜欢讨论：',
    optionA: { text: '实际发生的事情和具体经验', polarity: 'S' },
    optionB: { text: '抽象的概念、理论和未来可能性', polarity: 'N' },
  },
  {
    id: 20, dimension: 'SN',
    text: '在解决问题时，你更依赖：',
    optionA: { text: '过去的经验和已证实有效的方法', polarity: 'S' },
    optionB: { text: '直觉和灵感，尝试全新的角度', polarity: 'N' },
  },
  {
    id: 21, dimension: 'SN',
    text: '你更欣赏哪种艺术作品？',
    optionA: { text: '写实的、细致入微的描绘作品', polarity: 'S' },
    optionB: { text: '抽象的、充满象征意义的创作', polarity: 'N' },
  },
  {
    id: 22, dimension: 'SN',
    text: '在学习新技能时，你更偏好：',
    optionA: { text: '通过动手实践，一步步掌握', polarity: 'S' },
    optionB: { text: '先理解背后的原理和理论框架', polarity: 'N' },
  },
  {
    id: 23, dimension: 'SN',
    text: '你更关注生活中的：',
    optionA: { text: '当下正在发生的现实情况', polarity: 'S' },
    optionB: { text: '未来可能出现的机遇和变化', polarity: 'N' },
  },
  {
    id: 24, dimension: 'SN',
    text: '在描述一个人时，你更可能提到：',
    optionA: { text: '他的外貌、穿着和具体行为', polarity: 'S' },
    optionB: { text: '他的性格特点、潜力和深层动机', polarity: 'N' },
  },

  // ===== T/F 维度 (12题) =====
  {
    id: 25, dimension: 'TF',
    text: '在做重要决定时，你更看重：',
    optionA: { text: '逻辑分析和客观事实', polarity: 'T' },
    optionB: { text: '个人价值观和对他人的影响', polarity: 'F' },
  },
  {
    id: 26, dimension: 'TF',
    text: '当你看到有人在争论时，你更倾向于：',
    optionA: { text: '分析谁的论点更有逻辑', polarity: 'T' },
    optionB: { text: '关注双方的感受，试图调和', polarity: 'F' },
  },
  {
    id: 27, dimension: 'TF',
    text: '你认为公正意味着：',
    optionA: { text: '用统一的标准对待每个人', polarity: 'T' },
    optionB: { text: '考虑每个人的特殊情况做出人性化判断', polarity: 'F' },
  },
  {
    id: 28, dimension: 'TF',
    text: '在给别人反馈时，你更倾向于：',
    optionA: { text: '直接指出问题，提供改进建议', polarity: 'T' },
    optionB: { text: '先肯定对方的优点，再委婉提出建议', polarity: 'F' },
  },
  {
    id: 29, dimension: 'TF',
    text: '你更欣赏哪种品质？',
    optionA: { text: '理性、客观和果断', polarity: 'T' },
    optionB: { text: '善良、体贴和同理心', polarity: 'F' },
  },
  {
    id: 30, dimension: 'TF',
    text: '当面对一个不太合理的请求时，你更可能：',
    optionA: { text: '清楚地说"不"，解释原因', polarity: 'T' },
    optionB: { text: '为了维护关系，尝试找到折中方案', polarity: 'F' },
  },
  {
    id: 31, dimension: 'TF',
    text: '在选择职业时，你更看重：',
    optionA: { text: '薪资待遇、晋升空间和行业前景', polarity: 'T' },
    optionB: { text: '工作的意义感和对社会的贡献', polarity: 'F' },
  },
  {
    id: 32, dimension: 'TF',
    text: '你对竞争的态度是：',
    optionA: { text: '竞争能激发潜力，促进进步', polarity: 'T' },
    optionB: { text: '合作比竞争更能创造价值', polarity: 'F' },
  },
  {
    id: 33, dimension: 'TF',
    text: '当别人情绪低落时，你更倾向于：',
    optionA: { text: '帮助他们理性分析问题，找到解决方案', polarity: 'T' },
    optionB: { text: '陪伴和倾听，让他们感到被理解', polarity: 'F' },
  },
  {
    id: 34, dimension: 'TF',
    text: '在讨论敏感话题时，你更注重：',
    optionA: { text: '表达真实的观点，即使可能引起不适', polarity: 'T' },
    optionB: { text: '考虑在场人的感受，注意措辞', polarity: 'F' },
  },
  {
    id: 35, dimension: 'TF',
    text: '你认为一个好的决策应该基于：',
    optionA: { text: '数据分析和理性判断', polarity: 'T' },
    optionB: { text: '对所有相关人员影响的全面考量', polarity: 'F' },
  },
  {
    id: 36, dimension: 'TF',
    text: '在评估一个人的工作表现时，你更看重：',
    optionA: { text: '可量化的成果和效率', polarity: 'T' },
    optionB: { text: '团队协作精神和个人成长进步', polarity: 'F' },
  },

  // ===== J/P 维度 (12题) =====
  {
    id: 37, dimension: 'JP',
    text: '你的日常生活更接近：',
    optionA: { text: '有固定的作息时间表和日程安排', polarity: 'J' },
    optionB: { text: '随机应变，根据心情和情况调整', polarity: 'P' },
  },
  {
    id: 38, dimension: 'JP',
    text: '对于一项长期项目，你更倾向于：',
    optionA: { text: '制定详细计划，设定里程碑逐步推进', polarity: 'J' },
    optionB: { text: '保持灵活性，边做边调整方向', polarity: 'P' },
  },
  {
    id: 39, dimension: 'JP',
    text: '在购物时，你通常：',
    optionA: { text: '提前列好购物清单，有目标地购买', polarity: 'J' },
    optionB: { text: '随意浏览，被吸引时才决定购买', polarity: 'P' },
  },
  {
    id: 40, dimension: 'JP',
    text: '你更喜欢哪种工作方式？',
    optionA: { text: '按部就班，每天有清晰的待办事项', polarity: 'J' },
    optionB: { text: '自由灵活，根据灵感和优先级安排', polarity: 'P' },
  },
  {
    id: 41, dimension: 'JP',
    text: '面对突然的计划变更，你的反应是：',
    optionA: { text: '感到不安或烦躁，因为打乱了原有安排', polarity: 'J' },
    optionB: { text: '觉得这增加了乐趣，乐于接受变化', polarity: 'P' },
  },
  {
    id: 42, dimension: 'JP',
    text: '在准备一次旅行时，你通常：',
    optionA: { text: '提前几周就开始准备，安排好每天行程', polarity: 'J' },
    optionB: { text: '临出发前才开始收拾，行程保持开放', polarity: 'P' },
  },
  {
    id: 43, dimension: 'JP',
    text: '你对时间的感知更接近：',
    optionA: { text: '时间是有限的资源，需要高效利用', polarity: 'J' },
    optionB: { text: '时间是流动的，不必过于死板地规划', polarity: 'P' },
  },
  {
    id: 44, dimension: 'JP',
    text: '你的决策风格更倾向于：',
    optionA: { text: '快速决定并坚定执行', polarity: 'J' },
    optionB: { text: '保持开放，直到最后一刻才做决定', polarity: 'P' },
  },
  {
    id: 45, dimension: 'JP',
    text: '在完成任务时，你更倾向于：',
    optionA: { text: '在截止日期之前提前完成', polarity: 'J' },
    optionB: { text: '充分利用时间，在最后期限时完成最好的版本', polarity: 'P' },
  },
  {
    id: 46, dimension: 'JP',
    text: '你更喜欢哪种生活节奏？',
    optionA: { text: '有条不紊、稳定可预测的生活', polarity: 'J' },
    optionB: { text: '充满惊喜和变化的生活', polarity: 'P' },
  },
  {
    id: 47, dimension: 'JP',
    text: '在做笔记或整理文件时，你通常：',
    optionA: { text: '有系统的分类方法和清晰的文件结构', polarity: 'J' },
    optionB: { text: '随手记录，用到时再去寻找整理', polarity: 'P' },
  },
  {
    id: 48, dimension: 'JP',
    text: '你认为好的工作成果来自于：',
    optionA: { text: '严谨的规划和持续的执行', polarity: 'J' },
    optionB: { text: '灵活的适应和即兴的创造力', polarity: 'P' },
  },
];
