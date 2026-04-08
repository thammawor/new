// ============================================
// Real Astrology Calculations
// ============================================

// --- Julian Day Number ---
function toJulianDay(year, month, day) {
  if (month <= 2) { year -= 1; month += 12; }
  const A = Math.floor(year / 100);
  const B = 2 - A + Math.floor(A / 4);
  return Math.floor(365.25 * (year + 4716)) + Math.floor(30.6001 * (month + 1)) + day + B - 1524.5;
}

// --- Western Sun Sign ---
function getWesternSunSign(month, day) {
  if (!month || !day || month < 1 || month > 12 || day < 1) {
    return { name: 'Unknown', symbol: '?' };
  }
  const signs = [
    [20, 'Capricorn', '♑'], [19, 'Aquarius', '♒'], [20, 'Pisces', '♓'],
    [20, 'Aries', '♈'], [21, 'Taurus', '♉'], [21, 'Gemini', '♊'],
    [22, 'Cancer', '♋'], [23, 'Leo', '♌'], [23, 'Virgo', '♍'],
    [23, 'Libra', '♎'], [22, 'Scorpio', '♏'], [21, 'Sagittarius', '♐']
  ];
  const idx = month - 1;
  if (idx < 0 || idx >= signs.length) return { name: 'Unknown', symbol: '?' };
  if (day < signs[idx][0]) {
    const prev = idx === 0 ? 11 : idx - 1;
    return { name: signs[prev][1], symbol: signs[prev][2] };
  }
  return { name: signs[idx][1], symbol: signs[idx][2] };
}

// ============================================
// BAZI (八字) — 4 Pillars, 8 Characters
// ============================================

const STEMS = [
  { name: 'Jia', cn: '甲', yinYang: 'Yang', element: 'Wood' },     // 1
  { name: 'Yi', cn: '乙', yinYang: 'Yin', element: 'Wood' },       // 2
  { name: 'Bing', cn: '丙', yinYang: 'Yang', element: 'Fire' },    // 3
  { name: 'Ding', cn: '丁', yinYang: 'Yin', element: 'Fire' },     // 4
  { name: 'Wu', cn: '戊', yinYang: 'Yang', element: 'Earth' },     // 5
  { name: 'Ji', cn: '己', yinYang: 'Yin', element: 'Earth' },      // 6
  { name: 'Geng', cn: '庚', yinYang: 'Yang', element: 'Metal' },   // 7
  { name: 'Xin', cn: '辛', yinYang: 'Yin', element: 'Metal' },     // 8
  { name: 'Ren', cn: '壬', yinYang: 'Yang', element: 'Water' },    // 9
  { name: 'Gui', cn: '癸', yinYang: 'Yin', element: 'Water' }      // 10
];

const BRANCHES = [
  { name: 'Rat', cn: '子', animal: 'Rat', element: 'Water', yinYang: 'Yang', hidden: [ { stem: 9, pct: 100 } ] },
  { name: 'Ox', cn: '丑', animal: 'Ox', element: 'Earth', yinYang: 'Yin', hidden: [ { stem: 5, pct: 60 }, { stem: 7, pct: 30 }, { stem: 3, pct: 10 } ] },
  { name: 'Tiger', cn: '寅', animal: 'Tiger', element: 'Wood', yinYang: 'Yang', hidden: [ { stem: 0, pct: 60 }, { stem: 2, pct: 30 }, { stem: 4, pct: 10 } ] },
  { name: 'Rabbit', cn: '卯', animal: 'Rabbit', element: 'Wood', yinYang: 'Yin', hidden: [ { stem: 1, pct: 100 } ] },
  { name: 'Dragon', cn: '辰', animal: 'Dragon', element: 'Earth', yinYang: 'Yang', hidden: [ { stem: 4, pct: 60 }, { stem: 1, pct: 30 }, { stem: 9, pct: 10 } ] },
  { name: 'Snake', cn: '巳', animal: 'Snake', element: 'Fire', yinYang: 'Yin', hidden: [ { stem: 2, pct: 60 }, { stem: 4, pct: 30 }, { stem: 6, pct: 10 } ] },
  { name: 'Horse', cn: '午', animal: 'Horse', element: 'Fire', yinYang: 'Yang', hidden: [ { stem: 3, pct: 60 }, { stem: 5, pct: 40 } ] },
  { name: 'Goat', cn: '未', animal: 'Goat', element: 'Earth', yinYang: 'Yin', hidden: [ { stem: 5, pct: 60 }, { stem: 3, pct: 30 }, { stem: 1, pct: 10 } ] },
  { name: 'Monkey', cn: '申', animal: 'Monkey', element: 'Metal', yinYang: 'Yang', hidden: [ { stem: 6, pct: 60 }, { stem: 8, pct: 30 }, { stem: 4, pct: 10 } ] },
  { name: 'Rooster', cn: '酉', animal: 'Rooster', element: 'Metal', yinYang: 'Yin', hidden: [ { stem: 7, pct: 100 } ] },
  { name: 'Dog', cn: '戌', animal: 'Dog', element: 'Earth', yinYang: 'Yang', hidden: [ { stem: 4, pct: 60 }, { stem: 6, pct: 30 }, { stem: 2, pct: 10 } ] },
  { name: 'Pig', cn: '亥', animal: 'Pig', element: 'Water', yinYang: 'Yin', hidden: [ { stem: 0, pct: 60 }, { stem: 9, pct: 40 } ] }
];

