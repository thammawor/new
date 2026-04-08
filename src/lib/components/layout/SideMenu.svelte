<script>
  import { page } from '$app/stores';

  let { isOpen = $bindable(false) } = $props();

  const navGroups = [
    {
      label: 'Main',
      items: [
        { href: '/', label: 'Home', icon: 'home', badge: null },
        { href: '/blog', label: 'Blog', icon: 'blog', badge: null },
      ],
    },
    {
      label: 'Analysis',
      items: [
        { href: '/astrology', label: 'Astrology Engine', icon: 'astrology', badge: '4 Systems' },
        { href: '/psychology', label: 'MBTI & Enneagram', icon: 'psychology', badge: null },
      ],
    },
    {
      label: 'Resources',
      items: [
        { href: '/tools', label: 'Prompts & Tools', icon: 'tools', badge: 'New' },
      ],
    },
  ];

  const icons = {
    home: `<svg class="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>`,
    blog: `<svg class="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"/></svg>`,
    tools: `<svg class="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>`,
    astrology: `<svg class="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M11.049 1.1c-3.196 2.768-4.125 7.373-2.093 10.882l1.49 2.577a1 1 0 01-.37 1.367C7.29 17.626 4 20.456 4 20.456V21h16v-.544s-3.29-2.83-6.076-4.53a1 1 0 01-.37-1.367l1.49-2.577c2.032-3.509 1.103-8.114-2.093-10.882a.75.75 0 00-.902 0z"/></svg>`,
    psychology: `<svg class="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/></svg>`,
  };

  function close() {
    isOpen = false;
  }
</script>

<!-- Side Menu Panel -->
<aside
  class="flex-shrink-0 border-r border-[#f0f4f7] transition-all duration-300 ease-out overflow-hidden
         {isOpen ? 'w-64 bg-[#ffffff]' : 'w-0 bg-[#ffffff] border-0'}"
>
  <div class="flex flex-col h-full">

    <!-- Navigation -->
    <nav class="flex-1 px-3 py-4 space-y-6 overflow-y-auto">
      {#each navGroups as group}
        <div>
          <!-- Group Label -->
          <p class="px-3 mb-2 text-[10px] font-semibold text-[#8b9ba5] uppercase tracking-wider">{group.label}</p>

          <!-- Group Items -->
          <div class="space-y-0.5">
            {#each group.items as item}
              <a
                href={item.href}
                class="relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 no-underline group
                       {$page.url.pathname === item.href
                         ? ($page.url.pathname === '/' ? 'bg-[#4d44e3]/5 text-[#4d44e3]' : 'bg-[#4d44e3]/5 text-[#4d44e3]')
                         : 'text-[#566166] hover:text-[#2a3439] hover:bg-[#f0f4f7]'}"
              >
                <!-- Active Indicator Bar -->
                {#if $page.url.pathname === item.href || (item.href !== '/' && $page.url.pathname.startsWith(item.href))}
                  <span class="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-[#4d44e3] rounded-r-full"></span>
                {/if}

                <!-- Icon -->
                <span class="flex-shrink-0 {$page.url.pathname === item.href || (item.href !== '/' && $page.url.pathname.startsWith(item.href)) ? 'text-[#4d44e3]' : 'text-[#8b9ba5] group-hover:text-[#4d44e3]'} transition-colors">
                  {@html icons[item.icon]}
                </span>

                <!-- Label -->
                <span class="flex-1">{item.label}</span>

                <!-- Badge -->
                {#if item.badge}
                  <span class="px-2 py-0.5 text-[9px] font-semibold rounded-full
                              {item.badge === 'New'
                                ? 'bg-[#10b981]/10 text-[#10b981]'
                                : item.badge === '4 Systems'
                                  ? 'bg-[#4d44e3]/10 text-[#4d44e3]'
                                  : 'bg-[#f0f4f7] text-[#566166]'}">
                    {item.badge}
                  </span>
                {/if}
              </a>
            {/each}
          </div>
        </div>
      {/each}
    </nav>

    <!-- Divider -->
    <div class="mx-4 border-t border-[#f0f4f7]"></div>

    <!-- Bottom Section -->
    <div class="p-4 space-y-3">
      <!-- User Card -->
      <div class="flex items-center gap-3 px-3 py-3 rounded-xl bg-[#f7f9fb]">
        <div class="w-8 h-8 rounded-full bg-[#4d44e3]/10 flex items-center justify-center flex-shrink-0">
          <svg class="w-4 h-4 text-[#4d44e3]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
          </svg>
        </div>
        <div class="flex-1 min-w-0">
          <p class="text-sm font-medium text-[#2a3439] truncate">Guest</p>
          <p class="text-[10px] text-[#8b9ba5] truncate">Sign in for full access</p>
        </div>
      </div>
    </div>

  </div>
</aside>
