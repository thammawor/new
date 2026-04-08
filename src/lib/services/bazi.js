// ============================================
// Bazi (八字) — 4 Pillars 8 Characters
// Full analysis with 十神, 喜用神, 大运
// ============================================

import pkg from 'lunar-javascript';
const { Solar, Yun } = pkg;

// Ten Gods mapping (十神)
const TEN_GODS = {
  '比': { name: '比肩 Bi Jian', desc: 'พี่น้อง เพื่อนฝูง คู่แข่ง — แข็งแกร่ง ดื้อดึง ไม่ยอมคน' },
  '劫': { name: '劫财 Jie Cai', desc: 'แย่งทรัพย์ เสียเงินง่าย แต่กล้าได้กล้าเสีย' },
  '食': { name: '食神 Shi Shen', desc: 'ขุนนางกิน — สติปัญญา ความสุข ความสุนทรีย์' },
  '伤': { name: '伤官 Shang Guan', desc: 'ทำลายขุนนาง — ฉลาด กบฏ สร้างสรรค์ ไม่ชอบอยู่ใต้ใคร' },
  '偏': { name: '偏财 Pian Cai', desc: 'ทรัพย์ลอยตัว — การลงทุน ธุรกิจ โชคลาภ' },
  '正': { name: '正财 Zheng Cai', desc: 'ทรัพย์มั่นคง — เงินเดือน รายได้ประจำ ประหยัด' },
  '杀': { name: '七杀 Qi Sha', desc: 'อำนาจเข้มงวด — ภาวะผู้นำ ตัดสินใจ เด็ดขาด' },
  '官': { name: '正官 Zheng Guan', desc: 'ขุนนางตรง — ระเบียบ วินัย ความรับผิดชอบ' },
  '枭': { name: '偏印 Pian Yin', desc: 'พิมพ์พิศดาร — ลึกลับ คิดลึก เฉลียวฉลาด' },
  '印': { name: '正印 Zheng Yin', desc: 'พิมพ์ตรง — การศึกษา ผู้ใหญ่เมตตา ความรู้' }
};

// Element cycle
const WU_XING = ['木', '火', '土', '金', '水'];
const WU_XING_GEN = { '木': '火', '火': '土', '土': '金', '金': '水', '水': '木' };
const WU_XING_CTL = { '木': '金', '火': '水', '土': '木', '金': '火', '水': '土' };
const WU_XING_TH = { '木': 'ไม้', '火': 'ไฟ', '土': 'ดิน', '金': 'ทอง', '水': 'น้ำ' };

// Stem/Branch element mapping
const STEM_EL = { '甲': '木', '乙': '木', '丙': '火', '丁': '火', '戊': '土', '己': '土', '庚': '金', '辛': '金', '壬': '水', '癸': '水' };
const BRANCH_EL = { '子': '水', '丑': '土', '寅': '木', '卯': '木', '辰': '土', '巳': '火', '午': '火', '未': '土', '申': '金', '酉': '金', '戌': '土', '亥': '水' };

