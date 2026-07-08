<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import { 
  ArrowLeft, 
  Star, 
  ExternalLink, 
  Globe,
  Github,
  AlertTriangle 
} from 'lucide-vue-next';
import { getCoinDetail } from '@/services/cryptoApi';
import type { CoinDetail } from '@/types/crypto';
import { useCryptoStore } from '@/store/crypto';
import CoinChart from '@/components/dashboard/CoinChart.vue';

const props = defineProps<{
  id: string;
}>();

const cryptoStore = useCryptoStore();
const coin = ref<CoinDetail | null>(null);
const isLoading = ref(true);
const error = ref<string | null>(null);

const favorited = computed(() => cryptoStore.watchlistIds.includes(props.id));

const toggleWatchlist = () => {
  cryptoStore.toggleWatchlist(props.id);
};

const fetchDetails = async () => {
  isLoading.value = true;
  error.value = null;
  try {
    const data = await getCoinDetail(props.id);
    coin.value = data;
  } catch (err: any) {
    error.value = err.message || 'Gagal memuat detail koin.';
  } finally {
    isLoading.value = false;
  }
};

watch(() => props.id, () => {
  fetchDetails();
}, { immediate: true });
</script>

<template>
  <div class="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
    <!-- Back button -->
    <div class="flex justify-start">
      <router-link 
        to="/"
        class="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-slate-500 hover:text-brand-neon transition-colors py-2"
      >
        <ArrowLeft class="w-4 h-4" />
        Return to index
      </router-link>
    </div>

    <!-- Loading State -->
    <div v-if="isLoading" class="flex flex-col items-center justify-center py-32 border border-dark-border border-dashed rounded-3xl bg-slate-950/20">
      <div class="relative flex items-center justify-center mb-4">
        <div class="animate-spin rounded-full h-10 w-10 border-2 border-brand-neon/20 border-t-brand-neon"></div>
      </div>
      <p class="text-slate-500 text-xs font-mono uppercase tracking-widest">Resolving contract data...</p>
    </div>

    <!-- Error State -->
    <div v-else-if="error || !coin" class="flex flex-col items-center justify-center py-20 text-center border border-dark-border rounded-3xl bg-slate-950/30">
      <div class="p-3.5 bg-rose-500/5 border border-rose-500/15 text-rose-400 rounded-2xl mb-4">
        <AlertTriangle class="w-8 h-8" />
      </div>
      <h3 class="text-lg font-bold text-white mb-2 uppercase tracking-wide">Retrieval Failed</h3>
      <p class="text-slate-400 text-sm max-w-md mb-6 leading-relaxed">{{ error }}</p>
      <button 
        @click="fetchDetails"
        class="px-6 py-3 bg-brand-neon text-black hover:bg-white rounded-xl font-bold text-sm tracking-wide transition-all shadow-[0_0_20px_rgba(0,255,179,0.15)] hover:shadow-white/10"
      >
        Retry Fetch
      </button>
    </div>

    <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-8 text-left">
      <!-- Main Content: Name & Price Stats, Chart -->
      <div class="lg:col-span-2 space-y-8">
        <!-- Coin Header Block -->
        <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 p-6 md:p-8 rounded-3xl border border-dark-border bg-slate-950/40 backdrop-blur-xl">
          <div class="flex items-center gap-4.5">
            <img :src="coin.image.large" :alt="coin.name" class="w-16 h-16 rounded-2xl bg-slate-900 p-1 border border-dark-border" />
            <div>
              <div class="flex items-center gap-2.5">
                <h1 class="text-2xl md:text-3.5xl font-black text-white tracking-tight uppercase leading-none">
                  {{ coin.name }}
                </h1>
                <span class="text-[10px] uppercase font-mono bg-brand-neon/5 text-brand-neon border border-brand-neon/20 px-2.5 py-1 rounded-md font-bold tracking-wider">
                  {{ coin.symbol }}
                </span>
              </div>
              <span class="text-xs font-mono font-bold text-slate-500 mt-2 block">MARKET CAPITAL RANK #{{ coin.market_cap_rank }}</span>
            </div>
          </div>

          <div class="flex items-center gap-3 w-full sm:w-auto">
            <!-- Add to Watchlist Button -->
            <button 
              @click="toggleWatchlist"
              class="flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-dark-border bg-slate-950 hover:bg-[#0c0d15] hover:border-brand-neon/20 transition-all font-semibold text-sm w-full sm:w-auto cursor-pointer"
              :class="favorited ? 'text-amber-400 border-amber-500/10 bg-amber-500/[0.02]' : 'text-slate-400 hover:text-slate-200'"
            >
              <Star class="w-4 h-4" :fill="favorited ? 'currentColor' : 'none'" />
              {{ favorited ? 'Watchlisted' : 'Add to Watchlist' }}
            </button>
          </div>
        </div>

        <!-- Coin Chart Component -->
        <CoinChart :coinId="coin.id" :coinName="coin.name" />

        <!-- Description -->
        <div class="p-6 md:p-8 rounded-3xl border border-dark-border bg-slate-950/40 backdrop-blur-xl">
          <h3 class="text-base font-bold text-slate-400 uppercase tracking-widest mb-6 pb-3 border-b border-dark-border">Asset Overview</h3>
          <div 
            v-if="coin.description?.en" 
            class="text-slate-300 text-sm leading-relaxed prose prose-invert max-w-none prose-p:mb-4 prose-a:text-brand-neon prose-a:no-underline hover:prose-a:underline"
            v-html="coin.description.en"
          ></div>
          <p v-else class="text-slate-500 text-sm italic">Description not available in current database.</p>
        </div>
      </div>

      <!-- Sidebar: Market Stats & Info Links -->
      <div class="space-y-8">
        <!-- Market Stats Card -->
        <div class="p-6 md:p-8 rounded-3xl border border-dark-border bg-slate-950/40 backdrop-blur-xl">
          <h3 class="text-base font-bold text-slate-400 uppercase tracking-widest mb-6 pb-3 border-b border-dark-border">Chain Statistics</h3>
          
          <div class="space-y-6">
            <div>
              <span class="text-[10px] text-slate-500 font-mono uppercase tracking-wider block mb-1">Index Price (USD)</span>
              <span class="font-mono text-3xl font-bold text-white tracking-tight">
                ${{ coin.market_data.current_price.usd.toLocaleString() }}
              </span>
            </div>

            <div class="grid grid-cols-2 gap-4 border-t border-dark-border/60 pt-4">
              <div>
                <span class="text-[10px] text-slate-500 font-mono uppercase tracking-wider block mb-1">24h High</span>
                <span class="font-mono text-sm font-bold text-emerald-400">
                  ${{ coin.market_data.high_24h.usd.toLocaleString() }}
                </span>
              </div>
              <div>
                <span class="text-[10px] text-slate-500 font-mono uppercase tracking-wider block mb-1">24h Low</span>
                <span class="font-mono text-sm font-bold text-rose-400">
                  ${{ coin.market_data.low_24h.usd.toLocaleString() }}
                </span>
              </div>
            </div>

            <div class="border-t border-dark-border/60 pt-4 space-y-3.5">
              <div class="flex justify-between items-center text-xs font-mono">
                <span class="text-slate-500 uppercase">Market Cap</span>
                <span class="text-slate-200 font-bold">${{ coin.market_data.market_cap.usd.toLocaleString() }}</span>
              </div>
              <div class="flex justify-between items-center text-xs font-mono">
                <span class="text-slate-500 uppercase">Volume (24h)</span>
                <span class="text-slate-200 font-bold">${{ coin.market_data.total_volume.usd.toLocaleString() }}</span>
              </div>
              <div class="flex justify-between items-center text-xs font-mono">
                <span class="text-slate-500 uppercase">Circulating Supply</span>
                <span class="text-slate-200 font-bold">
                  {{ coin.market_data.circulating_supply.toLocaleString() }} {{ coin.symbol.toUpperCase() }}
                </span>
              </div>
              <div v-if="coin.market_data.max_supply" class="flex justify-between items-center text-xs font-mono">
                <span class="text-slate-500 uppercase">Max Supply</span>
                <span class="text-slate-200 font-bold">
                  {{ coin.market_data.max_supply.toLocaleString() }} {{ coin.symbol.toUpperCase() }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Links Card -->
        <div class="p-6 md:p-8 rounded-3xl border border-dark-border bg-slate-950/40 backdrop-blur-xl">
          <h3 class="text-base font-bold text-slate-400 uppercase tracking-widest mb-6 pb-3 border-b border-dark-border">Explorer & Repository</h3>
          <div class="flex flex-col gap-3">
            <a 
              v-if="coin.links?.homepage?.[0]" 
              :href="coin.links.homepage[0]" 
              target="_blank" 
              class="flex items-center justify-between p-3.5 rounded-xl bg-slate-950/80 hover:bg-[#0a0b10] border border-dark-border hover:border-brand-neon/20 text-slate-300 hover:text-white transition-all text-xs font-mono uppercase tracking-wider font-bold"
            >
              <span class="flex items-center gap-2.5">
                <Globe class="w-4 h-4 text-brand-neon" />
                Website Resmi
              </span>
              <ExternalLink class="w-3.5 h-3.5 text-slate-500" />
            </a>

            <a 
              v-if="coin.links?.repos_url?.github?.[0]" 
              :href="coin.links.repos_url.github[0]" 
              target="_blank" 
              class="flex items-center justify-between p-3.5 rounded-xl bg-slate-950/80 hover:bg-[#0a0b10] border border-dark-border hover:border-brand-neon/20 text-slate-300 hover:text-white transition-all text-xs font-mono uppercase tracking-wider font-bold"
            >
              <span class="flex items-center gap-2.5">
                <Github class="w-4 h-4 text-slate-400" />
                Github Source
              </span>
              <ExternalLink class="w-3.5 h-3.5 text-slate-500" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style>
.prose a {
  color: #00ffb3 !important;
  text-decoration-line: none;
  font-weight: 600;
  transition: opacity 0.2s;
}
.prose a:hover {
  opacity: 0.8;
}
</style>
