<script setup lang="ts">
import { Star } from 'lucide-vue-next';
import type { CoinData } from '@/types/crypto';
import { useCryptoStore } from '@/store/crypto';

defineProps<{
  coins: CoinData[];
}>();

const cryptoStore = useCryptoStore();

const formatVolume = (value: number) => {
  if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`;
  if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`;
  return `$${value.toLocaleString()}`;
};
</script>

<template>
  <div class="overflow-x-auto rounded-2xl border border-dark-border bg-slate-950/20 backdrop-blur-xl">
    <table class="w-full text-left border-collapse min-w-[700px]">
      <thead>
        <tr class="border-b border-dark-border text-[10px] font-bold text-slate-500 uppercase tracking-[0.18em] bg-[#0a0b10]/60">
          <th class="py-4.5 px-6 text-center w-12 font-mono">#</th>
          <th class="py-4.5 px-6">Asset</th>
          <th class="py-4.5 px-6 text-right">Price</th>
          <th class="py-4.5 px-6 text-right">24h Change</th>
          <th class="py-4.5 px-6 text-right hidden md:table-cell">24h Range</th>
          <th class="py-4.5 px-6 text-right hidden lg:table-cell">Market Cap</th>
          <th class="py-4.5 px-6 text-right hidden sm:table-cell">Volume (24h)</th>
          <th class="py-4.5 px-6 text-center w-20">Watch</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-dark-border/40 text-sm font-medium">
        <tr 
          v-for="coin in coins" 
          :key="coin.id"
          class="hover:bg-[#0c0d15]/40 transition-colors duration-200 group cursor-pointer"
          @click="$router.push(`/coin/${coin.id}`)"
        >
          <!-- Rank -->
          <td class="py-4.5 px-6 text-center text-slate-500 font-mono text-xs">
            {{ coin.market_cap_rank }}
          </td>

          <!-- Name -->
          <td class="py-4.5 px-6">
            <div class="flex items-center gap-3">
              <img :src="coin.image" :alt="coin.name" class="w-8 h-8 rounded-lg bg-slate-900 p-0.5 border border-dark-border/60" loading="lazy" />
              <div class="text-left">
                <span class="text-white group-hover:text-brand-neon transition-colors font-bold block leading-none mb-1">
                  {{ coin.name }}
                </span>
                <span class="text-[10px] uppercase text-slate-500 font-bold font-mono tracking-wider">
                  {{ coin.symbol }}
                </span>
              </div>
            </div>
          </td>

          <!-- Price -->
          <td class="py-4.5 px-6 text-right font-mono text-white font-bold tracking-tight">
            ${{ coin.current_price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 6 }) }}
          </td>

          <!-- 24h Change -->
          <td class="py-4.5 px-6 text-right font-semibold font-mono text-xs">
            <span 
              :class="coin.price_change_percentage_24h >= 0 ? 'text-emerald-400' : 'text-rose-400'"
              class="inline-flex items-center gap-1 bg-slate-950/20 border border-slate-900 px-2 py-0.5 rounded-md"
            >
              {{ coin.price_change_percentage_24h >= 0 ? '▲' : '▼' }} 
              {{ Math.abs(coin.price_change_percentage_24h).toFixed(2) }}%
            </span>
          </td>

          <!-- High/Low -->
          <td class="py-4.5 px-6 text-right text-slate-400 font-mono text-xs hidden md:table-cell">
            <div class="flex flex-col items-end gap-0.5">
              <span class="text-emerald-500/80">${{ coin.high_24h.toLocaleString() }}</span>
              <span class="text-rose-500/80">${{ coin.low_24h.toLocaleString() }}</span>
            </div>
          </td>

          <!-- Market Cap -->
          <td class="py-4.5 px-6 text-right text-slate-400 font-mono text-xs hidden lg:table-cell">
            ${{ coin.market_cap.toLocaleString() }}
          </td>

          <!-- Volume -->
          <td class="py-4.5 px-6 text-right text-slate-400 font-mono text-xs hidden sm:table-cell">
            {{ formatVolume(coin.total_volume) }}
          </td>

          <!-- Watchlist Action -->
          <td class="py-4.5 px-6 text-center" @click.stop>
            <button 
              @click="cryptoStore.toggleWatchlist(coin.id)"
              class="p-2 rounded-lg border border-dark-border bg-slate-950/40 hover:bg-slate-950 hover:border-brand-neon/20 hover:text-brand-neon transition-all text-slate-500 cursor-pointer"
              :class="cryptoStore.isWatchlisted(coin.id) ? 'text-amber-400 border-amber-500/10 bg-amber-500/[0.02]' : ''"
            >
              <Star class="w-3.5 h-3.5" :fill="cryptoStore.isWatchlisted(coin.id) ? 'currentColor' : 'none'" />
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
