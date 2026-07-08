<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useCryptoStore } from '@/store/crypto';
import { useDebouncedRef } from '@/composables/useDebounce';
import CryptoTable from '@/components/dashboard/CryptoTable.vue';
import CoinCard from '@/components/dashboard/CoinCard.vue';
import { 
  Search, 
  RefreshCw, 
  AlertTriangle,
  Flame,
  LineChart
} from 'lucide-vue-next';

const cryptoStore = useCryptoStore();
const { value: searchInput, debouncedValue: debouncedSearch } = useDebouncedRef('', 300);

const isRefreshing = ref(false);

onMounted(() => {
  cryptoStore.fetchMarkets();
});

const handleRefresh = async () => {
  isRefreshing.value = true;
  const minDelay = new Promise(resolve => setTimeout(resolve, 800));
  try {
    await Promise.all([cryptoStore.fetchMarkets(true), minDelay]);
  } finally {
    isRefreshing.value = false;
  }
};

// Filtered and sorted coins
const filteredCoins = computed(() => {
  if (!debouncedSearch.value.trim()) {
    return cryptoStore.coins;
  }
  const query = debouncedSearch.value.toLowerCase().trim();
  return cryptoStore.coins.filter(
    coin => coin.name.toLowerCase().includes(query) || coin.symbol.toLowerCase().includes(query)
  );
});

