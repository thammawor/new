<script>
  import { page } from '$app/stores';

  const posts = {
    'common-denominator-bazi-western': {
      tag: 'Astrology',
      tagColor: 'bg-[#4d44e3]/10 text-[#4d44e3]',
      date: 'Oct 24, 2023',
      readTime: '5 min read',
      title: 'Finding the Common Denominator in Bazi and Western Charts',
      content: `
When I first started studying Bazi (八字) and Western astrology side by side, I was overwhelmed by the contradictions. The same person could be a Scorpio Sun in Western astrology but have a completely different elemental balance in their Four Pillars. 

The breakthrough came when I stopped comparing systems and started looking for what they both pointed to — the underlying pattern of character.

### The Core Insight

Both systems are fundamentally about **elemental balance**. Whether you're looking at the Day Master in Bazi or the Sun sign in Western astrology, the question is the same:

> What element does this person need more of, and what do they have too much of?

In Bazi, we look at the strength of the Day Master relative to the other pillars. In Western astrology, we look at the elemental distribution across the chart. Both reveal the same truth: **your personality is shaped by what you lack and what you overcompensate for.**

### A Practical Example

Take someone with a strong Fire Day Master in Bazi and a Leo Sun in Western astrology. Both systems are screaming the same thing: **passion, leadership, creative expression.** But the Bazi chart might also show a complete absence of Water — which is the very element this person needs to balance their fire.

In Western terms, that missing Water might show up as an empty 12th house or an afflicted Moon. The diagnosis is the same: **this person needs stillness, reflection, and emotional depth to counterbalance their natural fire.**

### The Synthesis

The common denominator is always:
1. **Your dominant element** — what comes naturally
2. **Your missing element** — what you need to develop
3. **The tension between them** — where growth happens

Once you see this pattern, every system becomes a different language for the same conversation.
      `
    },
    'minimalist-prompt-engineering': {
      tag: 'Tools',
      tagColor: 'bg-[#10b981]/10 text-[#10b981]',
      date: 'Oct 20, 2023',
      readTime: '4 min read',
      title: 'The Art of Minimalist Prompt Engineering',
      content: `
Most people over-prompt. They give the LLM paragraphs of context, detailed instructions, format requirements, and then wonder why the output feels robotic and unfocused.

### Less Is More

The best prompts I've written are rarely more than one sentence. The key is **precision, not volume.**

Instead of:
> "You are an expert copywriter with 20 years of experience. Please write a landing page headline for a SaaS product that helps freelancers manage their taxes. Make it punchy and under 10 words. Don't use the word 'tax' directly..."

Try:
> "Write a headline for freelance tax management software."

The second prompt usually produces better results. Why? Because **the model already knows what a good headline looks like.** You're constraining its intelligence, not helping it.

### The Three Rules

1. **State the task, not the persona.** The model doesn't need to "be" anyone.
2. **One constraint at a time.** Add length limits, tone, or format — but never all at once.
3. **Iterate, don't specify.** If the output is wrong, adjust the prompt. Don't add more rules.
      `
    },
    'synthesis-destiny': {
      tag: 'Astrology',
      tagColor: 'bg-[#4d44e3]/10 text-[#4d44e3]',
      date: 'Oct 15, 2023',
      readTime: '8 min read',
      title: 'Synthesizing Destiny: When 4 Systems Speak One Truth',
      content: `
Bazi. Western astrology. Thai astrology. Vedic. Four systems, four languages, one conversation.

### Why Multiple Systems Converge

It might seem impossible that a Chinese system based on the Five Elements, a Western system based on planetary positions, an Indian system based on lunar mansions, and a Thai system based on birth days could all say the same thing.

But they do — because they're all observing the **same underlying pattern: the rhythm of nature.**

- Bazi observes the **seasonal cycle** (Wood→Fire→Earth→Metal→Water)
- Western astrology observes the **solar cycle** (the zodiac through the year)
- Vedic astrology observes the **lunar cycle** (nakshatras and moon phases)
- Thai astrology observes the **weekly cycle** (day-of-week energies)

All of these are ways of mapping where a person falls within nature's cycles.

### The Practical Method

When I read a chart for someone, I don't compare the details. I compare the **conclusions.**

1. **Bazi** tells me: "Your Day Master is strong Fire. You need Water."
2. **Western** tells me: "Your Sun is in Leo. Your 4th house is heavily aspected."
3. **Vedic** tells me: "Your Moon is in a fire nakshatra. Saturn aspects your ascendant."
4. **Thai** tells me: "You were born on a Sunday. Your planetary day is the Sun."

All four systems are saying: **Fire is strong. You need grounding. Look inward.**

### The Synthesis

I distill all four readings into a single sentence — the **Core Essence.** That's what this tool outputs. Not four separate readings, but one synthesized truth.
      `
    },
    'mbti-cosmic-blueprint': {
      tag: 'Psychology',
      tagColor: 'bg-[#f59e0b]/10 text-[#f59e0b]',
      date: 'Oct 10, 2023',
      readTime: '6 min read',
      title: 'MBTI Meets the Stars: Your Cosmic Personality Blueprint',
      content: `
I've noticed something strange: certain MBTI types appear much more frequently in certain astrological placements.

### The Patterns

- **INTJ / Aquarius placements** — Strategic, independent, future-focused. Both share the "architect" energy.
- **INFP / Pisces placements** — Idealistic, empathetic, creative. Both live in the space between worlds.
- **ESTJ / Capricorn placements** — Organized, responsible, pragmatic. Both build systems that last.
- **ENFP / Sagittarius placements** — Enthusiastic, curious, possibility-driven. Both are eternal explorers.

### Why This Correlation Exists

MBTI measures **cognitive preferences** — how you process information and make decisions. Astrology measures **elemental tendencies** — the natural rhythm of your energy. They're not the same thing, but they're influenced by the same underlying factor: **who you are at your core.**

### The Combined Reading

When I read someone's chart, I use MBTI to understand their **thinking style** and astrology to understand their **life rhythm.** Together, they form a complete picture:

- **MBTI** = How you think
- **Astrology** = When you thrive
- **Together** = Your cosmic personality blueprint
      `
    },
    'token-efficiency-guide': {
      tag: 'Developer',
      tagColor: 'bg-[#0ea5e9]/10 text-[#0ea5e9]',
      date: 'Oct 5, 2023',
      readTime: '3 min read',
      title: 'Token Efficiency: A Developer\'s Guide to LLM Optimization',
      content: `
Every token costs money. Here's how to use fewer of them while getting better results.

### Compression Techniques

**1. Use shorthand notation.** Instead of "Please analyze the following code and tell me what's wrong," use "Review: [code]." The model understands.

**2. Remove filler words.** "The", "a", "please", "could you" — none of these improve output quality. Strip them.

**3. Use structured formats.** JSON, YAML, or even simple key-value pairs compress more information into fewer tokens than natural language.

**4. Cache and reuse.** If you're sending the same system prompt repeatedly, you're wasting tokens. Cache the conversation context where possible.

### The Math

A typical developer prompt might be 200 tokens. At $0.03/1K tokens, that's $0.006 per call. At 10,000 calls per day, that's $60/day just on input tokens.

Cut your prompt size in half? **You just saved $30/day.**

### The Golden Rule

The best token is the one you don't send.
      `
    },
    'enneagram-shadow-work': {
      tag: 'Psychology',
      tagColor: 'bg-[#f59e0b]/10 text-[#f59e0b]',
      date: 'Sep 28, 2023',
      readTime: '7 min read',
      title: 'Enneagram and Shadow Work: A Practical Framework',
      content: `
The Enneagram doesn't just describe your personality. It describes your **blind spot.**

### The Shadow of Each Type

Every Enneagram type has a specific way of avoiding their deepest fear. That avoidance strategy **is** their shadow.

- **Type 1** shadows their own imperfection — they can't admit when they're wrong
- **Type 2** shadows their own needs — they give to avoid asking
- **Type 3** shadows their emptiness — they achieve to avoid feeling hollow
- **Type 4** shadows their ordinariness — they differentiate to avoid being common
- **Type 5** shadows their helplessness — they hoard knowledge to avoid needing others
- **Type 6** shadows their own authority — they seek security to avoid trusting themselves
- **Type 7** shadows their pain — they seek novelty to avoid suffering
- **Type 8** shadows their vulnerability — they control to avoid being controlled
- **Type 9** shadows their anger — they merge to avoid conflict

### The Framework

1. **Identify your type.** Be honest — it's usually the one you resist most.
2. **Name your shadow.** What emotion, need, or truth do you avoid?
3. **Practice integration.** Do the opposite of your type's strategy, just for 5 minutes.
4. **Notice what arises.** The shadow always speaks. Most of us just don't listen.

### Integration with Astrology

Your missing element in Bazi often correlates with your Enneagram shadow. Fire-dominant charts often shadow vulnerability (Types 8, 3). Water-dominant charts often shadow action (Types 5, 9). The correlation isn't perfect, but it's consistent enough to be useful.
      `
    }
  };

  const slug = $page.params.slug;
  const post = posts[slug];