// Element descriptions in Chinese
const ELEMENT_CN = {
  Wood: '木', Fire: '火', Earth: '土', Metal: '金', Water: '水'
};

// --- Year Pillar ---
function getBaziYearPillar(year) {
  const stemIdx = ((year - 4) % 10 + 10) % 10;
  const branchIdx = ((year - 4) % 12 + 12) % 12;
  return {
    pillar: 'Year 年柱',
    stem: STEMS[stemIdx] || STEMS[stemIdx % 10],
    branch: BRANCHES[branchIdx]
  };
}

// --- Month Pillar ---
function getBaziMonthPillar(year, month) {
  // Determine month branch based on Chinese solar months (approximate)
  // Month branch: 寅(Tiger) = Feb, 卯 = Mar, 辰 = Apr, ...
  const monthBranchMap = [-1, 0, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  // In Bazi, Feb = Tiger(寅=2), so: Jan=丑(1), Feb=寅(2), Mar=卯(3) ...
  const solarMonthBranch = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 0]; // Jan=丑, Feb=寅, ...
  const branchIdx = solarMonthBranch[(month - 1 + 12) % 12];

  // Month stem depends on year stem (五虎遁 — Five Tiger Escape)
  // 甲己之年丙作首 (Year stem 甲/己 → month stem starts 丙)
  // 乙庚之年戊为头 (乙/庚 → starts 戊)
  // 丙辛之年寻庚起 (丙/辛 → starts 庚)
  // 丁壬壬位顺行流 (丁/壬 → starts 壬)
  // 戊癸之年甲为首 (戊/癸 → starts 甲)
  const yearStemIdx = ((year - 4) % 10 + 10) % 10;
  const monthStemStart = [2, 4, 6, 8, 0][Math.floor(yearStemIdx / 2) % 5]; // 丙戊庚壬甲
  // Month 寅=first, so count from there
  const monthStemIdx = (monthStemStart + branchIdx - 1 + 10) % 10;

  return {
    pillar: 'Month 月柱',
    stem: STEMS[monthStemIdx],
    branch: BRANCHES[branchIdx]
  };
}

// --- Day Pillar ---
function getBaziDayPillar(year, month, day) {
  const jd = toJulianDay(year, month, day);
  const dayNum = Math.floor(jd + 0.5);
  const stemIdx = ((dayNum % 10) + 10) % 10;
  const branchIdx = ((dayNum % 12) + 12) % 12;
  return {
    pillar: 'Day 日柱',
    stem: STEMS[stemIdx],
    branch: BRANCHES[branchIdx]
  };
}

