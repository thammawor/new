<script>
  let { variant = 'obsidian', padding = 'p-8', hover = true, children } = $props();

  let className = $derived(`card-${variant} ${padding} ${hover ? 'cursor-pointer transition-all duration-200 hover:bg-[#232330]' : ''}`);
</script>

<div class={className}>
  {@render children?.()}
</div>
