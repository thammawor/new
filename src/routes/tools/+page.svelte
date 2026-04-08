<script>
  import Input from '$lib/components/ui/Input.svelte';
  import Button from '$lib/components/ui/Button.svelte';

  const tools = [
    {
      icon: '🪐',
      title: 'Astrology Calculator',
      desc: 'Calculate Bazi, Western, Thai, and Indian charts from birth data.',
      tag: 'Popular',
      tagColor: 'bg-[#4d44e3]/10 text-[#4d44e3]',
    },
    {
      icon: '🧠',
      title: 'MBTI Assessment',
      desc: 'Quick adaptive questionnaire to determine your personality type.',
      tag: 'New',
      tagColor: 'bg-[#10b981]/10 text-[#10b981]',
    },
    {
      icon: '📝',
      title: 'Prompt Library',
      desc: 'Curated developer prompts for code generation, debugging, and architecture.',
      tag: 'Utility',
      tagColor: 'bg-[#0ea5e9]/10 text-[#0ea5e9]',
    },
    {
      icon: '⚡',
      title: 'Enneagram Type Finder',
      desc: 'Discover your core Enneagram type through focused questions.',
      tag: 'Psychology',
      tagColor: 'bg-[#f59e0b]/10 text-[#f59e0b]',
    },
  ];

  let searchQuery = $state('');
</script>

<svelte:head>
  <title>Tools | Destiny.dev</title>
  <meta name="description" content="Astrology calculators, MBTI tests, and developer prompts." />
</svelte:head>

<div class="max-w-5xl mx-auto px-6 py-12">

  <!-- Page Header -->
  <div class="mb-12">
    <h1 class="heading-display mb-4">
      <span class="text-[#4d44e3]">Tools</span> & Prompts
    </h1>
    <p class="body-zen text-lg">Precision instruments for self-discovery and development.</p>
  </div>

  <!-- Search -->
  <div class="mb-8 max-w-md">
    <Input bindValue={searchQuery} placeholder="Search tools..." />
  </div>

  <!-- Tools Grid -->
  <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
    {#each tools as tool}
      <div class="card-obsidian p-8 group">
        <div class="flex items-start justify-between mb-4">
          <span class="text-3xl">{tool.icon}</span>
          <span class="px-2.5 py-0.5 rounded-full text-xs font-medium {tool.tagColor}">{tool.tag}</span>
        </div>
        <h3 class="heading-precise mb-2">{tool.title}</h3>
        <p class="body-zen text-sm mb-6">{tool.desc}</p>
        <Button variant="secondary">🚀 Open Tool</Button>
      </div>
    {/each}
  </div>

  <!-- Quick Prompts Section -->
  <section>
    <h2 class="text-2xl font-bold text-[#2a3439] tracking-tight mb-6">Quick Prompts</h2>
    <div class="space-y-3">
      {#each [
        'Refactor this code for better readability',
        'Explain this error and suggest 3 fixes',
        'Generate unit tests for this function',
        'Convert this to a functional component',
        'Write documentation for this API',
      ] as prompt}
        <div class="flex items-center justify-between p-4 rounded-xl bg-[#ffffff] border border-[#f0f4f7] hover:border-[#4d44e3]/30 transition-colors group">
          <code class="text-sm text-[#566166] font-mono">{prompt}</code>
          <button class="px-3 py-1.5 text-xs font-medium text-[#4d44e3] hover:bg-[#4d44e3]/10 rounded-lg transition-colors opacity-0 group-hover:opacity-100">
            Copy
          </button>
        </div>
      {/each}
    </div>
  </section>
</div>
