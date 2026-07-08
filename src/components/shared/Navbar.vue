<script setup lang="ts">
import { useRoute } from 'vue-router';
import { 
  TrendingUp, 
  Star, 
  Menu,
  X
} from 'lucide-vue-next';
import { ref } from 'vue';

const route = useRoute();
const isMobileMenuOpen = ref(false);

const navigationItems = [
  { name: 'Dashboard', path: '/', icon: TrendingUp },
  { name: 'Watchlist', path: '/watchlist', icon: Star },
];

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value;
};

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false;
};
</script>

<template>
  <nav class="sticky top-0 z-50 border-b border-dark-border bg-[#030307]/75 backdrop-blur-md">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-20">
        <!-- Logo -->
        <div class="flex items-center">
          <router-link to="/" class="flex items-center gap-3 group" @click="closeMobileMenu">
            <div class="relative bg-slate-950 border border-dark-border p-2.5 rounded-xl group-hover:border-brand-neon/30 transition-all duration-300 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]">
              <TrendingUp class="w-5 h-5 text-brand-neon group-hover:scale-110 transition-transform duration-300" />
              <div class="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-brand-neon animate-ping"></div>
            </div>
            <div class="flex flex-col">
              <span class="font-extrabold text-lg tracking-wider font-display text-white group-hover:text-brand-neon transition-colors duration-300 uppercase">
                Crypto<span class="text-brand-neon">Sphere</span>
              </span>
              <span class="text-[9px] uppercase tracking-[0.25em] text-slate-500 font-mono leading-none -mt-0.5">
                Decentralized Index
              </span>
            </div>
          </router-link>
        </div>

        <!-- Desktop Navigation & Tech Status -->
        <div class="hidden md:flex items-center gap-8">
          <div class="flex items-center gap-2">
            <router-link 
              v-for="item in navigationItems" 
              :key="item.path" 
              :to="item.path"
              class="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold tracking-wider font-display uppercase transition-all duration-300 border border-transparent"
              :class="route.path === item.path 
                ? 'bg-brand-neon/5 text-brand-neon border-brand-neon/15 shadow-[0_0_15px_rgba(0,255,179,0.03)]' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'"
            >
              <component :is="item.icon" class="w-3.5 h-3.5" />
              {{ item.name }}
            </router-link>
          </div>

          <!-- Market Status indicator -->
          <div class="h-6 w-px bg-dark-border"></div>

          <div class="flex items-center gap-2.5 bg-slate-950/60 border border-dark-border px-3.5 py-1.5 rounded-full text-slate-400">
            <span class="relative flex h-2 w-2">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span class="text-[10px] font-mono tracking-widest uppercase">Live Nodes OK</span>
          </div>
        </div>

        <!-- Mobile menu button -->
        <div class="md:hidden flex items-center">
          <button 
            @click="toggleMobileMenu"
            class="inline-flex items-center justify-center p-2.5 rounded-xl border border-dark-border text-slate-400 hover:text-white hover:bg-slate-950 focus:outline-none transition-all duration-200"
          >
            <Menu v-if="!isMobileMenuOpen" class="h-5 w-5" />
            <X v-else class="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Menu -->
    <div v-show="isMobileMenuOpen" class="md:hidden border-t border-dark-border bg-slate-950/95 backdrop-blur-lg">
      <div class="px-3 pt-3 pb-4 space-y-1.5">
        <router-link 
          v-for="item in navigationItems" 
          :key="item.path" 
          :to="item.path"
          class="flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-semibold uppercase tracking-wider font-display transition-all"
          :class="route.path === item.path 
            ? 'bg-brand-neon/5 text-brand-neon border border-brand-neon/15' 
            : 'text-slate-400 hover:bg-slate-900/40 hover:text-white'"
          @click="closeMobileMenu"
        >
          <component :is="item.icon" class="w-4 h-4" />
          {{ item.name }}
        </router-link>
        
        <div class="pt-3 border-t border-dark-border flex items-center gap-2.5 px-4 py-2 text-slate-400">
          <span class="relative flex h-2 w-2">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span class="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span class="text-[10px] font-mono tracking-widest uppercase">Live Nodes OK</span>
        </div>
      </div>
    </div>
  </nav>
</template>
