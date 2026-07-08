import { ref, computed } from 'vue';
import { defineStore } from 'pinia';
import type { CoinData } from '@/types/crypto';
import { getCoinsMarkets } from '@/services/cryptoApi';

export const useCryptoStore = defineStore('crypto', () => {
  const coins = ref<CoinData[]>([]);
  const watchlistIds = ref<string[]>(JSON.parse(localStorage.getItem('watchlist') || '[]'));
  const isLoading = ref(false);
  const error = ref<string | null>(null);

  const watchlistCoins = computed(() => {
    return coins.value.filter(coin => watchlistIds.value.includes(coin.id));
  });

  const isWatchlisted = computed(() => {
    return (coinId: string): boolean => watchlistIds.value.includes(coinId);
  });

  const fetchMarkets = async (force = false) => {
    if (coins.value.length > 0 && !force) return;

    isLoading.value = true;
    error.value = null;
    try {
      const data = await getCoinsMarkets('usd', 50, 1);
      coins.value = data;
    } catch (err: any) {
      error.value = err.message || 'Terjadi kesalahan saat memuat data';
    } finally {
      isLoading.value = false;
    }
  };

  const toggleWatchlist = (coinId: string) => {
    const index = watchlistIds.value.indexOf(coinId);
    if (index === -1) {
      watchlistIds.value.push(coinId);
    } else {
      watchlistIds.value.splice(index, 1);
    }
    localStorage.setItem('watchlist', JSON.stringify(watchlistIds.value));
  };

  return {
    coins,
    watchlistIds,
    isLoading,
    error,
    watchlistCoins,
    isWatchlisted,
    fetchMarkets,
    toggleWatchlist
  };
});
