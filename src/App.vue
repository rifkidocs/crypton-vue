<script setup lang="ts">
import Navbar from '@/components/shared/Navbar.vue';
</script>

<template>
  <div class="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
    <!-- Shared Navbar -->
    <Navbar />

    <!-- Route Views Wrapper -->
    <main class="flex-grow max-w-7xl w-full mx-auto px-2">
      <router-view v-slot="{ Component }">
        <transition 
          name="fade" 
          mode="out-in"
        >
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <!-- Footer -->
    <footer class="border-t border-slate-900 bg-slate-950 py-8 text-center text-xs text-slate-500">
      <p class="mb-2">CryptoSphere Dashboard &copy; 2026. Made with Vue 3, Pinia, TypeScript, and Tailwind CSS.</p>
      <p>Data provided by CoinGecko API.</p>
    </footer>
  </div>
</template>

<style>
/* Smooth fade transition between pages */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.fade-enter-from {
  opacity: 0;
  transform: translateY(4px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
