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
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <header class="mb-10 text-left">
      <div class="flex items-center gap-2 text-indigo-400 font-bold text-xs uppercase tracking-widest mb-3">
        <Star class="w-3.5 h-3.5" fill="currentColor" />
        Watchlist Personal
      </div>
      <h1 class="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
        Daftar <span class="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">Pantauan Anda</span>
      </h1>
      <p class="text-slate-400 text-sm mt-2 max-w-2xl">
        Koin-koin pilihan yang Anda simpan untuk memantau perubahan harga secara cepat.
      </p>
    </header>

    <main>
      <!-- Loading State -->
      <div v-if="cryptoStore.isLoading && cryptoStore.watchlistCoins.length === 0" class="flex flex-col items-center justify-center py-20">
        <div class="animate-spin rounded-full h-10 w-10 border-t-2 border-indigo-500 mb-4"></div>
        <p class="text-slate-400 text-sm">Sedang memuat data watchlist...</p>
      </div>

      <div v-else>
        <!-- Empty Watchlist State -->
        <div 
          v-if="cryptoStore.watchlistCoins.length === 0" 
          class="flex flex-col items-center justify-center py-20 text-center rounded-2xl border border-slate-900 border-dashed bg-slate-900/5/10"
        >
          <div class="p-4 bg-slate-900 border border-slate-800 rounded-full text-slate-500 mb-4">
            <Star class="w-8 h-8" />
          </div>
          <h3 class="text-lg font-bold text-white mb-2">Watchlist Kosong</h3>
          <p class="text-slate-500 text-sm max-w-sm mb-6">
            Anda belum menambahkan koin apa pun ke daftar pantauan. Jelajahi koin di dashboard lalu ketuk tombol bintang.
          </p>
          <router-link 
            to="/" 
            class="px-5 py-2.5 bg-indigo-500 hover:bg-indigo-600 rounded-xl font-bold text-sm text-white shadow-lg shadow-indigo-500/25 transition-all"
          >
            Kembali ke Dashboard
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