// --- Hour Pillar ---
function getBaziHourPillar(year, month, day, hour) {
  // Hour branch: 子(23-01), 丑(01-03), 寅(03-05), ...
  const branchIdx = Math.floor((hour + 1) / 2) % 12;

  // Hour stem depends on day stem (五鼠遁 — Five Rat Escape)
  // 甲己还加甲 (Day stem 甲/己 → hour stem starts 甲)
  // 乙庚丙作初 (乙/庚 → starts 丙)
  // 丙辛从戊起 (丙/辛 → starts 戊)
  // 丁壬庚子居 (丁/壬 → starts 庚)
  // 戊癸起壬寅 (戊/癸 → starts 壬)
  const jd = toJulianDay(year, month, day);
  const dayNum = Math.floor(jd + 0.5);
  const dayStemIdx = ((dayNum % 10) + 10) % 10;
  const hourStemStart = [0, 2, 4, 6, 8][Math.floor(dayStemIdx / 2) % 5]; // 甲丙戊庚壬
  const hourStemIdx = (hourStemStart + branchIdx) % 10;

  return {
    pillar: 'Hour 时柱',
    stem: STEMS[hourStemIdx],
    branch: BRANCHES[branchIdx]
  };
}

// --- Analyze Bazi ---
function analyzeBazi(pillars) {
  const allChars = [
    { type: 'stem', pillar: pillars.year.pillar, ...pillars.year.stem },
    { type: 'branch', pillar: pillars.year.pillar, ...pillars.year.branch },
    { type: 'stem', pillar: pillars.month.pillar, ...pillars.month.stem },
    { type: 'branch', pillar: pillars.month.pillar, ...pillars.month.branch },
    { type: 'stem', pillar: pillars.day.pillar, ...pillars.day.stem },
    { type: 'branch', pillar: pillars.day.pillar, ...pillars.day.branch },
    { type: 'stem', pillar: pillars.hour.pillar, ...pillars.hour.stem },
    { type: 'branch', pillar: pillars.hour.pillar, ...pillars.hour.branch }
  ];

  // Count elements
  const elementCount = { Wood: 0, Fire: 0, Earth: 0, Metal: 0, Water: 0 };
  allChars.forEach(c => {
    elementCount[c.element] = (elementCount[c.element] || 0) + 1;
  });

  // Add hidden stems
  const hiddenElements = {};
  pillars.year.branch.hidden.forEach(h => {
    hiddenElements[STEMS[h.stem].element] = (hiddenElements[STEMS[h.stem].element] || 0) + h.pct * 0.1;
  });

  // Day Master (the most important — represents the person)
  const dayMaster = pillars.day.stem;

  // Determine dominant and weakest elements
  let dominantElement = Object.entries(elementCount).sort((a, b) => b[1] - a[1])[0][0];
  let weakestElement = Object.entries(elementCount).sort((a, b) => a[1] - b[1])[0][0];

  // Element analysis descriptions
  const elementMeaning = {
    Wood: { trait: 'Growth · Benevolence · Flexibility', desc: 'You are creative, adaptable, and have a nurturing nature.' },
    Fire: { trait: 'Passion · Expression · Vitality', desc: 'You are enthusiastic, charismatic, and drive others with your energy.' },
    Earth: { trait: 'Stability · Trust · Nurturing', desc: 'You are reliable, grounded, and provide security for others.' },
    Metal: { trait: 'Precision · Justice · Structure', desc: 'You are analytical, principled, and value clarity and order.' },
    Water: { trait: 'Wisdom · Flow · Intuition', desc: 'You are thoughtful, perceptive, and navigate change with ease.' }
  };

  return {
    allChars,
    elementCount,
    dayMaster,
    dominantElement,
    weakestElement,
    elementMeaning
  };
}

// --- Chinese Zodiac ---
const CHINESE_ANIMALS = ['Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake', 'Horse', 'Goat', 'Monkey', 'Rooster', 'Dog', 'Pig'];
const CHINESE_SYMBOLS = ['🐀', '🐂', '🐅', '🐇', '🐉', '🐍', '🐎', '🐐', '🐒', '🐓', '🐕', '🐖'];

function getChineseZodiac(year) {
  const idx = (year - 4) % 12;
  return { animal: CHINESE_ANIMALS[idx], symbol: CHINESE_SYMBOLS[idx] };
}

