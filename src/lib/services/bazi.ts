import { Solar, Lunar } from "lunar-javascript";

// ═══════════════════════════════════════════════════
// BaZi (八字) Four Pillars Calculator
// ═══════════════════════════════════════════════════

// --- Constants ---

export const STEMS = [
  { name: '甲', nameTH: 'เจี่ย', pinyin: 'Jia', yinYang: 'หยาง', element: '木', elementTH: 'ไม้' },
  { name: '乙', nameTH: 'อี่', pinyin: 'Yi', yinYang: 'หยิน', element: '木', elementTH: 'ไม้' },
  { name: '丙', nameTH: 'ปิ่ง', pinyin: 'Bing', yinYang: 'หยาง', element: '火', elementTH: 'ไฟ' },
  { name: '丁', nameTH: 'ติง', pinyin: 'Ding', yinYang: 'หยิน', element: '火', elementTH: 'ไฟ' },
  { name: '戊', nameTH: 'อู้', pinyin: 'Wu', yinYang: 'หยาง', element: '土', elementTH: 'ดิน' },
  { name: '己', nameTH: 'จี่', pinyin: 'Ji', yinYang: 'หยิน', element: '土', elementTH: 'ดิน' },
  { name: '庚', nameTH: 'เกิง', pinyin: 'Geng', yinYang: 'หยาง', element: '金', elementTH: 'ทอง' },
  { name: '辛', nameTH: 'ซิน', pinyin: 'Xin', yinYang: 'หยิน', element: '金', elementTH: 'ทอง' },
  { name: '壬', nameTH: 'เหริน', pinyin: 'Ren', yinYang: 'หยาง', element: '水', elementTH: 'น้ำ' },
  { name: '癸', nameTH: 'กุ่ย', pinyin: 'Gui', yinYang: 'หยิน', element: '水', elementTH: 'น้ำ' }
];

export const BRANCHES = [
  { name: '子', nameTH: 'จื่อ', animal: 'ชวด', animalCN: '鼠', element: '水', elementTH: 'น้ำ', yinYang: 'หยาง',
    hidden: [{ stemIdx: 9, pct: 100 }] },
  { name: '丑', nameTH: 'โฉ่ว', animal: 'ฉลู', animalCN: '牛', element: '土', elementTH: 'ดิน', yinYang: 'หยิน',
    hidden: [{ stemIdx: 4, pct: 60 }, { stemIdx: 6, pct: 30 }, { stemIdx: 2, pct: 10 }] },
  { name: '寅', nameTH: 'อิ๋น', animal: 'ขาล', animalCN: '虎', element: '木', elementTH: 'ไม้', yinYang: 'หยาง',
    hidden: [{ stemIdx: 0, pct: 60 }, { stemIdx: 2, pct: 30 }, { stemIdx: 4, pct: 10 }] },
  { name: '卯', nameTH: 'เหมา', animal: 'เถาะ', animalCN: '兔', element: '木', elementTH: 'ไม้', yinYang: 'หยิน',
    hidden: [{ stemIdx: 1, pct: 100 }] },
  { name: '辰', nameTH: 'เฉิน', animal: 'มะโรง', animalCN: '龙', element: '土', elementTH: 'ดิน', yinYang: 'หยาง',
    hidden: [{ stemIdx: 4, pct: 60 }, { stemIdx: 1, pct: 30 }, { stemIdx: 9, pct: 10 }] },
  { name: '巳', nameTH: 'ซื่อ', animal: 'มะเส็ง', animalCN: '蛇', element: '火', elementTH: 'ไฟ', yinYang: 'หยิน',
    hidden: [{ stemIdx: 2, pct: 60 }, { stemIdx: 4, pct: 30 }, { stemIdx: 6, pct: 10 }] },
  { name: '午', nameTH: 'อู่', animal: 'มะเมีย', animalCN: '马', element: '火', elementTH: 'ไฟ', yinYang: 'หยาง',
    hidden: [{ stemIdx: 3, pct: 60 }, { stemIdx: 5, pct: 40 }] },
  { name: '未', nameTH: 'เว่ย', animal: 'มะแม', animalCN: '羊', element: '土', elementTH: 'ดิน', yinYang: 'หยิน',
    hidden: [{ stemIdx: 5, pct: 60 }, { stemIdx: 3, pct: 30 }, { stemIdx: 1, pct: 10 }] },
  { name: '申', nameTH: 'เซิน', animal: 'วอก', animalCN: '猴', element: '金', elementTH: 'ทอง', yinYang: 'หยาง',
    hidden: [{ stemIdx: 6, pct: 60 }, { stemIdx: 8, pct: 30 }, { stemIdx: 4, pct: 10 }] },
  { name: '酉', nameTH: 'โหย่ว', animal: 'ระกา', animalCN: '鸡', element: '金', elementTH: 'ทอง', yinYang: 'หยิน',
    hidden: [{ stemIdx: 7, pct: 100 }] },
  { name: '戌', nameTH: 'ซวี', animal: 'จอ', animalCN: '狗', element: '土', elementTH: 'ดิน', yinYang: 'หยาง',
    hidden: [{ stemIdx: 4, pct: 60 }, { stemIdx: 6, pct: 30 }, { stemIdx: 2, pct: 10 }] },
  { name: '亥', nameTH: 'ไห่', animal: 'กุน', animalCN: '猪', element: '水', elementTH: 'น้ำ', yinYang: 'หยิน',
    hidden: [{ stemIdx: 0, pct: 60 }, { stemIdx: 9, pct: 40 }] }
];

