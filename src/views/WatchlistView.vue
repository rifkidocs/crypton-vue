<script setup lang="ts">
import { onMounted } from 'vue';
import { useCryptoStore } from '@/store/crypto';
import CoinCard from '@/components/dashboard/CoinCard.vue';
import { Star } from 'lucide-vue-next';

const cryptoStore = useCryptoStore();

onMounted(() => {
  cryptoStore.fetchMarkets();
});
</script>

<template>
  <div class="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-12">
    <!-- Header -->
    <header class="relative overflow-hidden p-8 md:p-12 rounded-3xl border border-dark-border bg-gradient-to-br from-slate-950/80 to-slate-950/20 backdrop-blur-xl">
      <div class="absolute top-0 right-0 w-[400px] h-[400px] bg-brand-neon/5 rounded-full blur-[100px] -mr-40 -mt-40 pointer-events-none"></div>
      
      <div class="relative z-10 text-left">
        <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-neon/5 border border-brand-neon/15 text-brand-neon font-mono text-[10px] uppercase tracking-[0.2em] mb-4">
          <Star class="w-3.5 h-3.5" fill="currentColor" />
          Watchlist
        </div>
        <h1 class="text-3xl md:text-5xl font-black text-white tracking-tight uppercase leading-none">
          Custom <span class="text-transparent bg-clip-text bg-gradient-to-r from-brand-neon to-emerald-400">Watchlists</span>
        </h1>
        <p class="text-slate-400 text-sm md:text-base mt-4 max-w-xl leading-relaxed">
          Monitor your curated selection of custom assets in one unified screen. Spot changes quickly and track trends.
        </p>
      </div>
    </header>

    <main>
      <!-- Loading State -->
      <div v-if="cryptoStore.isLoading && cryptoStore.watchlistCoins.length === 0" class="flex flex-col items-center justify-center py-20 border border-dark-border border-dashed rounded-3xl bg-slate-950/20">
        <div class="relative flex items-center justify-center mb-4">
          <div class="animate-spin rounded-full h-10 w-10 border-2 border-brand-neon/20 border-t-brand-neon"></div>
        </div>
        <p class="text-slate-500 text-xs font-mono uppercase tracking-widest">Querying watchlist state...</p>
      </div>

      <div v-else>
        <!-- Empty Watchlist State -->
        <div 
          v-if="cryptoStore.watchlistCoins.length === 0" 
          class="flex flex-col items-center justify-center py-20 text-center rounded-3xl border border-dark-border border-dashed bg-slate-950/20 max-w-xl mx-auto"
        >
          <div class="p-4 bg-slate-950 border border-dark-border rounded-2xl text-slate-600 mb-5">
            <Star class="w-8 h-8" />
          </div>
          <h3 class="text-lg font-bold text-white mb-2 uppercase tracking-wide">Watchlist is Empty</h3>
          <p class="text-slate-500 text-sm max-w-xs mb-8 leading-relaxed">
            You haven't saved any assets to your watchlist yet. Browse the market assets on your dashboard and hit the star button.
          </p>
          <router-link 
            to="/" 
            class="px-6 py-3 bg-brand-neon text-black hover:bg-white rounded-xl font-bold text-sm tracking-wide transition-all shadow-[0_0_20px_rgba(0,255,179,0.15)] hover:shadow-white/10"
          >
            Explore Markets
          </router-link>
        </div>

        <!-- Watchlist Grid -->
        <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <CoinCard 
            v-for="coin in cryptoStore.watchlistCoins" 
            :key="'watchlist-' + coin.id" 
            :coin="coin" 
          />
        </div>
      </div>
    </main>
  </div>
</template>