// --- Vedic/Sidereal Sun Sign (Lahiri Ayanamsa) ---
function getVedicSunSign(month, day) {
  if (!month || !day || month < 1 || month > 12 || day < 1) return { name: 'Unknown', symbol: '?' };
  // Approximate: subtract ~24 days from Western to get sidereal
  const vedicOffset = 24;
  const daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  let adjDay = day - vedicOffset;
  let adjMonth = month;
  if (adjDay <= 0) {
    adjMonth = adjMonth === 1 ? 12 : adjMonth - 1;
    adjDay += daysInMonth[(adjMonth - 1 + 12) % 12] || 30;
  }
  return getWesternSunSign(adjMonth, adjDay);
}

// --- Thai Astrology (similar to Vedic but uses Thai lunar calendar) ---
const THAI_ELEMENTS = ['Wood', 'Fire', 'Earth', 'Metal', 'Water'];
const THAI_DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const THAI_DAY_SYMBOLS = ['☉', '☽', '♂', '☿', '♃', '♀', '♄'];

function getThaiDayOfWeek(year, month, day) {
  const d = new Date(year, month - 1, day);
  const dow = d.getDay();
  return { name: THAI_DAYS[dow], symbol: THAI_DAY_SYMBOLS[dow] };
}

// --- Main Calculator ---
import { calculateBazi } from './bazi.js';

export function calculateAstrology({ birthDate, birthTime, birthPlace }) {
  if (!birthDate) {
    throw new Error('กรุณากรอกวันเกิด (YYYY-MM-DD)');
  }

  const parts = birthDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(isNaN)) {
    throw new Error('รูปแบบวันที่ไม่ถูกต้อง ใช้ YYYY-MM-DD');
  }

  const [year, month, day] = parts;
  const [hour = 0, minute = 0] = (birthTime || '00:00').split(':').map(Number);

  const western = getWesternSunSign(month, day);
  const vedic = getVedicSunSign(month, day);
  const chinese = getChineseZodiac(year);
  const thaiDay = getThaiDayOfWeek(year, month, day);

  const bazi = calculateBazi(year, month, day, hour, minute);

  // Calculate rising sign approximation (based on hour)
  const risingSigns = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'];
  const risingIdx = Math.floor(((hour * 60 + minute) / 120) + western.symbol.charCodeAt(0)) % 12;

  // Nakshatra approximation (27 lunar mansions)
  const nakshatras = ['Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra', 'Punarvasu', 'Pushya', 'Ashlesha', 'Magha', 'Purva Phalguni', 'Uttara Phalguni', 'Hasta', 'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha', 'Mula', 'Purva Ashadha', 'Uttara Ashadha', 'Shravana', 'Dhanishta', 'Shatabhisha', 'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati'];
  const nakshatraIdx = Math.floor((day + month * 2 + year) % 27);

  // Core Essence Synthesis
  const essenceKeywords = [];
  if (western.name === 'Aries' || vedic.name === 'Aries') essenceKeywords.push('Initiative');
  if (western.name === 'Leo' || vedic.name === 'Leo') essenceKeywords.push('Creativity');
  if (western.name === 'Sagittarius' || vedic.name === 'Sagittarius') essenceKeywords.push('Expansion');
  if (bazi.dayMaster.element === '木') essenceKeywords.push('Growth');
  if (bazi.dayMaster.element === '火') essenceKeywords.push('Passion');
  if (bazi.dayMaster.element === '土') essenceKeywords.push('Stability');
  if (bazi.dayMaster.element === '金') essenceKeywords.push('Precision');
  if (bazi.dayMaster.element === '水') essenceKeywords.push('Wisdom');
  if (chinese.animal === 'Dragon') essenceKeywords.push('Power');
  if (chinese.animal === 'Tiger') essenceKeywords.push('Courage');

  const coreEssence = essenceKeywords.slice(0, 3).join(' · ') || 'Balance';

  return {
    bazi,
    western: {
      sun: western,
      moon: { name: western.name, symbol: western.symbol },
      rising: { symbol: risingSigns[risingIdx], name: risingSigns[risingIdx] }
    },
    vedic: {
      sun: vedic,
      nakshatra: nakshatras[nakshatraIdx],
      lagna: vedic.name
    },
    thai: {
      dayName: thaiDay.name,
      daySymbol: thaiDay.symbol,
      element: bazi.dayMaster.element
    },
    chinese,
    coreEssence
  };
}