// Ten Gods (十神)
export const TEN_GODS = [
  { name: '比肩', nameTH: 'ปี่เกียน', meaning: 'เพื่อน/คู่แข่ง', desc: 'ความมุ่งมั่น การแข่งขัน อิสระ' },
  { name: '劫财', nameTH: 'เกี้ยชัว', meaning: 'แย่งทรัพย์/พี่น้อง', desc: 'กล้าเสี่ยง ไม่ยอมแพ้ สูญเสีย' },
  { name: '食神', nameTH: 'สิกซิ้ง', meaning: 'สติปัญญา/ความสุข', desc: 'ความคิดสร้างสรรค์ ความสุข ความสงบ' },
  { name: '伤官', nameTH: 'ซางกัว', meaning: 'ทำลายกฎ/อัจฉริยะ', desc: 'ฉลาดหลักแหลม กบฏ ไม่ยอมรับอำนาจ' },
  { name: '偏财', nameTH: 'เพียนชัว', meaning: 'ทรัพย์พิเศษ/พ่อ', desc: 'โชคลาภ ไม่แน่นอน ธุรกิจ' },
  { name: '正财', nameTH: 'เจิ้งชัว', meaning: 'ทรัพย์ประจำ/เมีย', desc: 'รายได้มั่นคง ทำงานหนัก' },
  { name: '偏官', nameTH: 'เพียนกัว', meaning: 'อำนาจ/ความกดดัน', desc: 'ความเป็นผู้นำ ความเครียด การต่อสู้' },
  { name: '正官', nameTH: 'เจิ้งกัว', meaning: 'หน้าที่/กฎระเบียบ', desc: 'ความรับผิดชอบ วินัย ชื่อเสียง' },
  { name: '偏印', nameTH: 'เพียนอิ้น', meaning: 'ปัญญาพิเศษ/แม่เลี้ยง', desc: 'สัญชาตญาณ ลึกลับ แปลกใหม่' },
  { name: '正印', nameTH: 'เจิ้งอิ้น', meaning: 'ปัญญา/มารดา', desc: 'การเรียนรู้ การคุ้มครอง ความเมตตา' }
];

