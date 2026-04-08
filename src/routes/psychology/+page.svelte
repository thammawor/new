<script>
  import Button from '$lib/components/ui/Button.svelte';

  const categories = [
    {
      title: 'MBTI Assessment',
      desc: 'Determine your Myers-Briggs personality type through a focused questionnaire.',
      icon: '🧩',
      questions: '60 questions',
      time: '~10 min',
    },
    {
      title: 'Enneagram Type Finder',
      desc: 'Discover your core Enneagram type and understand your deepest motivations.',
      icon: '🔮',
      questions: '45 questions',
      time: '~8 min',
    },
    {
      title: 'Cosmic Integration',
      desc: 'See how your MBTI aligns with your astrology charts for a unified profile.',
      icon: '🌌',
      questions: 'Requires both tests',
      time: '~5 min',
    },
  ];

  let activeCategory = $state(0);

  const mbtiQuestions = [
    { q: 'At a party, do you...', a: 'Talk to many people, including strangers', b: 'Talk to a few people you know' },
    { q: 'Are you more...', a: 'Realistic than speculative', b: 'Speculative than realistic' },
    { q: 'Is it worse to...', a: 'Have your head in the clouds', b: 'Be in a rut' },
    { q: 'Are you more impressed by...', a: 'Principles', b: 'Emotions' },
  ];

  let answers = $state([]);

  function answer(index, choice) {
    answers[index] = choice;
    answers = answers; // trigger reactivity
  }

  let result = $state(null);

  function showResult() {
    const aCount = answers.filter(a => a === 'a').length;
    const bCount = answers.filter(a => a === 'b').length;
    result = aCount >= bCount ? 'E' : 'I';
  }
</script>

<svelte:head>
  <title>Psychology | Destiny.dev</title>
  <meta name="description" content="MBTI, Enneagram, and cosmic personality integration." />
</svelte:head>

<div class="max-w-5xl mx-auto px-6 py-12">

  <!-- Page Header -->
  <div class="mb-12">
    <h1 class="heading-display mb-4">
      <span class="text-[#4d44e3]">MBTI</span> & Enneagram
    </h1>
    <p class="body-zen text-lg">Psychological depth meets cosmic insight.</p>
  </div>

  <!-- Category Cards -->
  <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
    {#each categories as cat, i}
      <button
        type="button"
        class="card-obsidian p-8 cursor-pointer {activeCategory === i ? 'border-[#4d44e3]' : ''}"
        onclick={() => activeCategory = i}
      >
        <span class="text-3xl">{cat.icon}</span>
        <h3 class="heading-precise mt-4 mb-2">{cat.title}</h3>
        <p class="body-zen text-sm mb-4">{cat.desc}</p>
        <div class="flex items-center gap-4 text-xs text-[#8b9ba5]">
          <span>{cat.questions}</span>
          <span>•</span>
          <span>{cat.time}</span>
        </div>
      </button>
    {/each}
  </div>

  <!-- MBTI Test Area -->
  {#if activeCategory === 0}
    <div class="card-obsidian p-8 max-w-2xl">
      <h2 class="heading-precise mb-6">MBTI Quick Assessment</h2>
      <p class="body-zen text-sm mb-8">Answer honestly — there are no right or wrong answers.</p>

      <div class="space-y-8">
        {#each mbtiQuestions as question, i}
          <div>
            <p class="font-medium text-[#2a3439] mb-3">{i + 1}. {question.q}</p>
            <div class="flex flex-col gap-2">
              <button
                class="text-left px-4 py-3 rounded-xl text-sm transition-all {answers[i] === 'a' ? 'bg-[#4d44e3] text-white' : 'bg-[#f0f4f7] text-[#566166] hover:bg-[#e8ecf0]'}"
                onclick={() => answer(i, 'a')}
              >
                {question.a}
              </button>
              <button
                class="text-left px-4 py-3 rounded-xl text-sm transition-all {answers[i] === 'b' ? 'bg-[#4d44e3] text-white' : 'bg-[#f0f4f7] text-[#566166] hover:bg-[#e8ecf0]'}"
                onclick={() => answer(i, 'b')}
              >
                {question.b}
              </button>
            </div>
          </div>
        {/each}
      </div>

      {#if answers.length >= mbtiQuestions.length && answers.every(a => a !== undefined)}
        <div class="mt-8">
          <Button variant="secondary" onclick={showResult}>📊 Show My Result</Button>
        </div>
      {/if}

      {#if result}
        <div class="mt-8 p-6 rounded-xl bg-[#4d44e3]/5 border border-[#4d44e3]/20">
          <p class="text-sm text-[#566166] mb-1">Your first dimension:</p>
          <p class="text-3xl font-bold text-[#4d44e3]">{result} — {result === 'E' ? 'Extraversion' : 'Introversion'}</p>
          <p class="text-xs text-[#8b9ba5] mt-2">This is a simplified demo. Full assessment covers all 4 dimensions.</p>
        </div>
      {/if}
    </div>
  {/if}

  <!-- Enneagram Placeholder -->
  {#if activeCategory === 1}
    <div class="card-obsidian p-8 max-w-2xl text-center">
      <span class="text-5xl mb-6 block">🔮</span>
      <h2 class="heading-precise mb-4">Enneagram Type Finder</h2>
      <p class="body-zen">Coming soon — a focused assessment to determine your core Enneagram type.</p>
    </div>
  {/if}

  <!-- Integration Placeholder -->
  {#if activeCategory === 2}
    <div class="card-obsidian p-8 max-w-2xl text-center">
      <span class="text-5xl mb-6 block">🌌</span>
      <h2 class="heading-precise mb-4">Cosmic Integration</h2>
      <p class="body-zen">Complete both the MBTI and Enneagram assessments to unlock your integrated profile.</p>
    </div>
  {/if}
</div>
