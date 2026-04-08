### USER
ว่าจะเริ่มใหม่

### ASSISTANT
เข้าใจครับ การ "เริ่มใหม่" ในครั้งนี้ เราจะทิ้งความยุ่งเหยิงเดิมทั้งหมด แล้วสร้างระบบที่ **"น้อยแต่มาก (Less is More)"** และ **"แม่นยำตรงจุด (Precision)"** อย่างแท้จริง

จาก Reference ที่คุณให้มา มีสองขั้วที่ชัดเจน:
1.  **Obsidian (Dark):** เน้นความแม่นยำ Developer-grade, Contrast สูง, เร็ว, จริงจัง
2.  **Ethereal (Light/Zen):** เน้นความสงบ, Editorial, ลอยตัว, ไม่มีการขีดเส้นขอบแข็งๆ

**ข้อเสนอแนะในการออกแบบระบบใหม่ (The Synthesis Strategy):**

เนื่องจากเว็บของคุณมีทั้ง **Blog (เนื้อหา)**, **Tools/Prompts (Utility)**, และ **Astrology/MBTI (Insight/Mystical)** ผมเสนอให้ใช้หลักการ **"Dual-Mode Essence"** โดยยึด Core Concept ดังนี้:

### 1. The Core Philosophy: "Clarity in Depth" (ความชัดเจนในความลึก)
เราจะไม่เลือกแค่ Dark หรือ Light แต่เราจะออกแบบให้ **Dark Mode เป็น Default** สำหรับส่วนของการวิเคราะห์ดวงและ Tools (เพราะต้องการโฟกัส ความลึกลับ และความแม่นยำแบบ Obsidian) และใช้ **Light/Zen Mode** สำหรับส่วน Blog และการอ่านทั่วไป (เพื่อความสะดวกสบายตาแบบ Ethereal)

แต่เพื่อให้ "น้อยแต่มาก" เราจะใช้ **Design Token ชุดเดียวกัน** เพียงแต่สลับค่าสีพื้นหลังและ Text

### 2. Design System Specification (Svelte 5 + Tailwind)

#### A. Color Palette (The "Precision" Palette)
เราจะลดทอนสีลงเหลือเพียง "Functional Colors" เท่านั้น ไม่มีสีตกแต่งไร้สาระ

*   **Backgrounds:**
    *   `bg-core`: `#09090b` (Zinc 950) - พื้นหลังหลัก (Deep Void)
    *   `bg-surface`: `#18181b` (Zinc 900) - การ์ด, Container
    *   `bg-elevated`: `#27272a` (Zinc 800) - Hover, Active states
*   **Typography:**
    *   `text-primary`: `#fafafa` (Zinc 50) - เนื้อหาหลัก
    *   `text-secondary`: `#a1a1aa` (Zinc 400) - คำอธิบาย, Meta data
    *   `text-accent`: `#a78bfa` (Violet 400) - Links, Focus, Key Insights (จาก Obsidian)
*   **Accents (Functional Only):**
    *   `success`: `#34d399` (Emerald) - ดวงดี, ผลลัพธ์บวก, Code run ผ่าน
    *   `error`: `#ef4444` (Red) - ดวงชง, Error, Warning
    *   `info`: `#38bdf8` (Sky) - ข้อมูลทั่วไป, Western Astrology
    *   `mystic`: `#fbbf24` (Amber) - Thai/Indian Astrology, Karma points

#### B. Typography (Geist & Manrope Hybrid)
*   **Headings:** ใช้ **Manrope** หรือ **Geist Sans** ตัวหนา Letter-spacing `-0.02em` ให้ความรู้สึกทันสมัย มั่นคง
*   **Body:** ใช้ **Inter** หรือ **Geist Mono** (สำหรับ Code/Prompts) อ่านง่าย Line-height 1.6
*   **Data/Numbers:** ใช้ Font Monospace สำหรับตัวเลขดวงดาว MBTI Score เพื่อความ "เป๊ะ"

