<script>
  import Button from "$lib/components/ui/Button.svelte";
  import { calculateAstrology } from "$lib/services/astro.js";

  let birthDate = $state("1992-08-08");
  let birthTime = $state("16:49");
  let birthPlace = $state("");

  let result = $derived(calculateAstrology({ birthDate, birthTime, birthPlace }));

  // --- ซินแซอ่านดวง (Master Fortune Telling) ---
  function readFortune(bazi) {
    const lines = [];
    const dm = bazi.dayMaster;
    const pillars = bazi.pillars;
    const el = bazi.elementCount;
    const tg = bazi.tenGods;

    // ═══════════════════════════════════════
    // บทนำ
    // ═══════════════════════════════════════
    lines.push('╔═══════════════════════════════════════╗');
    lines.push('║        🔮  ซินแซเปิดดวง  🔮          ║');
    lines.push('╚═══════════════════════════════════════╝');
    lines.push('');
    lines.push(`▶ เจ้าชะตา: ${dm.name} ธาตุ${dm.elementTH} (${dm.trait})`);
    lines.push(`▶ เกิดปี${pillars.year.zhiFull.animal} เดือน${pillars.month.zhiFull.animal} วัน${pillars.day.zhiFull.animal} เวลา${pillars.hour.zhiFull.animal}`);
    lines.push(`▶ กังจี: ${bazi.lunarInfo.yearName}年 ${bazi.lunarInfo.monthName}月 ${bazi.lunarInfo.dayName}日 ${bazi.lunarInfo.timeName}時`);
    lines.push('');
    lines.push(`${dm.desc}`);
    lines.push('');

    // ═══════════════════════════════════════
    // 1. เปิด 4 เสา + 十神
    // ═══════════════════════════════════════
    lines.push('📜 ─── เปิดพื้นดวง 4 เสา 8 อักษร ───');
    lines.push('');
    for (const key of ['year', 'month', 'day', 'hour']) {
      const p = pillars[key];
      const g = tg[key];
      const marker = key === 'day' ? ' ← ตัวเจ้า' : '';
      lines.push(`  ${p.meaning.label} │ ${p.gan}${p.zhi} │ ${marker}`);
      lines.push(`     │ ${p.meaning.desc}`);
      lines.push(`     │ 天干十神: ${g.stem.name || '—'} (${g.stem.desc || ''})`);
      if (g.hidden.length > 0) {
        const hStr = g.hidden.map(h => `${h.stem}${h.el ? '(' + h.el + ')' : ''}: ${h.tenGod.name || ''}`).join(' / ');
        lines.push(`     │ 藏干: ${hStr}`);
      }
      lines.push('');
    }

    // ═══════════════════════════════════════
    // 2. วิเคราะห์ 日主 — ตัวตนลึก
    // ═══════════════════════════════════════
    lines.push('👤 ─── 日主 วิเคราะห์ตัวตน ───');
    lines.push('');
    lines.push(`  ตัวท่าน: ${dm.name} ธาตุ${dm.elementTH}`);
    lines.push(`  ลักษณะ: ${dm.trait}`);
    lines.push(`  อุปนิสัย: ${dm.desc}`);
    lines.push('');

    // ═══════════════════════════════════════
    // 3. วิเคราะห์ธาตุ — 五行
    // ═══════════════════════════════════════
    lines.push('🔥 ─── 五行 วิเคราะห์เบญจธาตุ ───');
    lines.push('');
    const elOrder = [['木', 'ไม้', '🌳'], ['火', 'ไฟ', '🔥'], ['土', 'ดิน', '🏔️'], ['金', 'ทอง', '⚡'], ['水', 'น้ำ', '💧']];
    for (const [char, name, icon] of elOrder) {
      const count = el[char] || 0;
      const bar = '■'.repeat(Math.max(1, count));
      const status = count === 0 ? '❌ ขาด!' : count >= 3 ? '🔥 มากเกิน!' : count >= 2 ? '✓ สมดุล' : '◐ อ่อน';
      lines.push(`  ${icon} ${name}(${char}): ${bar} ${count} ดวง ${status}`);
    }
    lines.push('');

    // 喜用神
    lines.push(`  🌟 ธาตุคุณ (喜用神): ${bazi.favorable.map(f => f.name + '(' + f.el + ')').join(', ')}`);
    lines.push(`  ⚠️ ธาตุเสีย (忌神): ${bazi.unfavorable.map(f => f.name + '(' + f.el + ')').join(', ')}`);
    lines.push('');

    // คำเตือนธาตุ
    for (const [char, name, icon] of elOrder) {
      const count = el[char] || 0;
      if (count >= 3) {
        const warnings = {
          '木': 'ธาตุไม้เยอะเกินไป — ดื้อรั้น ยึดมั่น คิดมาก ควรลดการยึดติด ฝึกปล่อยวาง',
          '火': 'ธาตุไฟเยอะเกินไป — อารมณ์ร้อน เร่งรีบ ใจร้อน ควรฝึกสติ ทำสมาธิ',
          '土': 'ธาตุดินเยอะเกินไป — เฉื่อยชา ติดสบาย เปลี่ยนแปลงยาก ควรขยับตัว ออกกำลังกาย',
          '金': 'ธาตุทองเยอะเกินไป — เข้มงวด ตัดสินใจเด็ดขาดเกินไป ควรอ่อนโยน ฟังมากขึ้น',
          '水': 'ธาตุน้ำเยอะเกินไป — ลอยไปมา ไม่แน่นอน ขาดจุดยืน ควรสร้างรากฐาน'
        };
        lines.push(`  ⚠️ ${warnings[char] || ''}`);
      }
    }
    for (const [char, name, icon] of elOrder) {
      const count = el[char] || 0;
      if (count === 0) {
        const fixes = {
          '木': '💡 ขาดธาตุไม้ — ควรเสริม: ปลูกต้นไม้ ใส่สีเขียว ฝึกความคิดสร้างสรรค์ ทำบุญด้วยการให้ชีวิตสัตว์',
          '火': '💡 ขาดธาตุไฟ — ควรเสริม: ใช้แสงสว่าง สีแดง/ส้ม เปิดใจให้กล้าแสดงออก ทำบุญด้วยแสงสว่าง',
          '土': '💡 ขาดธาตุดิน — ควรเสริม: สีส้ม/น้ำตาล ทำกิจกรรมกลางแจ้ง สร้างวินัย ทำบุญด้วยที่ดิน',
          '金': '💡 ขาดธาตุทอง — ควรเสริม: สีขาว/เงิน ฝึกสมาธิ มีโครงสร้างในชีวิต ทำบุญด้วยโลหะ',
          'น้ำ': '💡 ขาดธาตุน้ำ — ควรเสริม: สีดำ/น้ำเงิน ดื่มน้ำเยอะ ฝึกฟังให้มากขึ้น ทำบุญด้วยการบริจาค'
        };
        lines.push(`  ${fixes[char] || ''}`);
      }
    }
    lines.push('');

    // ═══════════════════════════════════════
    // 4. 十神 — วิเคราะห์ความสัมพันธ์
    // ═══════════════════════════════════════
    lines.push('�️ ─── 十神 วิเคราะห์ 10 เทพ ───');
    lines.push('');
    for (const key of ['year', 'month', 'day', 'hour']) {
      const g = tg[key];
      const p = pillars[key];
      lines.push(`  ${p.meaning.label} — ${p.gan}${p.zhi}`);
      lines.push(`    เทพ: ${g.stem.name || '—'}`);
      lines.push(`    ความหมาย: ${g.stem.desc || '—'}`);
    }
    lines.push('');

    // ═══════════════════════════════════════
    // 5. การงาน การเงิน
    // ═══════════════════════════════════════
    lines.push('💼 ─── การงาน การเงิน ───');
    lines.push('');
    const careerAdvice = {
      '木': 'เหมาะกับงาน: การศึกษา สาธารณสุข สิ่งแวดล้อม เกษตร ศิลปะ การเขียน งานช่วยเหลือ — ท่านเติบโตได้ดีเมื่อได้ช่วยเหลือผู้อื่น',
      '火': 'เหมาะกับงาน: สื่อสาร การตลาด บันเทิง อาหาร พลังงาน การแสดง ผู้นำ — ท่านสว่างไสวเมื่ออยู่ต่อหน้าคน',
      '土': 'เหมาะกับงาน: อสังหาริมทรัพย์ การเงิน บริหาร ราชการ วิศวกรรม เกษตร — ท่านมั่นคงเมื่อได้สร้างรากฐาน',
      '金': 'เหมาะกับงาน: กฎหมาย เทคโนโลยี การเงิน วิเคราะห์ วิศวกรรม การทหาร — ท่านแม่นยำเมื่อต้องใช้เหตุผล',
      '水': 'เหมาะกับงาน: วิจัย การค้าระหว่างประเทศ การท่องเที่ยว สื่อสาร บันเทิง — ท่านไหลลื่นเมื่อได้เรียนรู้สิ่งใหม่'
    };
    lines.push(`  ${careerAdvice[dm.element] || ''}`);

    const wealth = tg.month.stem.name || '';
    if (wealth.includes('财') || wealth.includes('偏') || wealth.includes('正')) {
      lines.push(`  💰 ดวงการเงิน: มี${wealth} ในเดือน柱 — การเงินมั่นคง มีรายได้ประจำ`);
    } else {
      lines.push(`  💰 ดวงการเงิน: ควรเน้นการออม ลงทุนระยะยาว อย่าใช้เงินตามอารมณ์`);
    }
    lines.push('');

    // ═══════════════════════════════════════
    // 6. คู่ครอง
    // ═══════════════════════════════════════
    lines.push('💑 ─── คู่ครอง ความรัก ───');
    lines.push('');
    lines.push(`  ${bazi.spouseRelation}`);
    lines.push('');

    // ═══════════════════════════════════════
    // 7. สุขภาพ
    // ═══════════════════════════════════════
    lines.push('🏥 ─── สุขภาพ ───');
    lines.push('');
    const healthMap = {
      '木': 'ระวัง: ตับ ถุงน้ำดี เส้นเอ็น สายตา — ควรดูแลการนอน อย่านอนดึก กินอาหารบำรุงตับ',
      '火': 'ระวัง: หัวใจ เลือด ความดัน ตา — ควรออกกำลังกายสม่ำเสมอ ควบคุมความเครียด',
      '土': 'ระวัง: กระเพาะอาหาร ม้าม กล้ามเนื้อ — ควรกินอาหารเป็นเวลา อย่ากินจุบจิบ',
      '金': 'ระวัง: ปอด ลำไส้ใหญ่ ผิวหนัง จมูก — ควรหลีกเลี่ยงมลภาวะ ดื่มน้ำอุ่น',
      '水': 'ระวัง: ไต กระเพาะปัสสาวะ หู ระบบสืบพันธุ์ — ควรดื่มน้ำให้เพียงพอ อย่ากลั้นปัสสาวะ'
    };
    for (const [char, name] of elOrder) {
      if (el[char] === 0) {
        lines.push(`  ⚠️ ขาด${name} — ${healthMap[char] || ''}`);
      } else if (el[char] >= 3) {
        lines.push(`  ⚠️ ${name}เยอะเกิน — ${healthMap[char] || ''}`);
      }
    }
    lines.push('');

    // ═══════════════════════════════════════
    // 8. 大运 — ดวงชะตา 10 ปี
    // ═══════════════════════════════════════
    if (bazi.luckPillars.length > 0) {
      lines.push('🔄 ─── 大运 ดวงชะตา 10 ปี ───');
      lines.push('');
      for (const lp of bazi.luckPillars) {
        lines.push(`  อายุ ${lp.startAge}-${lp.endAge} ปี (${lp.startYearAge}): ${lp.gan}${lp.zhi}`);
        lines.push(`    ธาตุ: ${bazi.elementTH[lp.ganEl] || ''}/${bazi.elementTH[lp.zhiEl] || ''} | เทพ: ${lp.tenGod.name || '—'}`);
      }
      lines.push('');
    }

    // ═══════════════════════════════════════
    // 9. บทสรุป
    // ═══════════════════════════════════════
    lines.push('🙏 ─── บทสรุป ───');
    lines.push('');
    lines.push(`  ธาตุเด่น: ${bazi.strongest.element} (${bazi.strongest.count} ดวง) — เป็นจุดแข็งของท่าน`);
    lines.push(`  ธาตุอ่อน: ${bazi.weakest.element} (${bazi.weakest.count} ดวง) — ต้องเสริม`);
    lines.push(`  ธาตุคุณ: ${bazi.favorable.map(f => f.name).join(', ')} — ใช้ธาตุนี้แล้วชีวิตดีขึ้น`);
    lines.push('');
    lines.push('  "ดวงชะตาเป็นเพียงแนวทาง ชีวิตเป็นของท่าน สร้างเองได้"');
    lines.push('');

    return lines;
  }

  let fortuneLines = $derived(result.bazi ? readFortune(result.bazi) : []);