// Top 3 gainer coins for highlight stats
const topGainers = computed(() => {
  return [...cryptoStore.coins]
    .sort((a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h)
    .slice(0, 3);
});
</script>

<template>
  <div class="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-12">
    <!-- Hero / Welcome Header -->
    <header class="relative overflow-hidden p-8 md:p-12 rounded-3xl border border-dark-border bg-gradient-to-br from-slate-950/80 to-slate-950/20 backdrop-blur-xl">
      <div class="absolute top-0 right-0 w-[400px] h-[400px] bg-brand-neon/5 rounded-full blur-[100px] -mr-40 -mt-40 pointer-events-none"></div>
      
      <div class="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div class="max-w-3xl text-left">
          <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-neon/5 border border-brand-neon/15 text-brand-neon font-mono text-[10px] uppercase tracking-[0.2em] mb-4">
            <span class="w-1.5 h-1.5 rounded-full bg-brand-neon animate-ping"></span>
            Real-Time Socket Stream Active
          </div>
          <h1 class="text-3xl md:text-5xl font-black text-white tracking-tight uppercase leading-none">
            Tracking the <br class="hidden sm:inline" />
            <span class="text-transparent bg-clip-text bg-gradient-to-r from-brand-neon to-emerald-400">Decentralized Economy</span>
          </h1>
          <p class="text-slate-400 text-sm md:text-base mt-4 max-w-xl leading-relaxed">
            Monitor real-time spot prices, historical price charts, and build your decentralized asset watchlists on a modern high-performance tracking interface.
          </p>
        </div>

        <div class="flex items-center gap-4 bg-slate-950/80 border border-dark-border p-4 rounded-2xl md:max-w-xs w-full text-left">
          <div class="p-3 bg-brand-neon/5 border border-brand-neon/10 rounded-xl text-brand-neon">
            <LineChart class="w-6 h-6" />
          </div>
          <div>
            <div class="text-[10px] text-slate-500 font-mono uppercase tracking-wider">Total tracked assets</div>
            <div class="text-2xl font-black text-white font-mono mt-0.5">{{ cryptoStore.coins.length || '--' }}</div>
          </div>
        </div>
      </div>
    </header>

    <!-- Top Gainers Cards Section -->
    <section v-if="!cryptoStore.error && topGainers.length > 0" class="space-y-4 transition-all duration-300" :class="{ 'opacity-50 pointer-events-none': cryptoStore.isLoading }">
      <div class="flex items-center gap-2 border-b border-dark-border pb-3">
        <Flame class="w-4 h-4 text-brand-neon" />
        <h2 class="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 text-left">
          Top market performers (24h)
        </h2>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <CoinCard 
          v-for="coin in topGainers" 
          :key="'gainer-' + coin.id" 
          :coin="coin" 
        />
      </div>
    </section>

    <!-- Control Bar (Search & Refresh) -->
    <div class="flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center bg-slate-950/40 border border-dark-border/60 p-4 rounded-2xl">
      <div class="relative flex-grow max-w-md">
        <span class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
          <Search class="h-4.5 w-4.5" />
        </span>
        <input
          v-model="searchInput"
          type="text"
          placeholder="Search by token name or symbol..."
          class="w-full bg-[#030307] text-slate-200 border border-dark-border rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-brand-neon/40 focus:ring-1 focus:ring-brand-neon/20 transition-all placeholder:text-slate-600 font-medium"
        />
      </div>

      <button
        @click="handleRefresh"
        :disabled="isRefreshing || cryptoStore.isLoading"
        class="flex items-center justify-center gap-2 px-5 py-3 bg-[#08090f] hover:bg-[#0c0e18] border border-dark-border hover:border-brand-neon/20 rounded-xl text-slate-300 hover:text-brand-neon font-semibold text-sm transition-all duration-300 disabled:opacity-50 cursor-pointer"
      >
        <RefreshCw class="w-4 h-4" :class="isRefreshing || cryptoStore.isLoading ? 'animate-spin' : ''" />
        Refresh Data
      </button>
    </div>

    <!-- Main Market Section -->
    <main>
      <!-- Loading State -->
      <div v-if="cryptoStore.isLoading && filteredCoins.length === 0" class="flex flex-col items-center justify-center py-20 border border-dark-border border-dashed rounded-3xl bg-slate-950/20">
        <div class="relative flex items-center justify-center mb-4">
          <div class="animate-spin rounded-full h-10 w-10 border-2 border-brand-neon/20 border-t-brand-neon"></div>
        </div>
        <p class="text-slate-500 text-xs font-mono uppercase tracking-widest">Querying chain state...</p>
      </div>

      <!-- Error State -->
      <div v-else-if="cryptoStore.error" class="flex flex-col items-center justify-center py-16 text-center border border-dark-border rounded-3xl bg-slate-950/30">
        <div class="p-3.5 bg-rose-500/5 border border-rose-500/15 text-rose-400 rounded-2xl mb-4">
          <AlertTriangle class="w-8 h-8" />
        </div>
        <h3 class="text-lg font-bold text-white mb-2 uppercase tracking-wide">Query Error</h3>
        <p class="text-slate-400 text-sm max-w-md mb-6 leading-relaxed">{{ cryptoStore.error }}</p>
        <button 
          @click="handleRefresh"
          class="px-6 py-3 bg-brand-neon text-black hover:bg-white rounded-xl font-bold text-sm tracking-wide transition-all shadow-[0_0_20px_rgba(0,255,179,0.15)] hover:shadow-white/10"
        >
          Try Reloading
        </button>
      </div>

      <!-- Table View -->
      <div v-else class="relative transition-all duration-300">
        <!-- Sleek scanning line/progress bar at the top of the table card -->
        <div v-if="isRefreshing || cryptoStore.isLoading" class="absolute top-0 left-0 right-0 h-0.5 bg-brand-neon/10 overflow-hidden z-20 rounded-t-2xl">
          <div class="h-full bg-brand-neon w-1/3 rounded-full animate-scan"></div>
        </div>
        
        <div :class="{ 'opacity-50 pointer-events-none': isRefreshing || cryptoStore.isLoading }" class="transition-opacity duration-300">
          <div v-if="filteredCoins.length === 0" class="text-center py-20 text-slate-500 border border-dark-border border-dashed rounded-3xl">
            <p class="font-mono text-xs uppercase tracking-widest">No matching assets found</p>
          </div>
          <CryptoTable v-else :coins="filteredCoins" />
        </div>
      </div>
    </main>
  </div>
</template>