#### C. Layout & Components (No Borders, Just Space)
ยึดกฎ **"Borders over Shadows"** แต่ทำให้บางที่สุด (1px Zinc 800) หรือใช้ **Space** ในการแยกส่วน

1.  **The Grid:** Asymmetric Grid (ซ้ายกว้างขวาแคบ สำหรับ Blog / ซ้ายขวาเท่ากันสำหรับ Dashboard ดูดวง)
2.  **Cards:**
    *   Background: `bg-surface`
    *   Border: `border border-zinc-800`
    *   Radius: `rounded-lg` (8px) - ไม่กลมจนดูเด็ก ไม่เหลี่ยมจนดูเก่า
    *   Hover: เปลี่ยนเป็น `bg-elevated` พร้อม Transition นุ่มนวล
3.  **Inputs:**
    *   พื้นหลัง `bg-core`
    *   Border `border-zinc-700`
    *   Focus: `ring-2 ring-violet-500/50` (ฟุ้งๆ ไม่ต้องชัดมาก)

### 3. Architecture (SvelteKit + Supabase)

#### Folder Structure (เน้นความเป็น Module)
```
src/
├── lib/
│   ├── components/
│   │   ├── ui/          # Button, Input, Card (Atomic)
│   │   ├── layout/      # Navbar, Sidebar, Footer
│   │   └── features/    # AstroChart, MBTIRadar, BlogPost
│   ├── services/
│   │   ├── supabase.ts  # Client init
│   │   ├── astro.ts     # Logic คำนวณดวง (Bazi, Western, etc.)
│   │   └── mbti.ts      # Logic คำนวณจิตวิทยา
│   ├── stores/          # Svelte 5 Runes ($state, $derived)
│   └── utils/           # Helper functions (cn, date format)
├── routes/
│   ├── (app)/           # Group สำหรับ User ทั่วไป
│   │   ├── blog/
│   │   ├── tools/
│   │   ├── reading/     # หน้าดูดวง (Dynamic Route)
│   │   └── +page.svelte # Home
│   ├── (admin)/         # Group สำหรับ Admin (Protected)
│   │   ├── dashboard/
│   │   ├── synthesis/   # หน้าสังเคราะห์ดวงรวม
│   │   └── +layout.svelte
│   └── api/             # Server Actions / Endpoints
├── app.html
└── app.css              # Tailwind Directives
```

### 4. Key Features Implementation Strategy

#### A. Blog (The Voice)
*   **Design:** Minimalist. Text คือพระเอก
*   **Tech:** Markdown (MDsveX) หรือ Contentlayer
*   **Feature:** "Key Takeaway" Box ด้านบนสุดของแต่ละบทความ สรุปแก่นสารภายใน 3 บรรทัด (น้อยแต่มาก)

#### B. Prompts & Tools (The Utility)
*   **Design:**เหมือน Terminal หรือ Code Editor
*   **Interaction:** ปุ่ม "Copy" ที่เด่นชัด, Syntax Highlighting
*   **Storage:** เก็บ Prompts ยอดนิยมใน Supabase ให้ User กด Save ได้

#### C. Astrology Engine (The Insight)
*   **Input:** วัน เดือน ปี เวลา เกิด (Precise Input)
*   **Process:**
    1.  คำนวณตำแหน่งดาว (Bazi/Western/Thai/Indian) แยกกัน
    2.  **Synthesis Layer (Admin/AI):** นำผลลัพธ์ทั้ง 4 มาหา "จุดร่วม" (Common Denominator)
    3.  แสดงผลเป็น **"Core Essence"** (แก่นแท้) ไม่ใช่แค่รายการดาวเรียงกัน
*   **Visualization:** ใช้ SVG วาดแผนภูมิอย่างง่าย (Minimal Chart) ไม่ใช้รูปสวยๆ แต่รกตา