</script>

<div class="max-w-5xl mx-auto px-6 py-12">
  <h1 class="heading-display mb-4">
    <span class="text-[#4d44e3]">Astrology</span> Engine
  </h1>
  <p class="body-zen text-lg">Synthesize Bazi, Western, Thai, and Indian charts.</p>

  <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">

    <!-- Form -->
    <div class="lg:col-span-1">
      <div class="card-obsidian p-8">
        <h2 class="heading-precise mb-6">Birth Data</h2>

        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-[#566166] mb-1">Date</label>
            <input type="date" class="input-hybrid" bind:value={birthDate} />
          </div>

          <div>
            <label class="block text-sm font-medium text-[#566166] mb-1">Time</label>
            <input type="time" class="input-hybrid" bind:value={birthTime} />
          </div>

          <div>
            <label class="block text-sm font-medium text-[#566166] mb-1">Place</label>
            <input type="text" class="input-hybrid" placeholder="City, Country" bind:value={birthPlace} />
          </div>
        </div>
      </div>
    </div>

    <!-- Result -->
    <div class="lg:col-span-2">

      <!-- ซินแซอ่านดวง -->
      <div class="card-obsidian p-8 mb-6 border-l-4 border-[#f59e0b]">
        <h3 class="text-lg font-bold text-[#2a3439] mb-4">🔮 ซินแซอ่านดวง</h3>
        <div class="bg-[#0c0c0f] rounded-xl p-6 font-mono text-xs leading-relaxed text-[#d4d4d8] overflow-x-auto whitespace-pre">
          {#each fortuneLines as line}
            <div>{line}</div>
          {/each}
        </div>
      </div>

    </div>

  </div>
</div>