</script>

<svelte:head>
  <title>{post ? post.title + ' | ' : 'Not Found | '}Blog</title>
  <meta name="description" content={post ? post.excerpt : 'Blog post not found'} />
</svelte:head>

<div class="max-w-4xl mx-auto px-6 py-12">
  {#if post}
    <!-- Back Button -->
    <a href="/blog" class="inline-flex items-center gap-2 text-sm text-[#566166] hover:text-[#4d44e3] transition-colors mb-8">
      ← Back to Blog
    </a>

    <!-- Post Header -->
    <div class="mb-10">
      <div class="flex items-center gap-3 text-sm text-[#566166] mb-4">
        <span class="px-2.5 py-0.5 rounded-full font-medium {post.tagColor}">{post.tag}</span>
        <span>•</span>
        <span>{post.date}</span>
        <span>•</span>
        <span>{post.readTime}</span>
      </div>
      <h1 class="text-3xl md:text-4xl font-bold text-[#2a3439] leading-tight">
        {post.title}
      </h1>
    </div>

    <!-- Post Content -->
    <article class="prose prose-lg max-w-none">
      {@html post.content.split('\n').map(line => {
        if (line.startsWith('### ')) return `<h3 class="text-xl font-bold text-[#2a3439] mt-8 mb-3">${line.slice(4)}</h3>`;
        if (line.startsWith('## ')) return `<h2 class="text-2xl font-bold text-[#2a3439] mt-10 mb-4">${line.slice(3)}</h2>`;
        if (line.startsWith('# ')) return `<h1 class="text-3xl font-bold text-[#2a3439] mt-12 mb-6">${line.slice(2)}</h1>`;
        if (line.startsWith('> ')) return `<blockquote class="border-l-4 border-[#4d44e3] pl-4 py-2 my-4 text-[#566166] italic bg-[#f8fafc] rounded-r-lg">${line.slice(2)}</blockquote>`;
        if (line.startsWith('- **')) {
          const match = line.match(/^- \*\*(.+?)\*\*\s*—\s*(.+)$/);
          if (match) return `<li class="ml-4 mb-2"><strong class="text-[#2a3439]">${match[1]}</strong> — <span class="text-[#566166]">${match[2]}</span></li>`;
        }
        if (line.startsWith('- ')) return `<li class="ml-4 mb-1 text-[#566166]">${line.slice(2)}</li>`;
        if (line.startsWith('**') && line.endsWith('**')) return `<p class="font-bold text-[#2a3439] my-2">${line.slice(2, -2)}</p>`;
        if (line.trim() === '') return '<br/>';
        return `<p class="text-[#566166] leading-relaxed mb-3">${line}</p>`;
      }).join('')}
    </article>
  {:else}
    <div class="text-center py-20">
      <h1 class="text-3xl font-bold text-[#2a3439] mb-4">Post Not Found</h1>
      <p class="text-[#566166] mb-6">The blog post you're looking for doesn't exist.</p>
      <a href="/blog" class="text-[#4d44e3] hover:underline">← Back to Blog</a>
    </div>
  {/if}
</div>
