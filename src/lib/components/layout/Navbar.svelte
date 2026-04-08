<script>
  let { onToggle } = $props();

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/blog', label: 'Blog' },
    { href: '/tools', label: 'Prompts & Tools' },
    { href: '/astrology', label: 'Astrology Engine' },
    { href: '/psychology', label: 'MBTI/Enneagram' },
  ];
</script>

<nav class="sticky top-0 z-[60] bg-[#ffffff] border-b border-[#e2e8f0] h-16">
  <div class="flex items-center justify-between h-16 px-6 max-w-7xl mx-auto">

    <!-- Left side: Toggle + Logo -->
    <div class="flex items-center gap-4">
      <!-- Toggle Button -->
      <button
        type="button"
        class="flex items-center justify-center w-10 h-10 rounded-xl bg-[#4d44e3] hover:bg-[#4034d7] text-white transition-all duration-200 hover:shadow-lg active:scale-95"
        aria-label="Toggle menu"
        onclick={onToggle}
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      <!-- Logo -->
      <a href="/" class="font-display font-bold text-lg tracking-tight text-[#2a3439] no-underline">
        DESTINY<span class="text-[#4d44e3]">.DEV</span>
      </a>
    </div>

    <!-- Desktop Links -->
    <div class="hidden lg:flex gap-1 text-sm font-medium items-center">
      {#each navLinks as link}
        <a
          href={link.href}
          class="px-3 py-2 rounded-lg text-[#566166] hover:text-[#4d44e3] hover:bg-[#f0f4f7] transition-colors no-underline"
        >
          {link.label}
        </a>
      {/each}
    </div>

  </div>
</nav>
