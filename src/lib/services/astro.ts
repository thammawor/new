import { calculateBazi } from "./bazi";

// ═══════════════════════════════════════════════════
// Types
// ═══════════════════════════════════════════════════

export interface SunSign {
  name: string;
  symbol: string;
}

export interface Ascendant {
  symbol: string;
  name: string;
  degree: number;
}

export interface ChineseZodiac {
  animal: string;
  symbol: string;
}

export interface ThaiDay {
  name: string;
  symbol: string;
}

export interface AstrologyResult {
  bazi: ReturnType<typeof calculateBazi>;
  western: {
    sun: SunSign;
    moon: SunSign;
    rising: Ascendant;
  };
  vedic: {
    sun: SunSign;
    nakshatra: string;
    lagna: string;
  };
  thai: {
    dayName: string;
    daySymbol: string;
    element: string;
  };
  chinese: ChineseZodiac;
  coreEssence: string;
}

// ═══════════════════════════════════════════════════
// Julian Day
// ═══════════════════════════════════════════════════

function toJulianDay(year: number, month: number, day: number): number {
  if (month <= 2) { year -= 1; month += 12; }
  const A = Math.floor(year / 100);
  const B = 2 - A + Math.floor(A / 4);
  return Math.floor(365.25 * (year + 4716)) + Math.floor(30.6001 * (month + 1)) + day + B - 1524.5;
}

// ═══════════════════════════════════════════════════
// Western Sun Sign
// ═══════════════════════════════════════════════════

function getWesternSunSign(month: number, day: number): SunSign {
  if (!month || !day || month < 1 || month > 12 || day < 1) {
    return { name: 'Unknown', symbol: '?' };
  }
  const signs: [number, string, string][] = [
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

// ═══════════════════════════════════════════════════
// Chinese Zodiac
// ═══════════════════════════════════════════════════

const CHINESE_ANIMALS = ['Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake', 'Horse', 'Goat', 'Monkey', 'Rooster', 'Dog', 'Pig'];
const CHINESE_SYMBOLS = ['🐀', '🐂', '🐅', '🐇', '🐉', '🐍', '🐎', '🐐', '🐒', '🐓', '🐕', '🐖'];

function getChineseZodiac(year: number): ChineseZodiac {
  const idx = ((year - 4) % 12 + 12) % 12;
  return { animal: CHINESE_ANIMALS[idx], symbol: CHINESE_SYMBOLS[idx] };
}

// ═══════════════════════════════════════════════════
// Vedic/Sidereal Sun Sign (Lahiri Ayanamsa ~24°)
// ═══════════════════════════════════════════════════

function getVedicSunSign(month: number, day: number): SunSign {
  if (!month || !day || month < 1 || month > 12 || day < 1) {
    return { name: 'Unknown', symbol: '?' };
  }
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

// ═══════════════════════════════════════════════════
// Thai Day of Week
// ═══════════════════════════════════════════════════

const THAI_DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const THAI_DAY_SYMBOLS = ['☉', '☽', '♂', '☿', '♃', '♀', '♄'];

function getThaiDay(year: number, month: number, day: number): ThaiDay {
  const d = new Date(year, month - 1, day);
  const dow = d.getDay();
  return { name: THAI_DAYS[dow], symbol: THAI_DAY_SYMBOLS[dow] };
}

// ═══════════════════════════════════════════════════
// Ascendant (Local Sidereal Time)
// ═══════════════════════════════════════════════════

function calcAscendant(year: number, month: number, day: number, hour: number, minute: number, lon = 100.5): Ascendant {
  const jd = toJulianDay(year, month, day);
  const T = (jd - 2451545.0) / 36525.0;
  let gmst0 = (280.46061837 + 360.98564736629 * (jd - 2451545.0) + 0.000387933 * T * T) % 360;
  if (gmst0 < 0) gmst0 += 360;
  let lst = (gmst0 + lon + (hour + minute / 60) * 15.041067) % 360;
  const lstRad = (lst * Math.PI) / 180;
  const obliquity = (23.4393 - 0.0130 * T) * (Math.PI / 180);
  let asc = Math.atan2(Math.cos(lstRad), -Math.sin(lstRad) * Math.cos(obliquity)) * (180 / Math.PI);
  if (asc < 0) asc += 360;
  const ascSignIdx = Math.floor(asc / 30) % 12;
  const signs = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'];
  const signNames = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
  return { symbol: signs[ascSignIdx], name: signNames[ascSignIdx], degree: Math.floor(asc % 30) };
}

// ═══════════════════════════════════════════════════
// Main Calculator
// ═══════════════════════════════════════════════════

export function calculateAstrology({ birthDate, birthTime, birthPlace }: { birthDate: string; birthTime: string; birthPlace: string }): AstrologyResult {
  if (!birthDate) throw new Error('กรุณากรอกวันเกิด (YYYY-MM-DD)');

  const parts = birthDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(isNaN)) {
    throw new Error('รูปแบบวันที่ไม่ถูกต้อง ใช้ YYYY-MM-DD');
  }

  const [year, month, day] = parts;
  const [hour = 0, minute = 0] = (birthTime || '00:00').split(':').map(Number);

  const western = getWesternSunSign(month, day);
  const vedic = getVedicSunSign(month, day);
  const chinese = getChineseZodiac(year);
  const thaiDay = getThaiDay(year, month, day);
  const bazi = calculateBazi(year, month, day, hour, minute);
  const ascendant = calcAscendant(year, month, day, hour, minute);

  // Nakshatra approximation
  const nakshatras = [
    'Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra',
    'Punarvasu', 'Pushya', 'Ashlesha', 'Magha', 'Purva Phalguni',
    'Uttara Phalguni', 'Hasta', 'Chitra', 'Swati', 'Vishakha',
    'Anuradha', 'Jyeshtha', 'Mula', 'Purva Ashadha', 'Uttara Ashadha',
    'Shravana', 'Dhanishta', 'Shatabhisha', 'Purva Bhadrapada',
    'Uttara Bhadrapada', 'Revati'
  ];
  const nakshatraIdx = Math.floor((day + month * 2 + year) % 27);

  // Core Essence
  const keywords: string[] = [];
  if (western.name === 'Aries' || vedic.name === 'Aries') keywords.push('Initiative');
  if (western.name === 'Leo' || vedic.name === 'Leo') keywords.push('Creativity');
  if (western.name === 'Sagittarius' || vedic.name === 'Sagittarius') keywords.push('Expansion');
  if (bazi.dayMaster.element === '木') keywords.push('Growth');
  if (bazi.dayMaster.element === '火') keywords.push('Passion');
  if (bazi.dayMaster.element === '土') keywords.push('Stability');
  if (bazi.dayMaster.element === '金') keywords.push('Precision');
  if (bazi.dayMaster.element === '水') keywords.push('Wisdom');
  if (chinese.animal === 'Dragon') keywords.push('Power');
  if (chinese.animal === 'Tiger') keywords.push('Courage');

  return {
    bazi,
    western: {
      sun: western,
      moon: { name: western.name, symbol: western.symbol },
      rising: ascendant
    },
    vedic: {
      sun: vedic,
      nakshatra: nakshatras[nakshatraIdx],
      lagna: vedic.name
    },
    thai: {
      dayName: thaiDay.name,
      daySymbol: thaiDay.symbol,
      element: bazi.dayMaster.elementTH
    },
    chinese,
    coreEssence: keywords.slice(0, 3).join(' · ') || 'Balance'
  };
}