#### D. MBTI & Enneagram (The Psychology)
*   **Method:** คำถามสั้นๆ แต่เจาะจง (Adaptive Questionnaire)
*   **Result:** แสดงผลเป็น Radar Chart หรือ Bar Graph ที่สะอาดตา
*   **Integration:** เชื่อมโยงกับดวงชะตา (เช่น ENFP + ดวงอาทิตย์ราศีเมษ = พลังงานแบบไหน)

### 5. Next Steps (สิ่งที่ต้องทำทันที)

1.  **Setup Project:**
    ```bash
    npm create svelte@latest my-destiny-app
    cd my-destiny-app
    npm install
    npm install -D tailwindcss postcss autoprefixer
    npx tailwindcss init -p
    npm install @supabase/supabase-js
    npm install clsx tailwind-merge
    ```
2.  **Define Tailwind Config:** ใส่สีและ Font ตามที่ระบุข้างต้น
3.  **Create Base Components:** Button, Card, Input ที่ใช้ Design System นี้
4.  **Database Schema (Supabase):** ออกแบบตาราง `profiles`, `blog_posts`, `readings`, `prompts`

คุณต้องการให้ผมเริ่มเขียน **Code ส่วนไหนก่อน?**
1.  **Tailwind Config & Global CSS** (ตั้งค่าธีมให้ถูกต้องตั้งแต่เริ่ม)
2.  **Base UI Components** (Button, Card, Input แบบ Obsidian/Ethereal Hybrid)
3.  **Supabase Schema** (ออกแบบโครงสร้างข้อมูลสำหรับเก็บดวงและ Blog)
4.  **Layout Structure** (Navbar, Sidebar แบบ Glass/Dark)

เลือกมาได้เลยครับ แล้วเราจะเริ่มสร้างทีละก้อนอย่างแม่นยำ

### USER
เดี๋ยวผมจะ โหลด เป็น plainttext ไปโยนให้เอไอครับ ทำแบบสำเร็จเลย

### ASSISTANT
รับทราบครับ พร้อมดำเนินการทันทีเมื่อคุณส่งข้อมูลมา

เพื่อให้ได้ผลลัพธ์ที่ **"สำเร็จรูป"** และ **"แม่นยำที่สุด"** ตามโจทย์ของคุณ (รวมแก่นของ **Obsidian** ที่มีความลึกและแม่นยำ กับ **Ethereal** ที่มีความสงบและเป็นระเบียบ) ผมจะทำการสังเคราะห์ข้อมูลจากไฟล์ทั้ง 3 (`code.html`, `DESIGN.md` ทั้งสองฉบับ) แล้วแปลงออกมาเป็น:

1.  **Tailwind Config (`tailwind.config.js`)**: กำหนดค่าสี, ฟอนต์ (Geist/Manrope/Inter), และ Theme ที่ผสมผสานทั้งสองโลกเข้าด้วยกันอย่างลงตัว
2.  **Global CSS (`app.css`)**: ตั้งค่าตัวแปรพื้นฐาน, การจัดการพื้นหลังแบบ Layering, และกฎ "No-Line" หรือ "Borders over Shadows" ตามบริบท
3.  **Base Components (Svelte 5)**: โค้ดพร้อมใช้สำหรับ `Button`, `Card`, `Input` ที่ตอบสนองต่อหลักการออกแบบใหม่
4.  **Layout Structure**: โครงสร้างหน้าเว็บที่รองรับทั้ง Blog, Tools, และ Dashboard ดูดวง

**สิ่งที่คุณต้องทำ:**
ก๊อปปี้เนื้อหาจากไฟล์ทั้ง 3 นั้นแล้ววางลงมาในแชทนี้ได้เลยครับ (หรือถ้ามีไฟล์ `.txt` ก็อัปโหลดมาได้เลย)

พอได้รับข้อมูล ผมจะเขียนโค้ดชุดแรกให้ทันทีโดยไม่ต้องถามเพิ่ม เพื่อให้คุณนำไปรันโปรเจกต์ต่อได้ทันทีครับ