// Day Master descriptions
export const DAY_MASTERS = [
  {
    name: '甲木', nameTH: 'เจี่ยหมู่ — ไม้ใหญ่', element: '木', elementTH: 'ไม้',
    trait: 'เติบโต มั่นคง มีเมตตา',
    desc: 'คุณเหมือนต้นไม้ใหญ่ — เติบโตช้า แต่มั่นคง มีเมตตา ให้ความคุ้มครองผู้อื่น ไม่ยอมหักง่าย ชอบช่วยเหลือ มีวิสัยทัศน์กว้างไกล แต่บางครั้งดื้อรั้น ยึดมั่นในความคิดตัวเอง',
    career: 'การศึกษา สาธารณสุข สิ่งแวดล้อม เกษตร การเขียน ศิลปะ',
    health: 'ระวัง: ตับ ถุงน้ำดี เส้นเอ็น สายตา — นอนให้พอ อย่านอนดึก'
  },
  {
    name: '乙木', nameTH: 'อีหมู่ — ไม้เลื้อย', element: '木', elementTH: 'ไม้',
    trait: 'ยืดหยุ่น ปรับตัว ดีplomasi',
    desc: 'คุณเหมือนเถาวัลย์หรือดอกไม้ — ยืดหยุ่น ปรับตัวเก่ง มีศิลปะ ดีplomasi อ่อนโยน แต่ภายในแข็งแกร่ง สามารถคืบคลานไปทุกที่ที่想要的',
    career: 'ศิลปะ การออกแบบ การทูต การเขียน งานสร้างสรรค์',
    health: 'ระวัง: ตับ เส้นประสาท ระบบประสาท — ฝึกโยคะ ทำสมาธิ'
  },
  {
    name: '丙火', nameTH: 'ปิ่งหั่ว — ไฟดวงอาทิตย์', element: '火', elementTH: 'ไฟ',
    trait: 'สว่างไสว มีเสน่ห์ เป็นผู้นำ',
    desc: 'คุณเหมือนดวงอาทิตย์ — สว่างไสว มีเสน่ห์ ความเป็นผู้นำโดยธรรมชาติ ให้แสงสว่างและความอบอุ่นแก่ผู้อื่น กล้าแสดงออก มองโลกในแง่ดี แต่บางครั้งใจร้อน',
    career: 'การเมือง สื่อสาร บันเทิง ผู้นำ การตลาด พลังงาน',
    health: 'ระวัง: หัวใจ เลือด ความดัน ตา — ออกกำลังกายสม่ำเสมอ ควบคุมความเครียด'
  },
  {
    name: '丁火', nameTH: 'ติงหั่ว — ไฟเทียน', element: '火', elementTH: 'ไฟ',
    trait: 'อบอุ่น ลึกซึ้ง มีเมตตา',
    desc: 'คุณเหมือนเทียนหรือตะเกียง — อบอุ่น ลึกซึ้ง ให้แสงสว่างในที่มืด มีเมตตา เข้าใจผู้อื่น คิดลึกซึ้ง แต่บางครั้งอ่อนไหวเกินไป',
    career: 'การสอน ที่ปรึกษา วิจัย ศาสนา งานช่วยเหลือ',
    health: 'ระวัง: หัวใจ ดวงตา ระบบประสาท — ทำสมาธิ อย่าใช้สายตามาก'
  },
  {
    name: '戊土', nameTH: 'อู้ถู่ — ดินภูเขา', element: '土', elementTH: 'ดิน',
    trait: 'มั่นคง หนักแน่น น่าเชื่อถือ',
    desc: 'คุณเหมือนภูเขา — มั่นคง หนักแน่น น่าเชื่อถือ ปกป้องผู้อื่น ไม่หวั่นไหวง่าย ซื่อสัตย์ แต่บางครั้งเฉื่อยชา เปลี่ยนแปลงยาก',
    career: 'อสังหาริมทรัพย์ การเงิน บริหาร ราชการ วิศวกรรม',
    health: 'ระวัง: กระเพาะ ม้าม กล้ามเนื้อ — กินเป็นเวลา อย่ากินจุบจิบ'
  },
  {
    name: '己土', nameTH: 'จี่ถู่ — ดินนา', element: '土', elementTH: 'ดิน',
    trait: 'เลี้ยงดู อดทน ละเอียดอ่อน',
    desc: 'คุณเหมือนดินเพาะปลูก — เลี้ยงดูผู้อื่น อดทน ละเอียดอ่อน มีน้ำใจ ให้โอกาสผู้อื่นเติบโต แต่บางครั้งยึดติดมากเกินไป',
    career: 'เกษตร อาหาร การดูแล บริหารทรัพยากรบุคคล',
    health: 'ระวัง: กระเพาะ ระบบย่อยอาหาร — กินอาหารที่มีประโยชน์'
  },
  {
    name: '庚金', nameTH: 'เกิงจิน — ทองคำ', element: '金', elementTH: 'ทอง',
    trait: 'แข็งแกร่ง ยุติธรรม เด็ดขาด',
    desc: 'คุณเหมือนดาบหรือเหล็ก — แข็งแกร่ง ยุติธรรม เด็ดขาด มีหลักการ ตัดสินใจเด็ดขาด กล้าหาญ แต่บางครั้งเข้มงวดเกินไป',
    career: 'กฎหมาย การทหาร เทคโนโลยี วิเคราะห์ วิศวกรรม',
    health: 'ระวัง: ปอด ลำไส้ใหญ่ ผิวหนัง จมูก — หลีกเลี่ยงมลภาวะ'
  },
  {
    name: '辛金', nameTH: 'ซินจิน — เพชรพลอย', element: '金', elementTH: 'ทอง',
    trait: 'ประณีต มีคุณค่า ลึกซึ้ง',
    desc: 'คุณเหมือนเพชรหรือเครื่องประดับ — ประณีต มีคุณค่า ต้องการความสมบูรณ์แบบ ลึกซึ้ง มีรสนิยม แต่บางครั้งอ่อนไหวต่อคำวิจารณ์',
    career: 'เครื่องประดับ ความงาม ศิลปะ การเงิน งานที่ต้องการความละเอียด',
    health: 'ระวัง: ปอด ผิวหนัง ระบบทางเดินหายใจ — ดูแลผิวพรรณ'
  },
  {
    name: '壬水', nameTH: 'เหรินสุ่ย — น้ำใหญ่', element: '水', elementTH: 'น้ำ',
    trait: 'ไหลลื่น ฉลาด มีวิสัยทัศน์',
    desc: 'คุณเหมือนแม่น้ำหรือทะเล — ไหลลื่น ฉลาด มีวิสัยทัศน์ ปรับตัวเก่ง เข้ากับคนง่าย เรียนรู้เร็ว แต่บางครั้งลอยไปมา ไม่มีจุดยืน',
    career: 'การค้าระหว่างประเทศ การท่องเที่ยว สื่อสาร วิจัย',
    health: 'ระวัง: ไต กระเพาะปัสสาวะ หู — ดื่มน้ำให้เพียงพอ'
  },
  {
    name: '癸水', nameTH: 'กุ่ยสุ่ย — น้ำฝน', element: '水', elementTH: 'น้ำ',
    trait: 'ลึกลับ สัญชาตญาณ อ่อนโยน',
    desc: 'คุณเหมือนฝนหรือน้ำค้าง — ลึกลับ สัญชาตญาณแรงกล้า อ่อนโยน แต่แทรกซึมได้ทุกที่ เข้าใจผู้อื่นลึกซึ้ง มีจินตนาการสูง แต่บางครั้งเก็บตัว',
    career: 'วิจัย จิตวิทยา ศิลปะ ปรัชญา งานที่ใช้สัญชาตญาณ',
    health: 'ระวัง: ไต ระบบสืบพันธุ์ หู — อย่ากลั้นปัสสาวะ'
  }
];