// Day Master personality (detailed)
const DAY_MASTER_DETAIL = {
  '甲': { name: 'เจีย 甲', el: '木', trait: 'ไม้หยาง — ต้นไม้ใหญ่ เติบโตตรงไปข้างหน้า', desc: 'ท่านเหมือนต้นไม้ใหญ่บนภูเขา เติบโตไม่หยุด มีวิสัยทัศน์กว้างไกล เป็นผู้นำโดยธรรมชาติ แต่ดื้อเงียบ ไม่ยอมใครง่ายๆ' },
  '乙': { name: 'อี 乙', el: '木', trait: 'ไม้อิน — ต้นไม้เล็ก ดอกหญ้า อ่อนโยน', desc: 'ท่านเหมือนเถาวัลย์หรือดอกไม้ อ่อนโยนแต่เหนียวแน่น ปรับตัวเก่ง เอาตัวรอดได้ดี มีศิลปะ อ่อนไหว' },
  '丙': { name: 'ปิง 丙', el: '火', trait: 'ไฟหยาง — แสงอาทิตย์ ร้อนแรง ส่องสว่าง', desc: 'ท่านเหมือนดวงอาทิตย์ ร้อนแรง แจ่มใส ให้แสงสว่างแก่ผู้อื่น กล้าแสดงออก ใจกว้าง แต่อาจร้อนเกินไป' },
  '丁': { name: 'ติง 丁', el: '火', trait: 'ไฟอิน — แสงเทียน อุ่นสว่าง เรียบร้อย', desc: 'ท่านเหมือนเทียนหรือโคมไฟ อุ่นสว่าง สงบ เรียบร้อย มีปัญญาภายใน ละเอียดอ่อน แต่อาจไวต่อความรู้สึก' },
  '戊': { name: 'อู้ 戊', el: '土', trait: 'ดินหยาง — ภูเขาใหญ่ มั่นคง หนักแน่น', desc: 'ท่านเหมือนภูเขา มั่นคง หนักแน่น น่าเชื่อถือ เป็นหลักให้ผู้อื่น แต่อาจเฉื่อยชา เปลี่ยนแปลงยาก' },
  '己': { name: 'จี่ 己', el: '土', trait: 'ดินอิน — ดินนา อบอุ่น อุปถัมภ์', desc: 'ท่านเหมือนดินปลูก อ่อนโยน อบอุ่น ดูแลผู้อื่นได้ดี มีความรับผิดชอบ แต่อาจยึดติดความสบาย' },
  '庚': { name: 'เกิง 庚', el: '金', trait: 'ทองหยาง — เหล็กกล้า แข็งแกร่ง ตัดสินใจ', desc: 'ท่านเหมือนเหล็กกล้า แข็งแกร่ง ตัดสินใจเด็ดขาด ยุติธรรม มีหลักการ แต่อาจแข็งกร้าวเกินไป' },
  '辛': { name: 'ซิน 辛', el: '金', trait: 'ทองอิน — ทองคำละเอียด วิจิตร อ่อนไหว', desc: 'ท่านเหมือนทองรูปพรรณ ละเอียดอ่อน มีระดับ ประณีต อ่อนไหวต่อสิ่งรอบตัว แต่อาจจู้จี้' },
  '壬': { name: 'เหริน 壬', el: '水', trait: 'น้ำหยาง — ทะเลสาบ มหาศาล ลึกกว้าง', desc: 'ท่านเหมือนมหาสมุทร ลึกกว้าง ฉลาดหลักแหลม มีวิสัยทัศน์ไกล เปลี่ยนแปลงได้ตลอด แต่อาจไร้ขอบเขต' },
  '癸': { name: 'กุ่ย 癸', el: '水', trait: 'น้ำอิน — หยาดฝน ชุ่มชื้น ละเมียด', desc: 'ท่านเหมือนฝนตก ละเมียดละไม ซึมซับได้ดี มีสัญชาตญาณลึกซึ้ง แต่อาจอ่อนไหวเกินไป' }
};

