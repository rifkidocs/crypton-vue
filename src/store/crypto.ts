import { defineStore } from 'pinia';
import type { CoinData, MarketState } from '@/types/crypto';
import { getCoinsMarkets } from '@/services/cryptoApi';

export const useCryptoStore = defineStore('crypto', {
  state: (): MarketState => ({
    coins: [],
    watchlistIds: JSON.parse(localStorage.getItem('watchlist') || '[]'),
    isLoading: false,
    error: null,
  }),
  
  getters: {
    watchlistCoins(state): CoinData[] {
      return state.coins.filter(coin => state.watchlistIds.includes(coin.id));
    },
    isWatchlisted(state) {
      return (coinId: string): boolean => state.watchlistIds.includes(coinId);
    }
  },

  actions: {
    async fetchMarkets(force = false) {
      if (this.coins.length > 0 && !force) return;
      
      this.isLoading = true;
      this.error = null;
      try {
        const data = await getCoinsMarkets('usd', 50, 1);
        this.coins = data;
      } catch (err: any) {
        this.error = err.message || 'Terjadi kesalahan saat memuat data';
      } finally {
        this.isLoading = false;
      }
    },

    toggleWatchlist(coinId: string) {
      const index = this.watchlistIds.indexOf(coinId);
      if (index === -1) {
        this.watchlistIds.push(coinId);
      } else {
        this.watchlistIds.splice(index, 1);
      }
      localStorage.setItem('watchlist', JSON.stringify(this.watchlistIds));
    }
  }
});