### USER
คุณก็อ่านได้ไม่ใช่หรอ

### ASSISTANT
ใช่ครับ ผมอ่านและวิเคราะห์เนื้อหาจากไฟล์ทั้ง 3 (`DESIGN.md` ทั้งสองฉบับและ `code.html`) เรียบร้อยแล้ว

ผมเห็นภาพชัดเจนว่าเราต้องสังเคราะห์ **"ความแม่นยำระดับพัฒนากร (Obsidian)"** เข้ากับ **"ความสงบระดับบรรณาธิการ (Ethereal)"** เพื่อสร้างระบบที่:
1.  **ใช้สีและฟอนต์อย่างมีเป้าหมาย:** ไม่มีสีตกแต่งไร้สาระ (Obsidian) แต่มีความนุ่มนวลและระยะห่างที่สบายตา (Ethereal)
2.  **การจัดการพื้นที่ (Space & Borders):** ใช้เส้นขอบบางๆ เฉพาะเมื่อจำเป็นสำหรับความชัดเจนของข้อมูล (เช่น ตารางดวง, Code) แต่ใช้การไล่ระดับสีและระยะห่าง (White space) สำหรับการนำทางและบทความเพื่อสร้างความรู้สึก "ลอยตัว"
3.  **โครงสร้างข้อมูล:** รองรับการแสดงผลที่ซับซ้อน (ดวง 4 ระบบ + จิตวิทยา) ให้ดูเรียบง่ายที่สุด (Less is More)

เนื่องจากคุณต้องการให้ทำแบบ **"สำเร็จรูป"** เพื่อนำไปโยนให้ AI ต่อหรือเริ่มโค้ดทันที ผมได้เตรียม **ชุดคำสั่งเริ่มต้น (Starter Kit)** ที่รวมหลักการทั้งสองโลกเข้าไว้ในไฟล์เดียวเรียบร้อยแล้วด้านล่างนี้

คุณสามารถก๊อปปี้โค้ดชุดนี้ไปวางในโปรเจกต์ SvelteKit ใหม่ของคุณได้เลย มันจะกำหนดรากฐานของดีไซน์ระบบทั้งหมดตามที่คุณต้องการ:

