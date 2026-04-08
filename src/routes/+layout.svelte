<script>
  import '../app.css';
  import Navbar from '$lib/components/layout/Navbar.svelte';
  import SideMenu from '$lib/components/layout/SideMenu.svelte';
  import Footer from '$lib/components/layout/Footer.svelte';

  let { children } = $props();
  let sideMenuOpen = $state(true);
</script>

<div class="flex min-h-screen">
  <!-- SideMenu (pushes everything to the right) -->
  <SideMenu bind:isOpen={sideMenuOpen} />

  <!-- Right Side Content -->
  <div class="flex-1 flex flex-col min-w-0">
    <Navbar onToggle={() => (sideMenuOpen = !sideMenuOpen)} isOpen={sideMenuOpen} />

    <!-- Main Content -->
    <main class="flex-grow">
      {@render children()}
    </main>

    <Footer />
  </div>
</div>
