<script>
  let { variant = 'primary', class: className = '', onclick, children } = $props();
</script>

<button type="button" class="btn-{variant} {className}" {onclick}>
  {@render children()}
</button>