// ─── Calculate Pillar from lunar-javascript ───
export function calculateBazi(year: number, month: number, day: number, hour: number, minute: number) {
  const solar = Solar.fromYmdHms(year, month, day, hour, minute, 0);
  const lunar = solar.getLunar();
  const bazi = lunar.getEightChar();

  // Get the four pillars
  const yearGan = bazi.getYearGan();  // Heavenly Stem of Year
  const yearZhi = bazi.getYearZhi();  // Earthly Branch of Year
  const monthGan = bazi.getMonthGan();
  const monthZhi = bazi.getMonthZhi();
  const dayGan = bazi.getDayGan();
  const dayZhi = bazi.getDayZhi();
  const hourGan = bazi.getTimeGan();
  const hourZhi = bazi.getTimeZhi();

  // Find indices
  const findStem = (name: string) => STEMS.findIndex(s => s.name === name);
  const findBranch = (name: string) => BRANCHES.findIndex(b => b.name === name);

  const yearGanIdx = findStem(yearGan);
  const yearZhiIdx = findBranch(yearZhi);
  const monthGanIdx = findStem(monthGan);
  const monthZhiIdx = findBranch(monthZhi);
  const dayGanIdx = findStem(dayGan);
  const dayZhiIdx = findBranch(dayZhi);
  const hourGanIdx = findStem(hourGan);
  const hourZhiIdx = findBranch(hourZhi);

  // Day Master
  const dayMaster = DAY_MASTERS[dayGanIdx];

  // Element count
  const elementCount = { '木': 0, '火': 0, '土': 0, '金': 0, '水': 0 };
  const allElements = [
    STEMS[yearGanIdx].element, BRANCHES[yearZhiIdx].element,
    STEMS[monthGanIdx].element, BRANCHES[monthZhiIdx].element,
    STEMS[dayGanIdx].element, BRANCHES[dayZhiIdx].element,
    STEMS[hourGanIdx].element, BRANCHES[hourZhiIdx].element
  ];
  allElements.forEach(el => { elementCount[el] = (elementCount[el] || 0) + 1; });

  // Ten Gods calculation
  function calcTenGod(ganIdx: number, dayGanIdx: number) {
    const diff = (ganIdx - dayGanIdx + 10) % 10;
    return TEN_GODS[diff];
  }

  // Hidden stems Ten Gods
  function calcHiddenTenGods(branchIdx: number, dayGanIdx: number) {
    return BRANCHES[branchIdx].hidden.map(h => ({
      stem: STEMS[h.stemIdx],
      pct: h.pct,
      tenGod: calcTenGod(h.stemIdx, dayGanIdx),
      el: STEMS[h.stemIdx].elementTH
    }));
  }

  // Strongest/Weakest element
  const sorted = Object.entries(elementCount).sort((a, b) => b[1] - a[1]);
  const strongest = { element: sorted[0][0], count: sorted[0][1] };
  const weakest = { element: sorted[sorted.length - 1][0], count: sorted[sorted.length - 1][1] };

  // Favorable/Unfavorable (simplified)
  const favorable = [];
  const unfavorable = [];
  const elNames: Record<string, string> = { '木': 'ไม้', '火': 'ไฟ', '土': 'ดิน', '金': 'ทอง', '水': 'น้ำ' };

  // If day master is strong, favorable is what controls it; if weak, favorable is what supports it
  const dmElement = dayMaster.element;
  const dmCount = elementCount[dmElement] || 0;
  const supportElements = dmElement === '木' ? ['水', '木'] : dmElement === '火' ? ['木', '火'] : dmElement === '土' ? ['火', '土'] : dmElement === '金' ? ['土', '金'] : ['金', '水'];
  const weakenElements = dmElement === '木' ? ['金', '火'] : dmElement === '火' ? ['水', '土'] : dmElement === '土' ? ['木', '金'] : dmElement === '金' ? ['火', '水'] : ['土', '木'];

  if (dmCount >= 3) {
    // Strong day master — favorable is what weakens it
    favorable.push(...weakenElements.map(el => ({ name: elNames[el], el })));
    unfavorable.push(...supportElements.map(el => ({ name: elNames[el], el })));
  } else {
    // Weak day master — favorable is what supports it
    favorable.push(...supportElements.map(el => ({ name: elNames[el], el })));
    unfavorable.push(...weakenElements.map(el => ({ name: elNames[el], el })));
  }

  // Luck pillars (大运) — simplified
  const luckPillars: Array<{ gan: string; zhi: string; ganEl: string; zhiEl: string; startAge: number; endAge: number; startYearAge: number; tenGod: any }> = [];
  try {
    const yun = bazi.getYun(solar.getYear() % 2 === 0 ? 1 : 0);
    const daYunArr = yun.getDaYun();
    for (let i = 1; i < Math.min(daYunArr.length, 9); i++) {
      const dy = daYunArr[i];
      const gan = dy.getGan();
      const zhi = dy.getZhi();
      luckPillars.push({
        gan,
        zhi,
        ganEl: STEMS[findStem(gan)]?.elementTH || '',
        zhiEl: BRANCHES[findBranch(zhi)]?.elementTH || '',
        startAge: dy.getStartAge(),
        endAge: dy.getEndAge(),
        startYearAge: dy.getStartYear(),
        tenGod: calcTenGod(findStem(gan), dayGanIdx)
      });
    }
  } catch (e) {
    // Luck pillars calculation may fail for edge cases
  }

  // Spouse relation (simplified from day branch)
  const spouseBranch = BRANCHES[dayZhiIdx];
  const spouseRelation = `คู่ครองอยู่ใต้ ${spouseBranch.nameTH} (${spouseBranch.animal}) — ธาตุ${spouseBranch.elementTH}`;

  return {
    pillars: {
      year: {
        gan: STEMS[yearGanIdx].name,
        zhi: BRANCHES[yearZhiIdx].name,
        ganTH: STEMS[yearGanIdx].nameTH,
        zhiTH: BRANCHES[yearZhiIdx].nameTH,
        zhiFull: BRANCHES[yearZhiIdx],
        meaning: { label: 'ปี柱 — บรรพบุรุษ รากฐาน', desc: 'พื้นเพ ครอบครัว สภาพแวดล้อมตอนเด็ก' }
      },
      month: {
        gan: STEMS[monthGanIdx].name,
        zhi: BRANCHES[monthZhiIdx].name,
        ganTH: STEMS[monthGanIdx].nameTH,
        zhiTH: BRANCHES[monthZhiIdx].nameTH,
        zhiFull: BRANCHES[monthZhiIdx],
        meaning: { label: 'เดือน柱 — พ่อแม่ พี่น้อง', desc: 'การเลี้ยงดู สภาพแวดล้อมตอนวัยรุ่น' }
      },
      day: {
        gan: STEMS[dayGanIdx].name,
        zhi: BRANCHES[dayZhiIdx].name,
        ganTH: STEMS[dayGanIdx].nameTH,
        zhiTH: BRANCHES[dayZhiIdx].nameTH,
        zhiFull: BRANCHES[dayZhiIdx],
        meaning: { label: 'วัน柱 — ตัวเจ้า คู่ครอง', desc: 'ตัวตน ลึกๆ ความรัก' }
      },
      hour: {
        gan: STEMS[hourGanIdx].name,
        zhi: BRANCHES[hourZhiIdx].name,
        ganTH: STEMS[hourGanIdx].nameTH,
        zhiTH: BRANCHES[hourZhiIdx].nameTH,
        zhiFull: BRANCHES[hourZhiIdx],
        meaning: { label: 'เวลา柱 — ลูกน้อง อนาคต', desc: 'บั้นปลาย ลูกหลาน ผลงาน' }
      }
    },
    dayMaster: {
      ...dayMaster,
      name: STEMS[dayGanIdx].name,
      nameTH: STEMS[dayGanIdx].nameTH
    },
    elementCount,
    tenGods: {
      year: { stem: calcTenGod(yearGanIdx, dayGanIdx), hidden: calcHiddenTenGods(yearZhiIdx, dayGanIdx) },
      month: { stem: calcTenGod(monthGanIdx, dayGanIdx), hidden: calcHiddenTenGods(monthZhiIdx, dayGanIdx) },
      day: { stem: calcTenGod(dayGanIdx, dayGanIdx), hidden: calcHiddenTenGods(dayZhiIdx, dayGanIdx) },
      hour: { stem: calcTenGod(hourGanIdx, dayGanIdx), hidden: calcHiddenTenGods(hourZhiIdx, dayGanIdx) }
    },
    strongest,
    weakest,
    favorable,
    unfavorable,
    luckPillars,
    spouseRelation,
    lunarInfo: {
      yearName: lunar.getYearInGanZhi(),
      monthName: lunar.getMonthInGanZhi(),
      dayName: lunar.getDayInGanZhi(),
      timeName: lunar.getTimeInGanZhi()
    }
  };
}

