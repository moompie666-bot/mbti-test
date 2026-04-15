const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const { execSync, exec } = require('child_process');
const { promisify } = require('util');
const execAsync = promisify(exec);

const app = express();
app.use(cors());
app.use(express.json({ limit: '2mb' }));

// 确保 share 目录存在
const shareDir = path.join(__dirname, 'public', 'share');
if (!fs.existsSync(shareDir)) {
  fs.mkdirSync(shareDir, { recursive: true });
}
app.use('/share', express.static(shareDir));

// 同时托管前端 dist
const distDir = path.join(__dirname, 'public');
app.use(express.static(distDir));
app.get('*', (req, res) => {
  res.sendFile(path.join(distDir, 'index.html'));
});

// 颜色配置
const DIM_COLORS = {
  EI: '#3b82f6',
  SN: '#22c55e',
  TF: '#f97316',
  JP: '#a855f7',
};

const LETTER_COLORS = ['#3b82f6', '#22c55e', '#f97316', '#a855f7'];
const BG_TOP = '#4f46e5';
const BG_MID = '#4338ca';
const BG_BOT = '#3730a3';

// 生成 SVG 内容
function generateSVG({ type, dimensions, personalityType, dimensionDescs }) {
  const W = 800;
  const H = 1100;

  const ptName = personalityType?.name || '';
  const ptEmoji = personalityType?.emoji || '';
  const ptAlias = personalityType?.alias || '';

  const dimKeys = ['EI', 'SN', 'TF', 'JP'];
  const dimLabels = { EI: '外向-内向', SN: '感觉-直觉', TF: '思考-情感', JP: '判断-知觉' };

  // 构建维度条形图 SVG
  let chartSVGs = '';
  const chartY = 500;
  const chartH = 36;
  const chartGap = 14;
  const barMaxW = W - 120;

  for (let i = 0; i < dimKeys.length; i++) {
    const dim = dimKeys[i];
    const score = dimensions[dim];
    const cy = chartY + i * (chartH + chartGap);
    const dimColor = DIM_COLORS[dim];
    const pctMax = Math.max(score.left, score.right);
    const dom = dim === 'EI' ? (score.left >= score.right ? 'E' : 'I') :
                dim === 'SN' ? (score.left >= score.right ? 'S' : 'N') :
                dim === 'TF' ? (score.left >= score.right ? 'T' : 'F') :
                (score.left >= score.right ? 'J' : 'P');
    const opp = dom === 'E' ? 'I' : dom === 'S' ? 'N' : dom === 'T' ? 'F' : 'P';
    const fillW = Math.round((pctMax / 100) * (barMaxW - 10));

    chartSVGs += `
      <!-- ${dim} bar -->
      <text x="5" y="${cy + 24}" font-family="Arial" font-size="14" fill="#6b7280" text-anchor="start">${score.left}%</text>
      <rect x="50" y="${cy + 5}" width="${barMaxW}" height="${chartH - 10}" rx="8" fill="#e5e7eb"/>
      <rect x="52" y="${cy + 7}" width="${fillW}" height="${chartH - 14}" rx="6" fill="${dimColor}"/>
      <text x="58" y="${cy + 25}" font-family="Arial" font-size="16" font-weight="bold" fill="white">${dom}</text>
      <text x="${barMaxW + 55}" y="${cy + 24}" font-family="Arial" font-size="14" fill="#6b7280">${opp}</text>
      <text x="${barMaxW + 5}" y="${cy + 24}" font-family="Arial" font-size="14" fill="#6b7280" text-anchor="end">${score.right}%</text>
    `;
  }

  // 构建维度徽章 SVG
  let badgeSVGs = '';
  const badgeY = 370;
  const badgeH = 32;
  const badgeW = 168;
  const badgeGap = 12;
  const totalBadgesW = dimKeys.length * badgeW + (dimKeys.length - 1) * badgeGap;
  let badgeX = (W - totalBadgesW) / 2;

  for (const dim of dimKeys) {
    const score = dimensions[dim];
    const pctMax = Math.max(score.left, score.right);
    const dom = dim === 'EI' ? (score.left >= score.right ? 'E' : 'I') :
                dim === 'SN' ? (score.left >= score.right ? 'S' : 'N') :
                dim === 'TF' ? (score.left >= score.right ? 'T' : 'F') :
                (score.left >= score.right ? 'J' : 'P');
    const intColor = pctMax >= 80 ? '#ef4444' : pctMax >= 65 ? '#f97316' : pctMax >= 55 ? '#eab308' : '#9ca3af';

    badgeSVGs += `
      <g transform="translate(${badgeX}, ${badgeY})">
        <rect width="${badgeW}" height="${badgeH}" rx="10" fill="rgba(255,255,255,0.18)"/>
        <text x="12" y="21" font-family="Arial" font-size="13" fill="rgba(255,255,255,0.8)">${dimLabels[dim]}</text>
        <text x="${badgeW - 10}" y="22" font-family="Arial" font-size="15" font-weight="bold" fill="${intColor}" text-anchor="end">${dom} ${pctMax}%</text>
      </g>
    `;
    badgeX += badgeW + badgeGap;
  }

  // 构建人格字母 SVG
  const letterSize = 100;
  const letters = type.split('');
  const totalLWidth = letters.length * letterSize;
  let lStartX = (W - totalLWidth) / 2;
  const letterY = 100;

  let letterSVGs = '';
  for (let i = 0; i < letters.length; i++) {
    const lx = lStartX + i * letterSize;
    letterSVGs += `
      <g transform="translate(${lx}, ${letterY})">
        <circle cx="50" cy="50" r="45" fill="${LETTER_COLORS[i]}" opacity="0.85"/>
        <text x="50" y="72" font-family="Arial" font-size="72" font-weight="bold" fill="white" text-anchor="middle">${letters[i]}</text>
      </g>
    `;
  }

  // 构建个性化画像描述
  const profileY = chartY + (chartH + chartGap) * 4 + 40;
  let descSVGs = '';
  let descY = profileY + 10;

  descSVGs += `<text x="40" y="${descY}" font-family="Arial" font-size="20" font-weight="bold" fill="#1e293b">个性化人格画像</text>`;
  descY += 35;

  for (const dim of dimKeys) {
    const desc = dimensionDescs?.[dim] || '';
    if (!desc) continue;

    const dimScore = dimensions[dim];
    const pctMax = Math.max(dimScore.left, dimScore.right);
    const dimColor = DIM_COLORS[dim];
    const dom = dim === 'EI' ? (dimScore.left >= dimScore.right ? 'E' : 'I') :
                dim === 'SN' ? (dimScore.left >= dimScore.right ? 'S' : 'N') :
                dim === 'TF' ? (dimScore.left >= dimScore.right ? 'T' : 'F') :
                (dimScore.left >= dimScore.right ? 'J' : 'P');

    const shortDesc = desc.replace(/\s+/g, '').slice(0, 130);

    // 维度标签
    descSVGs += `
      <rect x="40" y="${descY - 4}" width="36" height="24" rx="6" fill="${dimColor}"/>
      <text x="58" y="${descY + 14}" font-family="Arial" font-size="15" font-weight="bold" fill="white" text-anchor="middle">${dom}</text>
      <text x="100" y="${descY + 14}" font-family="Arial" font-size="14" fill="#6b7280">${pctMax}%</text>
    `;
    descY += 32;

    // 描述文字（多行）
    const maxCharsPerLine = 44;
    const words = shortDesc.split('');
    let line = '';
    let lineCount = 0;
    for (const char of words) {
      line += char;
      if (line.length >= maxCharsPerLine) {
        descSVGs += `<text x="44" y="${descY + lineCount * 22}" font-family="Arial" font-size="14" fill="#475569">${escapeXml(line)}</text>`;
        descY += 22;
        lineCount++;
        line = '';
      }
    }
    if (line) {
      descSVGs += `<text x="44" y="${descY + lineCount * 22}" font-family="Arial" font-size="14" fill="#475569">${escapeXml(line)}</text>`;
      descY += 26;
    }
    descY += 10;

    if (descY > H - 120) break;
  }

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="bgGrad" x1="0" y1="0" x2="0" y2="${H * 0.42}">
      <stop offset="0%" stop-color="${BG_TOP}"/>
      <stop offset="50%" stop-color="${BG_MID}"/>
      <stop offset="100%" stop-color="${BG_BOT}"/>
    </linearGradient>
    <linearGradient id="grad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${BG_TOP}"/>
      <stop offset="100%" stop-color="${BG_BOT}"/>
    </linearGradient>
  </defs>

  <!-- 顶部渐变背景 -->
  <rect width="${W}" height="${H * 0.42}" fill="url(#bgGrad)"/>

  <!-- 顶部装饰圆 -->
  <circle cx="${W - 90}" cy="60" r="120" fill="white" opacity="0.1"/>
  <circle cx="${W - 30}" cy="120" r="80" fill="white" opacity="0.08"/>

  <!-- 背景底部 -->
  <rect y="${H * 0.42}" width="${W}" height="${H * 0.58}" fill="#f0f4f8"/>

  <!-- 顶部标签 -->
  <text x="${W / 2}" y="50" font-family="Arial" font-size="16" fill="rgba(255,255,255,0.8)" text-anchor="middle">你的 MBTI 人格类型是</text>

  <!-- 人格类型字母 -->
  ${letterSVGs}

  <!-- 人格名称 -->
  ${ptName ? `<text x="${W / 2}" y="295" font-family="Arial" font-size="32" font-weight="bold" fill="white" text-anchor="middle">${ptEmoji} ${escapeXml(ptName)}</text>` : ''}
  ${ptAlias ? `<text x="${W / 2}" y="325" font-family="Arial" font-size="15" fill="rgba(255,255,255,0.75)" text-anchor="middle">The ${escapeXml(ptAlias)}</text>` : ''}

  <!-- 维度徽章 -->
  ${badgeSVGs}

  <!-- 分隔线 -->
  <line x1="40" y1="420" x2="${W - 40}" y2="420" stroke="rgba(255,255,255,0.3)" stroke-width="1"/>

  <!-- 标题 -->
  <text x="40" y="460" font-family="Arial" font-size="18" font-weight="bold" fill="#1e293b">四维度倾向分析</text>

  <!-- 条形图 -->
  ${chartSVGs}

  <!-- 个性化画像 -->
  ${descSVGs}

  <!-- 底部水印 -->
  <line x1="0" y1="${H - 60}" x2="${W}" y2="${H - 60}" stroke="rgba(255,255,255,0.4)" stroke-width="1"/>
  <text x="${W / 2}" y="${H - 35}" font-family="Arial" font-size="14" fill="#94a3b8" text-anchor="middle">MBTI 人格测试 · 测测出品</text>
  <text x="${W / 2}" y="${H - 18}" font-family="Arial" font-size="12" fill="#cbd5e1" text-anchor="middle">${new Date().toLocaleDateString('zh-CN')}</text>
</svg>`;

  return svg;
}

function escapeXml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// API：生成分享图片
app.post('/api/share', async (req, res) => {
  try {
    const { type, dimensions, personalityType, dimensionDescs } = req.body;

    if (!type || !dimensions) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const filename = `MBTI_${type}_${Date.now()}.png`;
    const svgPath = path.join(shareDir, filename.replace('.png', '.svg'));
    const pngPath = path.join(shareDir, filename);

    // 生成 SVG
    const svg = generateSVG({ type, dimensions, personalityType, dimensionDescs });
    fs.writeFileSync(svgPath, svg, 'utf8');

    // 用 ImageMagick 将 SVG 转 PNG
    try {
      execSync(`convert -density 150 "${svgPath}" -quality 95 "${pngPath}"`, { stdio: 'pipe' });
    } catch (convertErr) {
      // SVG->PNG 失败时，尝试直接用 PNG 底图
      console.error('SVG convert error:', convertErr.message);
    }

    // 验证 PNG 是否生成成功
    if (!fs.existsSync(pngPath)) {
      // fallback: 生成纯色占位图
      execSync(`convert -size 800x1100 gradient:"#4f46e5-#3730a3" -pointsize 48 -fill white -gravity center -annotate +0+0 "MBTI ${type}" "${pngPath}"`, { stdio: 'pipe' });
    }

    // 清理 SVG 临时文件
    try { fs.unlinkSync(svgPath); } catch (e) {}

    const url = `/share/${filename}`;
    console.log(`Generated: ${filename}`);
    res.json({ url, filename });
  } catch (err) {
    console.error('Share error:', err);
    res.status(500).json({ error: 'Failed to generate image' });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`MBTI Share Server running on port ${PORT}`);
});
