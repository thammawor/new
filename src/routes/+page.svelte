<script>
  import '../app.css';
  import Button from '$lib/components/ui/Button.svelte';
  import Card from '$lib/components/ui/Card.svelte';

  let activeTab = $state('overview');

  const blogPosts = $state([
    {
      tag: 'Astrology',
      tagColor: 'text-[#a78bfa]',
      date: 'Oct 24, 2023',
      title: 'Finding the Common Denominator in Bazi and Western Charts',
      excerpt: 'How to strip away the noise of conflicting systems to find the singular truth of your character...',
    },
    {
      tag: 'Tools',
      tagColor: 'text-[#34d399]',
      date: 'Oct 20, 2023',
      title: 'The Art of Minimalist Prompt Engineering',
      excerpt: 'Why less context often yields more accurate results when working with LLMs. A deep dive into token efficiency.',
    },
  ]);

  const features = $state([
    {
      icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>`,
      color: 'text-[#34d399]',
      title: 'Multi-System Astrology',
      desc: 'Synthesize Bazi, Western, Thai, and Indian charts into a single, precise core insight. No noise, just truth.',
    },
    {
      icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>`,
      color: 'text-[#a78bfa]',
      title: 'Psychological Depth',
      desc: 'Advanced MBTI and Enneagram analysis integrated with your cosmic blueprint for total self-awareness.',
    },
    {
      icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>`,
      color: 'text-[#ef4444]',
      title: 'Developer Prompts',
      desc: 'Curated, high-precision prompts and tools designed to solve complex problems with minimal code.',
    },
  ]);
</script>

<svelte:head>
  <title>Destiny & Code | Precision in Darkness</title>
  <meta name="description" content="Blog, Astrology Synthesis, and Psychological Tools. Less is More." />
</svelte:head>

<!-- Hero Section: Editorial & Zen -->
<section class="mb-24 text-center max-w-4xl mx-auto pt-12">
  <h1 class="heading-display mb-6">
    The Silence of Potential. <br />
    <span class="text-[#a1a1aa] font-normal">Synthesize your destiny with precision.</span>
  </h1>
  <p class="body-zen text-lg mb-10 max-w-2xl mx-auto">
    A digital sanctuary for deep thinking. Combining Bazi, Western, Thai, and Indian astrology
    with psychological frameworks to find the core essence of your being.
  </p>
  <div class="flex justify-center gap-4">
    <Button variant="primary">Start Reading</Button>
    <Button variant="secondary">Explore Tools</Button>
  </div>
</section>

<!-- Features Grid: Obsidian Precision -->
<section class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
  {#each features as feature}
    <Card variant="obsidian">
      <div class="w-10 h-10 bg-[#27272a] rounded-lg flex items-center justify-center mb-6 {feature.color}">
        {@html feature.icon}
      </div>
      <h3 class="heading-precise mb-3">{feature.title}</h3>
      <p class="body-zen text-sm">{feature.desc}</p>
    </Card>
  {/each}
</section>

<!-- Latest Blog Preview: Editorial Layout -->
<section>
  <div class="flex items-center justify-between mb-8">
    <h2 class="text-2xl font-bold text-[#fafafa] tracking-tight">Latest Insights</h2>
    <a href="/blog" class="text-[#a78bfa] text-sm hover:underline">View all</a>
  </div>

  <div class="space-y-4">
    {#each blogPosts as post}
      <article class="group flex flex-col md:flex-row gap-6 p-6 rounded-xl hover:bg-[#18181b] transition-colors cursor-pointer border border-transparent hover:border-[#27272a]">
        <div class="md:w-1/3">
          <div class="aspect-video bg-[#27272a] rounded-lg overflow-hidden relative">
            <div class="absolute inset-0 flex items-center justify-center text-[#52525b] text-xs">Image Placeholder</div>
          </div>
        </div>
        <div class="md:w-2/3 flex flex-col justify-center">
          <div class="flex items-center gap-3 text-xs text-[#a1a1aa] mb-2">
            <span class={post.tagColor}>{post.tag}</span>
            <span>•</span>
            <span>{post.date}</span>
          </div>
          <h3 class="text-xl font-bold text-[#fafafa] mb-2 group-hover:text-[#a78bfa] transition-colors">
            {post.title}
          </h3>
          <p class="body-zen text-sm line-clamp-2">
            {post.excerpt}
          </p>
        </div>
      </article>
    {/each}
  </div>
</section>