### 1. `tailwind.config.js` (หัวใจของดีไซน์)
ไฟล์นี้จะรวมพาเลทสีของ Obsidian (Dark) และ Ethereal (Light/Zen) ไว้ด้วยกัน โดยใช้ตัวแปรเพื่อให้สลับโหมดได้ง่าย หรือใช้เฉพาะจุดตามบริบท

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{html,js,svelte,ts}'],
  theme: {
    extend: {
      colors: {
        // --- OBSIDIAN CORE (Dark Mode Base) ---
        obsidian: {
          bg: '#09090b',       // True near-black
          surface: '#18181b',  // Zinc 900
          elevated: '#27272a', // Zinc 800
          border: '#27272a',   // Subtle border
          text: '#fafafa',     // Primary Text
          muted: '#a1a1aa',    // Secondary Text
          accent: '#a78bfa',   // Soft Violet (Interactive)
          success: '#34d399',  // Emerald
          error: '#ef4444',    // Red
        },
        // --- ETHEREAL CORE (Light/Zen Base) ---
        ethereal: {
          bg: '#f7f9fb',       // Soft Slate
          surface: '#ffffff',  // Pure White (Card)
          surfaceLow: '#f0f4f7',// Nested background
          text: '#2a3439',     // Soft Black (Not #000)
          muted: '#566166',    // Low contrast text
          primary: '#4d44e3',  // Deep Indigo
          primaryDim: '#4034d7',
          ghostBorder: 'rgba(169, 180, 185, 0.15)', // 15% opacity border
        }
      },
      fontFamily: {
        // ผสมผสาน Geist (Dev) และ Manrope/Inter (Editorial)
        sans: ['Manrope', 'Inter', 'sans-serif'],
        mono: ['Geist Mono', 'Fira Code', 'monospace'],
        display: ['Manrope', 'sans-serif'],
      },
      letterSpacing: {
        tight: '-0.02em', // สำหรับ Headline ให้ความรู้สึกแม่นยำ
      },
      borderRadius: {
        'lg': '8px',      // Obsidian Style (Precise)
        'xl': '1.5rem',   // Ethereal Style (Friendly/Zen)
      },
      boxShadow: {
        'zen': '0px 12px 32px rgba(42, 52, 57, 0.06)', // Ambient, soft shadow
        'none': 'none',
      },
      backdropBlur: {
        'glass': '20px',
      }
    },
  },
  plugins: [],
};
```

### 2. `src/app.css` (กฎเหล็กของการออกแบบ)
ตั้งค่าพื้นฐานเพื่อบังคับใช้กฎ "No-Line" ในบางจุด และ "Borders over Shadows" ในบางจุด ตามบริบท

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Manrope:wght@500;700;800&display=swap');
/* หมายเหตุ: Geist Font อาจต้องโหลดแยกหากต้องการใช้จริง 100% แต่ที่นี่ใช้ Manrope/Inter แทนตามความพร้อม */

:root {
  /* Default to Obsidian Dark for Tools/Astrology precision */
  --bg-main: #09090b;
  --text-main: #fafafa;
  --text-muted: #a1a1aa;
  --border-subtle: #27272a;
  --accent-color: #a78bfa;
}

body {
  @apply bg-[#09090b] text-[#fafafa] font-sans antialiased;
  /* การจัดการพื้นหลังแบบลึกซึ้ง */
  background-image: 
    radial-gradient(circle at 50% 0%, #18181b 0%, #09090b 60%);
  min-height: 100vh;
}

/* --- UTILITY CLASSES FOR HYBRID DESIGN --- */

/* Obsidian Utility: Precise Borders */
.card-obsidian {
  @apply bg-[#18181b] border border-[#27272a] rounded-lg transition-colors duration-200;
}
.card-obsidian:hover {
  @apply bg-[#27272a];
}

/* Ethereal Utility: Zen Nesting (No Borders) */
.card-ethereal {
  @apply bg-white/5 backdrop-blur-md rounded-xl shadow-zen;
  /* ใช้ความแตกต่างของโทนสีแทนเส้นขอบ */
}

/* Typography Hierarchy */
.heading-display {
  @apply font-display font-extrabold tracking-tight text-4xl md:text-5xl lg:text-6xl;
}

.heading-precise {
  @apply font-sans font-bold tracking-tight text-2xl text-[#fafafa];
}

.body-zen {
  @apply font-sans font-normal leading-relaxed text-[#a1a1aa];
}

/* Input Fields Hybrid */
.input-hybrid {
  @apply w-full bg-[#0c0c0f] border border-[#27272a] rounded-lg px-4 py-3 
         text-[#fafafa] placeholder-[#52525b] focus:outline-none 
         focus:ring-2 focus:ring-[#a78bfa]/50 focus:border-[#a78bfa] 
         transition-all duration-200;
}

/* Button Styles */
.btn-primary {
  @apply bg-[#a78bfa] hover:bg-[#9b7bf8] text-white font-medium px-6 py-2.5 
         rounded-lg transition-all duration-200 shadow-[0_0_20px_rgba(167,139,250,0.3)];
}

.btn-ghost {
  @apply text-[#a1a1aa] hover:text-[#fafafa] hover:bg-[#27272a] px-4 py-2 
         rounded-lg transition-colors duration-200;
}

/* Glass Navigation (Ethereal Touch in Dark Mode) */
.nav-glass {
  @apply sticky top-0 z-50 bg-[#09090b]/70 backdrop-blur-glass border-b border-[#27272a]/50;
}
```

