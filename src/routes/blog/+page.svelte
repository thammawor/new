<script>
  import { goto } from '$app/navigation';

  const posts = [
    {
      slug: 'common-denominator-bazi-western',
      tag: 'Astrology',
      tagColor: 'bg-[#4d44e3]/10 text-[#4d44e3]',
      date: 'Oct 24, 2023',
      readTime: '5 min read',
      title: 'Finding the Common Denominator in Bazi and Western Charts',
      excerpt: 'How to strip away the noise of conflicting systems to find the singular truth of your character.',
    },
    {
      slug: 'minimalist-prompt-engineering',
      tag: 'Tools',
      tagColor: 'bg-[#10b981]/10 text-[#10b981]',
      date: 'Oct 20, 2023',
      readTime: '4 min read',
      title: 'The Art of Minimalist Prompt Engineering',
      excerpt: 'Why less context often yields more accurate results when working with LLMs.',
    },
    {
      slug: 'synthesis-destiny',
      tag: 'Astrology',
      tagColor: 'bg-[#4d44e3]/10 text-[#4d44e3]',
      date: 'Oct 15, 2023',
      readTime: '8 min read',
      title: 'Synthesizing Destiny: When 4 Systems Speak One Truth',
      excerpt: 'Combining Bazi, Western, Thai, and Indian astrology into a single core insight.',
    },
    {
      slug: 'mbti-cosmic-blueprint',
      tag: 'Psychology',
      tagColor: 'bg-[#f59e0b]/10 text-[#f59e0b]',
      date: 'Oct 10, 2023',
      readTime: '6 min read',
      title: 'MBTI Meets the Stars: Your Cosmic Personality Blueprint',
      excerpt: 'What happens when psychological type theory aligns with astrological patterns.',
    },
    {
      slug: 'token-efficiency-guide',
      tag: 'Developer',
      tagColor: 'bg-[#0ea5e9]/10 text-[#0ea5e9]',
      date: 'Oct 5, 2023',
      readTime: '3 min read',
      title: 'Token Efficiency: A Developer\'s Guide to LLM Optimization',
      excerpt: 'Practical techniques for reducing token usage while maintaining output quality.',
    },
    {
      slug: 'enneagram-shadow-work',
      tag: 'Psychology',
      tagColor: 'bg-[#f59e0b]/10 text-[#f59e0b]',
      date: 'Sep 28, 2023',
      readTime: '7 min read',
      title: 'Enneagram and Shadow Work: A Practical Framework',
      excerpt: 'Using the Enneagram to identify and integrate unconscious patterns.',
    },
  ];

  function navigateTo(slug) {
    goto(`/blog/${slug}`);
  }
</script>

<svelte:head>
  <title>Blog | Destiny.dev</title>
  <meta name="description" content="Insights on astrology, psychology, and developer tools." />
</svelte:head>

<div class="max-w-4xl mx-auto px-6 py-12">

  <!-- Page Header -->
  <div class="mb-12">
    <h1 class="heading-display mb-4">
      Latest <span class="text-[#4d44e3]">Insights</span>
    </h1>
    <p class="body-zen text-lg">Thoughts on destiny, psychology, and clean code.</p>
  </div>

  <!-- Posts List -->
  <div class="space-y-6">
    {#each posts as post}
      <article
        class="group p-6 rounded-2xl hover:bg-[#ffffff] border border-transparent hover:border-[#f0f4f7] transition-all duration-200 cursor-pointer"
        on:click={() => navigateTo(post.slug)}
      >
        <div class="flex items-center gap-3 text-xs text-[#566166] mb-3">
          <span class="px-2.5 py-0.5 rounded-full font-medium {post.tagColor}">{post.tag}</span>
          <span>•</span>
          <span>{post.date}</span>
          <span>•</span>
          <span>{post.readTime}</span>
        </div>
        <h2 class="text-xl font-bold text-[#2a3439] mb-2 group-hover:text-[#4d44e3] transition-colors">
          {post.title}
        </h2>
        <p class="body-zen text-sm">{post.excerpt}</p>
      </article>
    {/each}
  </div>
</div>
