<script setup lang="ts">
import { onMounted, computed } from 'vue';
import { useCryptoStore } from '@/store/crypto';
import { useDebouncedRef } from '@/composables/useDebounce';
import CryptoTable from '@/components/dashboard/CryptoTable.vue';
import CoinCard from '@/components/dashboard/CoinCard.vue';
import { 
  Search, 
  RefreshCw, 
  AlertTriangle 
} from 'lucide-vue-next';

const cryptoStore = useCryptoStore();
const { value: searchInput, debouncedValue: debouncedSearch } = useDebouncedRef('', 300);

onMounted(() => {
  cryptoStore.fetchMarkets();
});

const handleRefresh = () => {
  cryptoStore.fetchMarkets(true);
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
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <!-- Hero / Welcome Header -->
    <header class="mb-10 text-left">
      <div class="flex items-center gap-2 text-indigo-400 font-bold text-xs uppercase tracking-widest mb-3">
        <span class="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-ping"></span>
        Live Market Tracking
      </div>
      <h1 class="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
        Real-Time Crypto <span class="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">Analytics</span>
      </h1>
      <p class="text-slate-400 text-sm mt-2 max-w-2xl">
        Pantau harga cryptocurrency terpopuler secara langsung dengan data pasar terpercaya. Simpan koin favorit ke watchlist pribadi Anda.
      </p>
    </header>

    <!-- Top Gainers Cards Section -->
    <section v-if="!cryptoStore.isLoading && !cryptoStore.error && topGainers.length > 0" class="mb-10">
      <h2 class="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4 text-left">
        Top Gainers (24h)
      </h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <CoinCard 
          v-for="coin in topGainers" 
          :key="'gainer-' + coin.id" 
          :coin="coin" 
        />
      </div>
    </section>

    <!-- Control Bar (Search & Refresh) -->
    <div class="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center mb-6">
      <div class="relative flex-grow max-w-md">
        <span class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
          <Search class="h-4.5 w-4.5" />
        </span>
        <input
          v-model="searchInput"
          type="text"
          placeholder="Cari koin atau simbol..."
          class="w-full bg-slate-900/40 text-slate-200 border border-slate-900 rounded-2xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 backdrop-blur-sm transition-all placeholder:text-slate-500"
        />
      </div>

      <button
        @click="handleRefresh"
        :disabled="cryptoStore.isLoading"
        class="flex items-center justify-center gap-2 px-5 py-3 bg-slate-900/60 hover:bg-slate-900 border border-slate-800 rounded-2xl text-slate-300 font-semibold text-sm transition-all disabled:opacity-50"
      >
        <RefreshCw class="w-4 h-4" :class="cryptoStore.isLoading ? 'animate-spin' : ''" />
        Refresh Data
      </button>
    </div>

    <!-- Main Market Section -->
    <main>
      <!-- Loading State -->
      <div v-if="cryptoStore.isLoading && filteredCoins.length === 0" class="flex flex-col items-center justify-center py-20">
        <div class="animate-spin rounded-full h-10 w-10 border-t-2 border-indigo-500 mb-4"></div>
        <p class="text-slate-400 text-sm">Sedang memuat data pasar...</p>
      </div>

      <!-- Error State -->
      <div v-else-if="cryptoStore.error" class="flex flex-col items-center justify-center py-16 text-center">
        <div class="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-2xl mb-4">
          <AlertTriangle class="w-8 h-8" />
        </div>
        <h3 class="text-lg font-bold text-white mb-2">Gagal Memuat Data</h3>
        <p class="text-slate-400 text-sm max-w-md mb-6">{{ cryptoStore.error }}</p>
        <button 
          @click="handleRefresh"
          class="px-5 py-2.5 bg-indigo-500 hover:bg-indigo-600 rounded-xl font-bold text-sm text-white shadow-lg shadow-indigo-500/25 transition-all"
        >
          Coba Lagi
        </button>
      </div>

      <!-- Table View -->
      <div v-else>
        <div v-if="filteredCoins.length === 0" class="text-center py-16 text-slate-500">
          Tidak ada koin yang cocok dengan kata pencarian Anda.
        </div>
        <CryptoTable v-else :coins="filteredCoins" />
      </div>
    </main>
  </div>
</template>