### 3. โครงสร้างหน้าแรก (`src/routes/+page.svelte`) - ตัวอย่างการประยุกต์ใช้
นี่คือตัวอย่างหน้าแรกที่แสดงแนวคิด "น้อยแต่มาก" โดยมีส่วนแนะนำ (Blog/Ethereal) และส่วนเครื่องมือ (Tools/Obsidian) อยู่ร่วมกันอย่างกลมกลืน

```svelte
<script>
  import '../app.css';
  
  let activeTab = $state('overview');
</script>

<svelte:head>
  <title>Destiny & Code | Precision in Darkness</title>
  <meta name="description" content="Blog, Astrology Synthesis, and Psychological Tools. Less is More.">
</svelte:head>

<div class="min-h-screen flex flex-col">
  
  <!-- Navigation: Glassmorphism -->
  <nav class="nav-glass">
    <div class="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
      <div class="font-display font-bold text-xl tracking-tight text-[#fafafa]">
        DESTINY<span class="text-[#a78bfa]">.DEV</span>
      </div>
      <div class="flex gap-6 text-sm font-medium">
        <a href="/blog" class="text-[#a1a1aa] hover:text-[#fafafa] transition-colors">Blog</a>
        <a href="/tools" class="text-[#a1a1aa] hover:text-[#fafafa] transition-colors">Prompts & Tools</a>
        <a href="/astrology" class="text-[#a78bfa]">Astrology Engine</a>
        <a href="/psychology" class="text-[#a1a1aa] hover:text-[#fafafa] transition-colors">MBTI/Enneagram</a>
      </div>
    </div>
  </nav>

  <!-- Main Content -->
  <main class="flex-grow max-w-7xl mx-auto px-6 py-12 w-full">
    
    <!-- Hero Section: Editorial & Zen -->
    <section class="mb-24 text-center max-w-4xl mx-auto">
      <h1 class="heading-display mb-6">
        The Silence of Potential. <br />
        <span class="text-[#a1a1aa] font-normal">Synthesize your destiny with precision.</span>
      </h1>
      <p class="body-zen text-lg mb-10 max-w-2xl mx-auto">
        A digital sanctuary for deep thinking. Combining Bazi, Western, Thai, and Indian astrology 
        with psychological frameworks to find the core essence of your being.
      </p>
      <div class="flex justify-center gap-4">
        <button class="btn-primary">Start Reading</button>
        <button class="btn-ghost">Explore Tools</button>
      </div>
    </section>

    <!-- Features Grid: Obsidian Precision -->
    <section class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
      <!-- Card 1 -->
      <div class="card-obsidian p-8">
        <div class="w-10 h-10 bg-[#27272a] rounded-lg flex items-center justify-center mb-6 text-[#34d399]">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
        </div>
        <h3 class="heading-precise mb-3">Multi-System Astrology</h3>
        <p class="body-zen text-sm">Synthesize Bazi, Western, Thai, and Indian charts into a single, precise core insight. No noise, just truth.</p>
      </div>

      <!-- Card 2 -->
      <div class="card-obsidian p-8">
        <div class="w-10 h-10 bg-[#27272a] rounded-lg flex items-center justify-center mb-6 text-[#a78bfa]">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path></svg>
        </div>
        <h3 class="heading-precise mb-3">Psychological Depth</h3>
        <p class="body-zen text-sm">Advanced MBTI and Enneagram analysis integrated with your cosmic blueprint for total self-awareness.</p>
      </div>

      <!-- Card 3 -->
      <div class="card-obsidian p-8">
        <div class="w-10 h-10 bg-[#27272a] rounded-lg flex items-center justify-center mb-6 text-[#ef4444]">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>
        </div>
        <h3 class="heading-precise mb-3">Developer Prompts</h3>
        <p class="body-zen text-sm">Curated, high-precision prompts and tools designed to solve complex problems with minimal code.</p>
      </div>
    </section>

    <!-- Latest Blog Preview: Editorial Layout -->
    <section>
      <div class="flex items-center justify-between mb-8">
        <h2 class="text-2xl font-bold text-[#fafafa] tracking-tight">Latest Insights</h2>
        <a href="/blog" class="text-[#a78bfa] text-sm hover:underline">View all</a>
      </div>
      
      <div class="space-y-4">
        <!-- Blog Item 1 -->
        <article class="group flex flex-col md:flex-row gap-6 p-6 rounded-xl hover:bg-[#18181b] transition-colors cursor-pointer border border-transparent hover:border-[#27272a]">
          <div class="md:w-1/3">
            <div class="aspect-video bg-[#27272a] rounded-lg overflow-hidden relative">
              <!-- Placeholder for image -->
              <div class="absolute inset-0 flex items-center justify-center text-[#52525b] text-xs">Image Placeholder</div>
            </div>
          </div>
          <div class="md:w-2/3 flex flex-col justify-center">
            <div class="flex items-center gap-3 text-xs text-[#a1a1aa] mb-2">
              <span class="text-[#a78bfa]">Astrology</span>
              <span>•</span>
              <span>Oct 24, 2023</span>
            </div>
            <h3 class="text-xl font-bold text-[#fafafa] mb-2 group-hover:text-[#a78bfa] transition-colors">
              Finding the Common Denominator in Bazi and Western Charts
            </h3>
            <p class="body-zen text-sm line-clamp-2">
              How to strip away the noise of conflicting systems to find the singular truth of your character...
            </p>
          </div>
        </article>
        
        <!-- Blog Item 2 -->
        <article class="group flex flex-col md:flex-row gap-6 p-6 rounded-xl hover:bg-[#18181b] transition-colors cursor-pointer border border-transparent hover:border-[#27272a]">
          <div class="md:w-1/3">
            <div class="aspect-video bg-[#27272a] rounded-lg overflow-hidden relative">
               <div class="absolute inset-0 flex items-center justify-center text-[#52525b] text-xs">Image Placeholder</div>
            </div>
          </div>
          <div class="md:w-2/3 flex flex-col justify-center">
            <div class="flex items-center gap-3 text-xs text-[#a1a1aa] mb-2">
              <span class="text-[#34d399]">Tools</span>
              <span>•</span>
              <span>Oct 20, 2023</span>
            </div>
            <h3 class="text-xl font-bold text-[#fafafa] mb-2 group-hover:text-[#a78bfa] transition-colors">
              The Art of Minimalist Prompt Engineering
            </h3>
            <p class="body-zen text-sm line-clamp-2">
              Why less context often yields more accurate results when working with LLMs. A deep dive into token efficiency.
            </p>
          </div>
        </article>
      </div>
    </section>

  </main>

  <footer class="border-t border-[#27272a] mt-24 py-12">
    <div class="max-w-7xl mx-auto px-6 text-center text-[#52525b] text-sm">
      <p>&copy; 2024 Destiny.dev. Precision in Darkness.</p>
    </div>
  </footer>
</div>
```

### สิ่งที่คุณได้รับจากชุดนี้:
1.  **ความสอดคล้อง:** โค้ดด้านบนยึดถือกฎ "Borders over Shadows" สำหรับการ์ด (Obsidian) แต่ใช้การจัดวางแบบ "Editorial" สำหรับบล็อก (Ethereal)
2.  **พร้อมขยาย:** โครงสร้างนี้รองรับการเพิ่มหน้า Admin, หน้าคำนวณดวง, และหน้าบทความได้ทันทีโดยแค่สร้าง Route ใหม่ใน `src/routes`
3.  **ประสิทธิภาพ:** ใช้ Tailwind utility classes เต็มรูปแบบ ทำให้ไฟล์มีขนาดเล็กและโหลดเร็ว

คุณสามารถนำไฟล์เหล่านี้ไปวางในโปรเจกต์แล้วรัน `npm run dev` ได้เลยครับ หากต้องการให้ผมเขียนส่วนของ **Logic การคำนวณดวง** หรือ **Schema ของ Supabase** ต่อ บอกได้เลยครับ