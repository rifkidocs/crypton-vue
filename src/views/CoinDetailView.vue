<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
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

const favorited = computed(() => cryptoStore.isWatchlisted(props.id));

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

onMounted(() => {
  fetchDetails();
});
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <!-- Back button -->
    <div class="mb-6 flex justify-start">
      <router-link 
        to="/"
        class="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors py-2"
      >
        <ArrowLeft class="w-4 h-4" />
        Kembali ke Dashboard
      </router-link>
    </div>

    <!-- Loading State -->
    <div v-if="isLoading" class="flex flex-col items-center justify-center py-32">
      <div class="animate-spin rounded-full h-10 w-10 border-t-2 border-indigo-500 mb-4"></div>
      <p class="text-slate-400 text-sm">Sedang mengambil detail koin...</p>
    </div>

    <!-- Error State -->
    <div v-else-if="error || !coin" class="flex flex-col items-center justify-center py-20 text-center">
      <div class="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-2xl mb-4">
        <AlertTriangle class="w-8 h-8" />
      </div>
      <h3 class="text-lg font-bold text-white mb-2">Gagal Memuat Koin</h3>
      <p class="text-slate-400 text-sm max-w-md mb-6">{{ error }}</p>
      <button 
        @click="fetchDetails"
        class="px-5 py-2.5 bg-indigo-500 hover:bg-indigo-600 rounded-xl font-bold text-sm text-white shadow-lg shadow-indigo-500/25 transition-all"
      >
        Coba Lagi
      </button>
    </div>

    <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-8 text-left">
      <!-- Main Content: Name & Price Stats, Chart -->
      <div class="lg:col-span-2 space-y-8">
        <!-- Coin Header Block -->
        <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-6 rounded-2xl border border-slate-900 bg-slate-900/10 backdrop-blur-md">
          <div class="flex items-center gap-4">
            <img :src="coin.image.large" :alt="coin.name" class="w-14 h-14 rounded-full" />
            <div>
              <div class="flex items-center gap-2">
                <h1 class="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
                  {{ coin.name }}
                </h1>
                <span class="text-xs uppercase bg-slate-900 text-slate-400 border border-slate-800 px-2.5 py-1 rounded-lg font-bold tracking-wider">
                  {{ coin.symbol }}
                </span>
              </div>
              <span class="text-xs font-semibold text-slate-500 mt-1 block">Rank #{{ coin.market_cap_rank }}</span>
            </div>
          </div>

          <div class="flex items-center gap-3">
            <!-- Add to Watchlist Button -->
            <button 
              @click="toggleWatchlist"
              class="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-800 bg-slate-950/40 hover:bg-slate-900 transition-all font-semibold text-sm"
              :class="favorited ? 'text-amber-400 border-amber-500/20 bg-amber-500/[0.02]' : 'text-slate-400 hover:text-slate-200'"
            >
              <Star class="w-4.5 h-4.5" :fill="favorited ? 'currentColor' : 'none'" />
              {{ favorited ? 'Watchlisted' : 'Add Watchlist' }}
            </button>
          </div>
        </div>

        <!-- Coin Chart Component -->
        <CoinChart :coinId="coin.id" :coinName="coin.name" />

        <!-- Description -->
        <div class="p-6 rounded-2xl border border-slate-900 bg-slate-900/10 backdrop-blur-md">
          <h3 class="text-lg font-bold text-white mb-4">Mengenal {{ coin.name }}</h3>
          <div 
            v-if="coin.description?.en" 
            class="text-slate-400 text-sm leading-relaxed prose prose-invert max-w-none"
            v-html="coin.description.en"
          ></div>
          <p v-else class="text-slate-500 text-sm italic">Deskripsi tidak tersedia.</p>
        </div>
      </div>

      <!-- Sidebar: Market Stats & Info Links -->
      <div class="space-y-8">
        <!-- Market Stats Card -->
        <div class="p-6 rounded-2xl border border-slate-900 bg-slate-900/10 backdrop-blur-md">
          <h3 class="text-lg font-bold text-white mb-6">Market Statistics</h3>
          
          <div class="space-y-5">
            <div>
              <span class="text-xs text-slate-500 block mb-1">Current Price (USD)</span>
              <span class="font-mono text-2xl font-extrabold text-white">
                ${{ coin.market_data.current_price.usd.toLocaleString() }}
              </span>
            </div>

            <div class="grid grid-cols-2 gap-4 border-t border-slate-900/60 pt-4">
              <div>
                <span class="text-xs text-slate-500 block mb-1">24h High</span>
                <span class="font-mono text-sm font-semibold text-emerald-400">
                  ${{ coin.market_data.high_24h.usd.toLocaleString() }}
                </span>
              </div>
              <div>
                <span class="text-xs text-slate-500 block mb-1">24h Low</span>
                <span class="font-mono text-sm font-semibold text-rose-400">
                  ${{ coin.market_data.low_24h.usd.toLocaleString() }}
                </span>
              </div>
            </div>

            <div class="border-t border-slate-900/60 pt-4 space-y-3">
              <div class="flex justify-between text-sm">
                <span class="text-slate-500">Market Cap</span>
                <span class="font-mono text-slate-200">${{ coin.market_data.market_cap.usd.toLocaleString() }}</span>
              </div>
              <div class="flex justify-between text-sm">
                <span class="text-slate-500">Volume (24h)</span>
                <span class="font-mono text-slate-200">${{ coin.market_data.total_volume.usd.toLocaleString() }}</span>
              </div>
              <div class="flex justify-between text-sm">
                <span class="text-slate-500">Circulating Supply</span>
                <span class="font-mono text-slate-200">
                  {{ coin.market_data.circulating_supply.toLocaleString() }} {{ coin.symbol.toUpperCase() }}
                </span>
              </div>
              <div v-if="coin.market_data.max_supply" class="flex justify-between text-sm">
                <span class="text-slate-500">Max Supply</span>
                <span class="font-mono text-slate-200">
                  {{ coin.market_data.max_supply.toLocaleString() }} {{ coin.symbol.toUpperCase() }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Links Card -->
        <div class="p-6 rounded-2xl border border-slate-900 bg-slate-900/10 backdrop-blur-md">
          <h3 class="text-lg font-bold text-white mb-6">Official Links</h3>
          <div class="flex flex-col gap-3">
            <a 
              v-if="coin.links?.homepage?.[0]" 
              :href="coin.links.homepage[0]" 
              target="_blank" 
              class="flex items-center justify-between p-3 rounded-xl bg-slate-950/60 hover:bg-slate-900 border border-slate-900 hover:border-slate-800 text-slate-300 hover:text-white transition-all text-sm font-semibold"
            >
              <span class="flex items-center gap-2">
                <Globe class="w-4 h-4 text-indigo-400" />
                Website Resmi
              </span>
              <ExternalLink class="w-3.5 h-3.5" />
            </a>

            <a 
              v-if="coin.links?.repos_url?.github?.[0]" 
              :href="coin.links.repos_url.github[0]" 
              target="_blank" 
              class="flex items-center justify-between p-3 rounded-xl bg-slate-950/60 hover:bg-slate-900 border border-slate-900 hover:border-slate-800 text-slate-300 hover:text-white transition-all text-sm font-semibold"
            >
              <span class="flex items-center gap-2">
                <Github class="w-4 h-4 text-slate-400" />
                Source Code (GitHub)
              </span>
              <ExternalLink class="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style>
/* Remove standard format details link default styles inside prose for Coin Gecko details links */
.prose a {
  color: rgb(129, 140, 248); /* text-indigo-400 */
  transition: color 0.2s ease-in-out;
  font-weight: 600;
  text-decoration-line: underline;
  text-decoration-color: rgba(99, 102, 241, 0.3);
}
.prose a:hover {
  color: rgb(165, 180, 252); /* text-indigo-300 */
}
</style>
