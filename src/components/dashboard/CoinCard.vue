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
    class="block group p-6 rounded-2xl border border-dark-border bg-[#0a0b10]/40 hover:bg-[#0e101a]/70 hover:border-brand-neon/20 transition-all duration-300 hover:shadow-[0_12px_40px_rgba(0,255,179,0.015)] active:scale-[0.98]"
  >
    <div class="flex justify-between items-start mb-5">
      <div class="flex items-center gap-3.5">
        <div class="relative">
          <img :src="coin.image" :alt="coin.name" class="w-11 h-11 rounded-xl bg-slate-950 p-0.5 border border-dark-border group-hover:border-slate-800 transition-colors" loading="lazy" />
        </div>
        <div class="text-left">
          <h3 class="font-bold text-white group-hover:text-brand-neon transition-colors leading-tight">
            {{ coin.name }}
          </h3>
          <span class="text-[10px] uppercase text-slate-500 font-bold font-mono tracking-wider">{{ coin.symbol }}</span>
        </div>
      </div>
      
      <!-- Watchlist Toggle Button -->
      <button 
        @click="toggleWatchlist"
        class="p-2.5 rounded-xl border border-dark-border bg-slate-950/40 hover:bg-slate-950 text-slate-500 hover:text-brand-neon hover:border-brand-neon/20 transition-all duration-300 cursor-pointer"
        :class="favorited ? 'text-amber-400 border-amber-500/10 bg-amber-500/[0.02]' : ''"
      >
        <Star class="w-3.5 h-3.5" :fill="favorited ? 'currentColor' : 'none'" />
      </button>
    </div>

    <!-- Current Price and Change -->
    <div class="flex justify-between items-end mt-8 border-t border-dark-border/40 pt-4">
      <div class="text-left">
        <p class="text-[10px] text-slate-500 font-mono uppercase tracking-wider mb-1">Spot Price</p>
        <p class="font-mono text-base font-bold text-white tracking-tight">
          ${{ coin.current_price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 6 }) }}
        </p>
      </div>
      <div class="text-right">
        <span 
          class="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold font-mono"
          :class="isPositive ? 'bg-emerald-500/5 text-emerald-400 border border-emerald-500/10' : 'bg-rose-500/5 text-rose-400 border border-rose-500/10'"
        >
          {{ isPositive ? '+' : '' }}{{ coin.price_change_percentage_24h.toFixed(2) }}%
        </span>
      </div>
    </div>
  </router-link>
</template>
