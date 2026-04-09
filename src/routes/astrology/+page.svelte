<script>
  import { calculateAstrology } from "$lib/services/astro";
  import { readFortune } from "$lib/services/bazi";

  let birthDate = $state("1992-08-08");
  let birthTime = $state("16:49");
  let birthPlace = $state("ยะลา, ประเทศไทย");

  let result = $derived(calculateAstrology({ birthDate, birthTime, birthPlace }));
  let reading = $derived(result.bazi ? readFortune(result.bazi) : null);
</script>

<div class="max-w-5xl mx-auto px-6 py-12">
  <h1 class="heading-display mb-4">
    <span style="color: var(--ethereal-primary)">โหราศาสตร์</span>
  </h1>
  <p class="body-zen text-lg">วิเคราะห์ดวงชะตาแบบบูรณาการ — จีน ตะวันตก ไทย อินเดีย</p>

  <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
    <!-- Form -->
    <div class="lg:col-span-1">
      <div class="card-obsidian p-8">
        <h2 class="heading-precise mb-6">ข้อมูลวัน เดือน ปี เกิด</h2>
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium body-zen mb-1">วันเกิด</label>
            <input type="date" class="input-hybrid" bind:value={birthDate} />
          </div>
          <div>
            <label class="block text-sm font-medium body-zen mb-1">เวลาเกิด</label>
            <input type="time" class="input-hybrid" bind:value={birthTime} />
          </div>
          <div>
            <label class="block text-sm font-medium body-zen mb-1">สถานที่เกิด</label>
            <input type="text" class="input-hybrid" placeholder="เช่น ยะลา ประเทศไทย" bind:value={birthPlace} />
          </div>
        </div>
      </div>
    </div>

    <!-- Result -->
    <div class="lg:col-span-2">
      {#if reading}

        <!-- ═══ Day Master ═══ -->
        <div class="card-obsidian p-8 mb-6" style="border-left: 4px solid var(--ethereal-primary);">
          <div class="text-sm body-zen mb-1">日主 — ตัวเจ้า (Day Master)</div>
          <h3 class="heading-precise mb-2">{reading.dayMaster.nameTH}</h3>
          <div class="text-sm mb-3">
            <span class="font-bold">ลักษณะ:</span> {reading.dayMaster.trait}
          </div>
          <p class="body-zen">{reading.dayMaster.desc}</p>
        </div>

        <!-- ═══ Four Pillars ═══ -->
        <div class="card-obsidian p-8 mb-6">
          <h3 class="heading-precise mb-4">📜 4 เสา 8 อักษร — พื้นดวงชะตา</h3>
          <div class="grid grid-cols-4 gap-3">
            {#each reading.fourPillars as pillar}
              <div class="text-center p-3 rounded-xl" style="background: {pillar.isDayMaster ? 'rgba(77,68,227,0.1)' : 'rgba(77,68,227,0.03)'};">
                <div class="text-2xl mb-1">{pillar.gan}{pillar.zhi}</div>
                <div class="text-xs font-bold mb-1">{pillar.tenGod.nameTH} ({pillar.tenGod.meaning})</div>
                <div class="text-xs body-zen">{pillar.label.split('—')[0]}</div>
                <div class="text-xs body-zen">{pillar.ganTH} {pillar.zhiTH}</div>
                {#if pillar.isDayMaster}
                  <div class="text-xs mt-1 font-bold" style="color: var(--ethereal-primary);">← ตัวเจ้า</div>
                {/if}
                {#if pillar.hiddenStems.length > 0}
                  <div class="text-xs mt-1 body-zen">藏: {pillar.hiddenStems.map(h => h.stem).join(', ')}</div>
                {/if}
              </div>
            {/each}
          </div>
        </div>

        <!-- ═══ Five Elements ═══ -->
        <div class="card-obsidian p-8 mb-6">
          <h3 class="heading-precise mb-4">🔥 เบญจธาตุ 五行 — วิเคราะห์ธาตุ</h3>
          <div class="space-y-4">
            {#each reading.elements as elem}
              <div class="p-3 rounded-xl" style="background: {elem.count === 0 ? 'rgba(239,68,68,0.05)' : elem.count >= 3 ? 'rgba(245,158,11,0.05)' : 'rgba(77,68,227,0.03)'};">
                <div class="flex items-center gap-2 mb-1">
                  <span class="text-lg">{elem.icon}</span>
                  <span class="font-bold text-sm">{elem.element}</span>
                  <span class="font-mono text-sm body-zen">({elem.char})</span>
                  <span class="font-mono text-sm">{elem.bar}</span>
                  <span class="text-xs body-zen">{elem.count} ดวง</span>
                </div>
                <div class="text-sm ml-8">{elem.statusDesc}</div>
                {#if elem.warning}
                  <div class="text-xs text-red-500 ml-8 mt-1">⚠️ {elem.warning}</div>
                {/if}
                {#if elem.fix}
                  <div class="text-xs text-green-600 ml-8 mt-1">💡 {elem.fix}</div>
                {/if}
              </div>
            {/each}
          </div>
          <div class="mt-4 pt-4" style="border-top: 1px solid var(--ethereal-ghost-border);">
            <div class="text-sm body-zen">🌟 ธาตุคุณ (ควรเสริม): {reading.favorable.map(f => f.name).join(', ')}</div>
            <div class="text-sm body-zen">⚠️ ธาตุเสีย (ควรเลี่ยง): {reading.unfavorable.map(f => f.name).join(', ')}</div>
          </div>
        </div>

        <!-- ═══ Ten Gods ═══ -->
        <div class="card-obsidian p-8 mb-6">
          <h3 class="heading-precise mb-4">🏯 十神 — 10 เทพแห่งดวงชะตา</h3>
          <div class="space-y-3">
            {#each reading.tenGods as tg}
              <div class="flex items-start gap-3">
                <div class="w-24 text-sm font-bold">{tg.pillar.split('—')[0]}</div>
                <div class="flex-1">
                  <div class="text-sm"><span class="font-bold">{tg.tenGod.name}</span> — {tg.tenGod.nameTH} ({tg.tenGod.meaning})</div>
                  <div class="text-xs body-zen">{tg.tenGod.desc}</div>
                  {#if tg.hiddenStems.length > 0}
                    <div class="text-xs body-zen mt-1">藏干: {tg.hiddenStems.map(h => `${h.stem}(${h.tenGod})`).join(', ')}</div>
                  {/if}
                </div>
              </div>
            {/each}
          </div>
        </div>

        <!-- ═══ Career & Wealth ═══ -->
        <div class="card-obsidian p-8 mb-6">
          <h3 class="heading-precise mb-4">💼 การงาน — การเงิน</h3>
          <div class="space-y-3">
            <div>
              <div class="text-sm font-bold mb-1">อาชีพที่เหมาะสม:</div>
              <p class="body-zen text-sm">{reading.career.suitableCareers}</p>
            </div>
            <div>
              <div class="text-sm font-bold mb-1">💰 ดวงการเงิน:</div>
              <p class="body-zen text-sm">{reading.career.wealthDetail}</p>
            </div>
          </div>
        </div>

        <!-- ═══ Spouse ═══ -->
        <div class="card-obsidian p-8 mb-6">
          <h3 class="heading-precise mb-4">💑 คู่ครอง — ความรัก</h3>
          <p class="body-zen text-sm">{reading.spouse.relation}</p>
        </div>

        <!-- ═══ Health ═══ -->
        <div class="card-obsidian p-8 mb-6">
          <h3 class="heading-precise mb-4">🏥 สุขภาพ</h3>
          <div class="space-y-2">
            <p class="body-zen text-sm">{reading.health.dayMasterHealth}</p>
            {#if reading.health.warnings.length > 0}
              {#each reading.health.warnings as w}
                <div class="text-xs text-red-500">⚠️ {w}</div>
              {/each}
            {/if}
          </div>
        </div>

        <!-- ═══ Luck Pillars ═══ -->
        {#if reading.luckPillars.length > 0}
          <div class="card-obsidian p-8 mb-6">
            <h3 class="heading-precise mb-4">🔄 大运 — ดวงชะตา 10 ปี</h3>
            <div class="space-y-3">
              {#each reading.luckPillars as lp}
                <div class="p-3 rounded-xl" style="background: rgba(77,68,227,0.03);">
                  <div class="flex items-center gap-4 text-sm">
                    <span class="font-mono text-xl font-bold">{lp.gan}{lp.zhi}</span>
                    <div>
                      <div class="font-bold">อายุ {lp.startAge}-{lp.endAge} ปี</div>
                      <div class="text-xs body-zen">พ.ศ. {lp.startYear} | ธาตุ {lp.ganEl}/{lp.zhiEl}</div>
                      <div class="text-xs body-zen">เทพ: {lp.tenGod.name} ({lp.tenGod.meaning})</div>
                    </div>
                  </div>
                </div>
              {/each}
            </div>
          </div>
        {/if}

        <!-- ═══ Summary ═══ -->
        <div class="card-obsidian p-8 mb-6" style="border-left: 4px solid var(--ethereal-primary);">
          <h3 class="heading-precise mb-4">🙏 สรุปดวงชะตา</h3>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div class="p-4 rounded-xl" style="background: rgba(77,68,227,0.05);">
              <div class="body-zen mb-1">ธาตุเด่น (จุดแข็ง)</div>
              <div class="font-bold text-lg">{reading.summary.strongestElement}</div>
              <div class="text-xs body-zen">{reading.summary.strongestCount} ดวง</div>
            </div>
            <div class="p-4 rounded-xl" style="background: rgba(239,68,68,0.05);">
              <div class="body-zen mb-1">ธาตุอ่อน (ต้องเสริม)</div>
              <div class="font-bold text-lg">{reading.summary.weakestElement}</div>
              <div class="text-xs body-zen">{reading.summary.weakestCount} ดวง</div>
            </div>
            <div class="p-4 rounded-xl" style="background: rgba(16,185,129,0.05);">
              <div class="body-zen mb-1">🌟 ธาตุคุณ</div>
              <div class="font-bold text-lg">{reading.summary.favorableElements.join(', ')}</div>
              <div class="text-xs body-zen">ใช้ธาตุนี้แล้วชีวิตดีขึ้น</div>
            </div>
          </div>
        </div>

      {/if}
    </div>
  </div>
</div>
