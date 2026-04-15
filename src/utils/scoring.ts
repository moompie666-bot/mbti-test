import { Question, Answer, TestResult, DimensionScore, Dimension, Polarity } from '../types';

const dimensionPairs: { dimension: Dimension; left: Polarity; right: Polarity }[] = [
  { dimension: 'EI', left: 'E', right: 'I' },
  { dimension: 'SN', left: 'S', right: 'N' },
  { dimension: 'TF', left: 'T', right: 'F' },
  { dimension: 'JP', left: 'J', right: 'P' },
];

export function calculateResult(questions: Question[], answers: Answer[]): TestResult {
  // 初始化各维度得分
  const scores: Record<Dimension, { left: number; right: number }> = {
    EI: { left: 0, right: 0 },
    SN: { left: 0, right: 0 },
    TF: { left: 0, right: 0 },
    JP: { left: 0, right: 0 },
  };

  // 统计每道题的得分
  answers.forEach(answer => {
    const question = questions.find(q => q.id === answer.questionId);
    if (!question) return;

    const dimension = question.dimension;
    const polarity = answer.selectedPolarity;

    // 确定是左极还是右极
    const pair = dimensionPairs.find(d => d.dimension === dimension);
    if (!pair) return;

    if (polarity === pair.left) {
      scores[dimension].left += 1;
    } else if (polarity === pair.right) {
      scores[dimension].right += 1;
    }
  });

  // 计算百分比并确定类型代码
  let typeCode = '';
  const dimensions: TestResult['dimensions'] = {
    EI: { left: 0, right: 0, leftLabel: 'E', rightLabel: 'I' },
    SN: { left: 0, right: 0, leftLabel: 'S', rightLabel: 'N' },
    TF: { left: 0, right: 0, leftLabel: 'T', rightLabel: 'F' },
    JP: { left: 0, right: 0, leftLabel: 'J', rightLabel: 'P' },
  };

  dimensionPairs.forEach(({ dimension, left, right }) => {
    const leftScore = scores[dimension].left;
    const rightScore = scores[dimension].right;
    const total = leftScore + rightScore;

    if (total === 0) {
      // 如果没有任何答题记录，默认50/50
      dimensions[dimension].left = 50;
      dimensions[dimension].right = 50;
    } else {
      dimensions[dimension].left = Math.round((leftScore / total) * 100);
      dimensions[dimension].right = Math.round((rightScore / total) * 100);
    }

    // 根据得分确定该维度的字母
    if (dimensions[dimension].left >= dimensions[dimension].right) {
      typeCode += left;
    } else {
      typeCode += right;
    }
  });

  return {
    type: typeCode,
    dimensions,
  };
}

export function getEightScores(result: TestResult): { axis: string; value: number }[] {
  const { dimensions } = result;
  return [
    { axis: 'E', value: dimensions.EI.left },
    { axis: 'I', value: dimensions.EI.right },
    { axis: 'S', value: dimensions.SN.left },
    { axis: 'N', value: dimensions.SN.right },
    { axis: 'T', value: dimensions.TF.left },
    { axis: 'F', value: dimensions.TF.right },
    { axis: 'J', value: dimensions.JP.left },
    { axis: 'P', value: dimensions.JP.right },
  ];
}