// Branch characteristics
const BRANCH_DETAIL = {
  '子': { name: 'จื้อ 子', animal: 'ชวด', el: 'น้ำหยาง', trait: 'ฉลาด คล่องแคล่ว มีเสน่ห์ แต่เย็นชา' },
  '丑': { name: 'โฉ่ว 丑', animal: 'ฉลู', el: 'ดินอิน', trait: 'ซื่อสัตย์ ขยัน มั่นคง แต่ดื้อเงียบ' },
  '寅': { name: 'อิ๋น 寅', animal: 'ขาล', el: 'ไม้หยาง', trait: 'กล้าหาญ มีอำนาจนำ แต่ใจร้อน' },
  '卯': { name: 'เหมา 卯', animal: 'เถาะ', el: 'ไม้อิน', trait: 'อ่อนโยน มีศิลปะ แต่ไวต่อความรู้สึก' },
  '辰': { name: 'เฉิน 辰', animal: 'มะโรง', el: 'ดินหยาง', trait: 'กว้างใหญ่ มีวิสัยทัศน์ แต่ยึดติด' },
  '巳': { name: 'ซื่อ 巳', animal: 'มะเส็ง', el: 'ไฟอิน', trait: 'อบอุ่น อ่อนไหว แต่ขี้กังวล' },
  '午': { name: 'อู่ 午', animal: 'มะเมีย', el: 'ไฟหยาง', trait: 'สดใส มีพลัง แต่อาจหุนหัน' },
  '未': { name: 'เว่ย 未', animal: 'มะแม', el: 'ดินอิน', trait: 'อบอุ่น เอาใจใส่ แต่ติดความสบาย' },
  '申': { name: 'เซิน 申', animal: 'วอก', el: 'ทองหยาง', trait: 'ฉลาด คล่องแคล่ว แต่เปลี่ยนแปลงบ่อย' },
  '酉': { name: 'โหย่ว 酉', animal: 'ระกา', el: 'ทองอิน', trait: 'ประณีต มีระดับ แต่จู้จี้' },
  '戌': { name: 'ซวี 戌', animal: 'จอ', el: 'ดินหยาง', trait: 'ซื่อตรง จริงใจ แต่แข็งกร้าว' },
  '亥': { name: 'ไห่ 亥', animal: 'กุน', el: 'น้ำอิน', trait: 'มีน้ำใจ กว้างขวาง แต่ไร้ขอบเขต' }
};

// Pillar meanings
const PILLAR_MEANING = {
  year: { label: 'ปี柱 年柱', desc: 'พื้นเพ ครอบครัว บรรพบุรุษ วัยเด็ก (0-16 ปี)' },
  month: { label: 'เดือน柱 月柱', desc: 'การงาน พ่อแม่ พี่น้อง วัยรุ่น-วัยทำงาน (17-32 ปี)' },
  day: { label: 'วัน柱 日柱', desc: 'ตัวเจ้าชะตา คู่สมรส วัยกลางคน (33-48 ปี)' },
  hour: { label: '時柱 时柱', desc: 'บุตร ลูกน้อง วัยบั้นปลาย (49 ปี ขึ้นไป)' }
};

// Hidden stems
const HIDDEN_STEMS = {
  '子': ['癸'], '丑': ['己', '癸', '辛'], '寅': ['甲', '丙', '戊'],
  '卯': ['乙'], '辰': ['戊', '乙', '癸'], '巳': ['丙', '戊', '庚'],
  '午': ['丁', '己'], '未': ['己', '丁', '乙'], '申': ['庚', '戊', '壬'],
  '酉': ['辛'], '戌': ['戊', '辛', '丁'], '亥': ['壬', '甲']
};

// Ten God calculation
function getTenGod(dayStemEl, targetStemEl, dayStem, targetStem) {
  const dayIdx = WU_XING.indexOf(dayStemEl);
  const targetIdx = WU_XING.indexOf(targetStemEl);
  if (dayIdx < 0 || targetIdx < 0) return '?';

  if (dayStem === targetStem) return '比';

  const isSameYinYang = (dayStem.charCodeAt(0) % 2) === (targetStem.charCodeAt(0) % 2);

  if (targetIdx === dayIdx) return isSameYinYang ? '比' : '劫';
  if (targetIdx === (dayIdx + 1) % 5) return isSameYinYang ? '食' : '伤';
  if (targetIdx === (dayIdx + 2) % 5) return isSameYinYang ? '偏' : '正';
  if (targetIdx === (dayIdx + 3) % 5) return isSameYinYang ? '杀' : '官';
  if (targetIdx === (dayIdx + 4) % 5) return isSameYinYang ? '枭' : '印';

  return '?';
}

