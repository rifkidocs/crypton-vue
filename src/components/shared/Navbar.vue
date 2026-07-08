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
  <nav class="sticky top-0 z-50 border-b border-slate-900 bg-slate-950/80 backdrop-blur-md">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
        <div class="flex items-center">
          <router-link to="/" class="flex items-center gap-2" @click="closeMobileMenu">
            <div class="bg-gradient-to-tr from-indigo-500 to-pink-500 p-2 rounded-lg shadow-lg shadow-indigo-500/20">
              <TrendingUp class="w-5 h-5 text-white animate-pulse" />
            </div>
            <span class="font-extrabold text-lg tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              CryptoSphere
            </span>
          </router-link>
        </div>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex items-center gap-6">
          <router-link 
            v-for="item in navigationItems" 
            :key="item.path" 
            :to="item.path"
            class="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-200"
            :class="route.path === item.path 
              ? 'bg-slate-900 text-white border border-slate-800' 
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'"
          >
            <component :is="item.icon" class="w-4 h-4" />
            {{ item.name }}
          </router-link>
        </div>

        <!-- Mobile menu button -->
        <div class="md:hidden flex items-center">
          <button 
            @click="toggleMobileMenu"
            class="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-900 focus:outline-none"
          >
            <Menu v-if="!isMobileMenuOpen" class="h-6 w-6" />
            <X v-else class="h-6 w-6" />
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Menu -->
    <div v-show="isMobileMenuOpen" class="md:hidden border-t border-slate-900 bg-slate-950/95 backdrop-blur-lg">
      <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3">
        <router-link 
          v-for="item in navigationItems" 
          :key="item.path" 
          :to="item.path"
          class="flex items-center gap-3 px-3 py-3 rounded-md text-base font-medium transition-all"
          :class="route.path === item.path 
            ? 'bg-slate-900 text-white' 
            : 'text-slate-400 hover:bg-slate-900/50 hover:text-white'"
          @click="closeMobileMenu"
        >
          <component :is="item.icon" class="w-5 h-5" />
          {{ item.name }}
        </router-link>
      </div>
    </div>
  </nav>
</template>