// ═══════════════════════════════════════════════════
// BaZi Fortune Reading — อ่านดวง (Structured)
// ═══════════════════════════════════════════════════

export interface PillarReading {
  label: string;
  desc: string;
  gan: string;
  zhi: string;
  ganTH: string;
  zhiTH: string;
  tenGod: { name: string; nameTH: string; meaning: string; desc: string };
  hiddenStems: Array<{ stem: string; tenGod: string; el: string }>;
  isDayMaster: boolean;
}

export interface ElementAnalysis {
  element: string;
  elementTH: string;
  icon: string;
  char: string;
  count: number;
  bar: string;
  status: string;
  statusDesc: string;
  warning?: string;
  fix?: string;
}

export interface TenGodReading {
  pillar: string;
  tenGod: { name: string; nameTH: string; meaning: string; desc: string };
  hiddenStems: Array<{ stem: string; tenGod: string; el: string }>;
}

export interface CareerReading {
  suitableCareers: string;
  wealthStatus: string;
  wealthDetail: string;
}

export interface HealthReading {
  dayMasterHealth: string;
  warnings: string[];
}

export interface SpouseReading {
  relation: string;
}

export interface LuckPeriod {
  startAge: number;
  endAge: number;
  startYear: number;
  gan: string;
  zhi: string;
  ganEl: string;
  zhiEl: string;
  tenGod: { name: string; meaning: string };
}