export function calculateBazi(year, month, day, hour = 0, minute = 0) {
  const solar = Solar.fromYmdHms(year, month, day, hour, minute, 0);
  const lunar = solar.getLunar();
  const eightChar = lunar.getEightChar();

  // Get 4 pillars
  const pillarsRaw = {
    year: eightChar.getYear(),
    month: eightChar.getMonth(),
    day: eightChar.getDay(),
    hour: eightChar.getTime()
  };

  // Parse pillars
  const pillars = {};
  const elementCount = { '木': 0, '火': 0, '土': 0, '金': 0, '水': 0 };

  for (const key of ['year', 'month', 'day', 'hour']) {
    const gz = pillarsRaw[key];
    const gan = gz.substring(0, 1);
    const zhi = gz.substring(1, 2);
    const ganEl = STEM_EL[gan] || '';
    const zhiEl = BRANCH_EL[zhi] || '';

    elementCount[ganEl] = (elementCount[ganEl] || 0) + 1;
    elementCount[zhiEl] = (elementCount[zhiEl] || 0) + 1;

    pillars[key] = {
      gan, zhi, ganEl, zhiEl,
      ganFull: DAY_MASTER_DETAIL[gan] || {},
      zhiFull: BRANCH_DETAIL[zhi] || {},
      meaning: PILLAR_MEANING[key]
    };
  }

  // Day Master
  const dayMasterEl = pillars.day.ganEl;
  const dayMaster = {
    name: pillars.day.gan,
    element: dayMasterEl,
    elementTH: WU_XING_TH[dayMasterEl],
    ...DAY_MASTER_DETAIL[pillars.day.gan]
  };

  // Ten Gods for all stems
  const tenGods = {};
  for (const key of ['year', 'month', 'day', 'hour']) {
    const stem = pillars[key].gan;
    const god = getTenGod(dayMasterEl, pillars[key].ganEl, pillars.day.gan, stem);
    const hiddenGods = HIDDEN_STEMS[pillars[key].zhi]?.map(hs => {
      const hsEl = STEM_EL[hs] || '';
      const hsGod = getTenGod(dayMasterEl, hsEl, pillars.day.gan, hs);
      return { stem: hs, el: hsEl, tenGod: TEN_GODS[hsGod] || { name: '—', desc: '' } };
    }) || [];

    tenGods[key] = { stem: TEN_GODS[god] || { name: '—', desc: '' }, hidden: hiddenGods };
  }

  // Determine Favorable/Unfavorable elements (喜用神)
  const dayMasterStrength = elementCount[dayMasterEl] || 0;
  const producingEl = WU_XING.find(el => WU_XING_GEN[el] === dayMasterEl);
  const controlledEl = WU_XING.find(el => WU_XING_CTL[dayMasterEl] === el);

  let favorable = [];
  let unfavorable = [];

  if (dayMasterStrength >= 3) {
    favorable = [controlledEl, WU_XING_GEN[dayMasterEl]];
    unfavorable = [dayMasterEl, producingEl];
  } else if (dayMasterStrength <= 1) {
    favorable = [dayMasterEl, producingEl];
    unfavorable = [controlledEl, WU_XING_GEN[dayMasterEl]];
  } else {
    favorable = [controlledEl];
    unfavorable = [WU_XING_CTL[dayMasterEl]];
  }

  // Luck Pillars (大运)
  let luckPillars = [];
  try {
    const yun = Yun.fromEightChar(eightChar, 0);
    const daYunArr = yun.getDaYun();

    for (let i = 1; i < Math.min(daYunArr.length, 9); i++) {
      const dy = daYunArr[i];
      const startAge = dy.getStartAge();
      const endAge = dy.getEndAge();
      const startYearAge = dy.getStartYear();
      const ganZhi = dy.getGanZhi();
      const gan = ganZhi.substring(0, 1);
      const zhi = ganZhi.substring(1, 2);
      const god = getTenGod(dayMasterEl, STEM_EL[gan] || '', pillars.day.gan, gan);

      luckPillars.push({
        index: i, gan, zhi,
        ganEl: STEM_EL[gan] || '', zhiEl: BRANCH_EL[zhi] || '',
        tenGod: TEN_GODS[god] || { name: '—', desc: '' },
        startAge, endAge, startYearAge, ganZhi
      });
    }
  } catch (e) {
    luckPillars = [];
  }

  // Element analysis
  const presentElements = Object.entries(elementCount).filter(([_, v]) => v > 0).map(([k]) => `${WU_XING_TH[k]} (${k})`);
  const missingElements = Object.entries(elementCount).filter(([_, v]) => v === 0).map(([k]) => `${WU_XING_TH[k]} (${k})`);

  let sortedElements = Object.entries(elementCount).sort((a, b) => b[1] - a[1]);
  const strongest = { element: WU_XING_TH[sortedElements[0][0]], char: sortedElements[0][0], count: sortedElements[0][1] };
  const weakest = { element: WU_XING_TH[sortedElements[sortedElements.length - 1][0]], char: sortedElements[sortedElements.length - 1][0], count: sortedElements[sortedElements.length - 1][1] };

  // Relationship analysis
  const spouseRelations = {
    '子': 'คู่ครองฉลาดหลักแหลม มีเสน่ห์ แต่เย็นชา ไม่แสดงออก ต้องเรียนรู้ที่จะเปิดใจ',
    '丑': 'คู่ครองซื่อสัตย์ มั่นคง รับผิดชอบสูง แต่ดื้อเงียบ ไม่ยอมเปลี่ยนใจง่าย',
    '寅': 'คู่ครองกล้าหาญ มีอำนาจนำ ภาวะผู้นำสูง แต่ใจร้อน ต้องรู้จักอดทน',
    '卯': 'คู่ครองอ่อนโยน มีศิลปะ จิตใจละเอียดอ่อน แต่ไวต่อความรู้สึก ต้องให้กำลังใจ',
    '辰': 'คู่ครองกว้างใหญ่ มีวิสัยทัศน์ ใหญ่ใจ แต่ยึดติดความคิด ต้องเรียนรู้ที่จะปล่อยวาง',
    '巳': 'คู่ครองอบอุ่น อ่อนไหว เอาใจใส่ แต่ขี้กังวล ต้องให้ความมั่นใจ',
    '午': 'คู่ครองสดใส มีพลัง กล้าแสดงออก แต่หุนหันพลันแล่น ต้องรู้จักคิดก่อนทำ',
    '未': 'คู่ครองอบอุ่น เอาใจใส่ ดูแลดี แต่ติดความสบาย ต้องสร้างแรงบันดาลใจ',
    '申': 'คู่ครองฉลาด คล่องแคล่ว แก้ปัญหาเก่ง แต่เปลี่ยนแปลงบ่อย ต้องให้ความมั่นคง',
    '酉': 'คู่ครองประณีต มีระดับ มีมาตรฐาน แต่จู้จี้ ต้องเรียนรู้ที่จะยอมรับ',
    '戌': 'คู่ครองซื่อตรง จริงใจ ปกป้อง แต่แข็งกร้าว ต้องรู้จักอ่อนโยน',
    '亥': 'คู่ครองมีน้ำใจ กว้างขวาง เมตตา แต่ไร้ขอบเขต ต้องสร้างกรอบ'
  };

  return {
    pillars,
    dayMaster,
    tenGods,
    elementCount,
    elementTH: WU_XING_TH,
    presentElements,
    missingElements,
    strongest,
    weakest,
    favorable: favorable.map(el => ({ el, name: WU_XING_TH[el] })),
    unfavorable: unfavorable.map(el => ({ el, name: WU_XING_TH[el] })),
    luckPillars,
    spouseRelation: spouseRelations[pillars.day.zhi] || 'ต้องดูเพิ่มเติม',
    lunarInfo: {
      yearName: lunar.getYearInGanZhi(),
      monthName: lunar.getMonthInGanZhi(),
      dayName: lunar.getDayInGanZhi(),
      timeName: lunar.getTimeInGanZhi()
    }
  };
}
