<script>
  // Simple Input - just a styled HTML input
  let { type = 'text', placeholder = '', label = '', id = '' } = $props();
</script>

<div>
  {#if label}
    <label for={id} class="block text-sm font-medium text-[#566166] mb-1.5">{label}</label>
  {/if}
  <input
    {type}
    {placeholder}
    {id}
    class="input-hybrid"
  />
</div>