export interface BaZiReading {
  dayMaster: {
    nameTH: string;
    elementTH: string;
    trait: string;
    desc: string;
    career: string;
    health: string;
  };
  fourPillars: PillarReading[];
  elements: ElementAnalysis[];
  favorable: { name: string; el: string }[];
  unfavorable: { name: string; el: string }[];
  tenGods: TenGodReading[];
  career: CareerReading;
  spouse: SpouseReading;
  health: HealthReading;
  luckPillars: LuckPeriod[];
  summary: {
    strongestElement: string;
    strongestCount: number;
    weakestElement: string;
    weakestCount: number;
    favorableElements: string[];
  };
}

export function readFortune(bazi: ReturnType<typeof calculateBazi>): BaZiReading {
  const dm = bazi.dayMaster;
  const pillars = bazi.pillars;
  const el = bazi.elementCount;
  const tg = bazi.tenGods;

  const elNameTH: Record<string, string> = { '木': 'ไม้', '火': 'ไฟ', '土': 'ดิน', '金': 'ทอง', '水': 'น้ำ' };
  const elIcon: Record<string, string> = { '木': '🌳', '火': '🔥', '土': '🏔️', '金': '⚡', '水': '💧' };

  // Element warnings/fixes
  const warnings: Record<string, string> = {
    '木': 'ธาตุไม้เยอะ — ดื้อรั้น ยึดมั่น คิดมาก ควรฝึกปล่อยวาง',
    '火': 'ธาตุไฟเยอะ — อารมณ์ร้อน เร่งรีบ ควรฝึกสติ ทำสมาธิ',
    '土': 'ธาตุดินเยอะ — เฉื่อยชา ติดสบาย ควรออกกำลังกาย',
    '金': 'ธาตุทองเยอะ — เข้มงวด ตัดสินใจเด็ดขาด ควรอ่อนโยน',
    '水': 'ธาตุน้ำเยอะ — ลอยไปมา ขาดจุดยืน ควรสร้างรากฐาน'
  };
  const fixes: Record<string, string> = {
    '木': 'ขาดธาตุไม้ — ปลูกต้นไม้ ใส่สีเขียว ทำบุญให้ชีวิตสัตว์',
    '火': 'ขาดธาตุไฟ — ใช้แสงสว่าง สีแดง/ส้ม กล้าแสดงออก',
    '土': 'ขาดธาตุดิน — สีส้ม/น้ำตาล ทำกิจกรรมกลางแจ้ง สร้างวินัย',
    '金': 'ขาดธาตุทอง — สีขาว/เงิน ฝึกสมาธิ มีโครงสร้างชีวิต',
    '水': 'ขาดธาตุน้ำ — สีดำ/น้ำเงิน ดื่มน้ำเยอะ ฝึกฟัง'
  };

  // Four Pillars
  const fourPillars: PillarReading[] = [];
  for (const key of ['year', 'month', 'day', 'hour'] as const) {
    const p = pillars[key];
    const g = tg[key];
    fourPillars.push({
      label: p.meaning.label,
      desc: p.meaning.desc,
      gan: p.gan,
      zhi: p.zhi,
      ganTH: p.ganTH,
      zhiTH: p.zhiTH,
      tenGod: { name: g.stem.name, nameTH: g.stem.nameTH, meaning: g.stem.meaning, desc: g.stem.desc },
      hiddenStems: g.hidden.map(h => ({ stem: h.stem.name, tenGod: h.tenGod.name || '', el: h.el })),
      isDayMaster: key === 'day'
    });
  }

  // Elements — 4 levels
  const elOrder: [string, string][] = [['木', 'ไม้'], ['火', 'ไฟ'], ['土', 'ดิน'], ['金', 'ทอง'], ['水', 'น้ำ']];
  const elements: ElementAnalysis[] = elOrder.map(([char, name]) => {
    const count = el[char as keyof typeof el] || 0;
    let status: string;
    let statusDesc: string;

    if (count === 0) {
      status = 'ขาด';
      statusDesc = 'ไม่มีในดวง — ต้องเสริมด่วน';
    } else if (count === 1) {
      status = 'อ่อน';
      statusDesc = 'มีน้อย — ควรเสริมเพื่อสมดุล';
    } else if (count === 2) {
      status = 'สมดุล';
      statusDesc = 'มีพอดี — เป็นกำลังที่ดี';
    } else {
      status = 'มากเกิน';
      statusDesc = 'มีเยอะเกินไป — ต้องระวังผลเสีย';
    }

    return {
      element: name,
      elementTH: name,
      icon: elIcon[char] || '',
      char,
      count,
      bar: '■'.repeat(Math.max(1, count)),
      status,
      statusDesc,
      warning: count >= 3 ? warnings[char] : undefined,
      fix: count === 0 ? fixes[char] : undefined
    };
  });

  // Ten Gods
  const tenGods: TenGodReading[] = [];
  for (const key of ['year', 'month', 'day', 'hour'] as const) {
    const g = tg[key];
    const p = pillars[key];
    tenGods.push({
      pillar: p.meaning.label,
      tenGod: { name: g.stem.name, nameTH: g.stem.nameTH, meaning: g.stem.meaning, desc: g.stem.desc },
      hiddenStems: g.hidden.map(h => ({ stem: h.stem.name, tenGod: h.tenGod.name || '', el: h.el }))
    });
  }

  // Career
  const monthStem = tg.month.stem;
  const career: CareerReading = {
    suitableCareers: dm.career,
    wealthStatus: monthStem.name.includes('财') ? 'มั่นคง' : 'ปานกลาง',
    wealthDetail: monthStem.name.includes('财')
      ? `มี${monthStem.name} ในเดือน柱 — การเงินมั่นคง มีรายได้ประจำ`
      : 'ควรเน้นการออม ลงทุนระยะยาว อย่าใช้เงินตามอารมณ์'
  };

  // Health
  const healthWarnings: string[] = [];
  for (const [char, name] of elOrder) {
    const count = el[char as keyof typeof el] || 0;
    if (count === 0) healthWarnings.push(`ขาด${name} — ต้องเสริมธาตุนี้`);
    else if (count >= 3) healthWarnings.push(`${name}เยอะเกิน — ต้องระวัง`);
  }
  const health: HealthReading = {
    dayMasterHealth: dm.health,
    warnings: healthWarnings
  };

  // Spouse
  const spouse: SpouseReading = {
    relation: bazi.spouseRelation
  };

  // Luck Pillars
  const luckPillars: LuckPeriod[] = bazi.luckPillars.map(lp => ({
    startAge: lp.startAge,
    endAge: lp.endAge,
    startYear: lp.startYearAge,
    gan: lp.gan,
    zhi: lp.zhi,
    ganEl: lp.ganEl,
    zhiEl: lp.zhiEl,
    tenGod: { name: lp.tenGod.name, meaning: lp.tenGod.meaning }
  }));

  return {
    dayMaster: {
      nameTH: dm.nameTH,
      elementTH: dm.elementTH,
      trait: dm.trait,
      desc: dm.desc,
      career: dm.career,
      health: dm.health
    },
    fourPillars,
    elements,
    favorable: bazi.favorable,
    unfavorable: bazi.unfavorable,
    tenGods,
    career,
    spouse,
    health,
    luckPillars,
    summary: {
      strongestElement: elNameTH[bazi.strongest.element] || bazi.strongest.element,
      strongestCount: bazi.strongest.count,
      weakestElement: elNameTH[bazi.weakest.element] || bazi.weakest.element,
      weakestCount: bazi.weakest.count,
      favorableElements: bazi.favorable.map(f => f.name)
    }
  };
}
