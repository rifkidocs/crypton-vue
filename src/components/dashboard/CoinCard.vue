<script setup lang="ts">
import { computed } from 'vue';
import { Star } from 'lucide-vue-next';
import type { CoinData } from '@/types/crypto';
import { useCryptoStore } from '@/store/crypto';

const props = defineProps<{
  coin: CoinData;
}>();

const cryptoStore = useCryptoStore();
const isPositive = computed(() => props.coin.price_change_percentage_24h >= 0);
const favorited = computed(() => cryptoStore.isWatchlisted(props.coin.id));

const toggleWatchlist = (e: Event) => {
  e.preventDefault();
  e.stopPropagation();
  cryptoStore.toggleWatchlist(props.coin.id);
};
</script>

<template>
  <router-link 
    :to="`/coin/${coin.id}`"
    class="block group p-5 rounded-2xl border border-slate-900 bg-slate-900/20 hover:bg-slate-900/40 backdrop-blur-sm transition-all duration-300 hover:border-slate-800 hover:shadow-xl hover:shadow-indigo-500/[0.02]"
  >
    <div class="flex justify-between items-start mb-4">
      <div class="flex items-center gap-3">
        <img :src="coin.image" :alt="coin.name" class="w-10 h-10 rounded-full" loading="lazy" />
        <div>
          <h3 class="font-bold text-white group-hover:text-indigo-400 transition-colors leading-tight">
            {{ coin.name }}
          </h3>
          <span class="text-xs uppercase text-slate-500 font-semibold tracking-wider">{{ coin.symbol }}</span>
        </div>
      </div>
      
      <!-- Watchlist Toggle Button -->
      <button 
        @click="toggleWatchlist"
        class="p-2 rounded-xl border border-slate-800 bg-slate-950/40 hover:bg-slate-900 transition-all duration-200"
        :class="favorited ? 'text-amber-400 border-amber-500/20 bg-amber-500/[0.02]' : 'text-slate-500 hover:text-slate-300'"
      >
        <Star class="w-4 h-4" :fill="favorited ? 'currentColor' : 'none'" />
      </button>
    </div>

    <!-- Current Price and Change -->
    <div class="flex justify-between items-end mt-6">
      <div>
        <p class="text-xs text-slate-500 font-medium mb-1">Price (USD)</p>
        <p class="font-mono text-lg font-bold text-white tracking-tight">
          ${{ coin.current_price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 6 }) }}
        </p>
      </div>
      <div class="text-right">
        <span 
          class="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold"
          :class="isPositive ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/10' : 'bg-rose-500/10 text-rose-400 border border-rose-500/10'"
        >
          {{ isPositive ? '▲' : '▼' }} {{ Math.abs(coin.price_change_percentage_24h).toFixed(2) }}%
        </span>
      </div>
    </div>
  </router-link>
</template>
