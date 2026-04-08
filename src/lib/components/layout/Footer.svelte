<script>
  const footerLinks = [
    { href: '/blog', label: 'Blog' },
    { href: '/tools', label: 'Tools' },
    { href: '/astrology', label: 'Astrology' },
    { href: '/psychology', label: 'Psychology' },
  ];
</script>

<footer class="border-t border-[#f0f4f7] py-12">
  <div class="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
    <div class="text-[#566166] text-sm">
      &copy; {new Date().getFullYear()} Destiny.dev — Precision in Lightness.
    </div>
    <div class="flex gap-6 text-xs text-[#566166]">
      {#each footerLinks as link}
        <a href={link.href} class="hover:text-[#2a3439] transition-colors no-underline">{link.label}</a>
      {/each}
    </div>
  </div>
</footer>
