<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  Title, 
  Tooltip, 
  Filler
} from 'chart.js';
import type { ChartOptions } from 'chart.js';
import { Line } from 'vue-chartjs';
import { getCoinChartData } from '@/services/cryptoApi';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler
);

const props = defineProps<{
  coinId: string;
  coinName: string;
}>();

const chartDays = ref(7);
const isLoading = ref(false);
const error = ref<string | null>(null);

const rawPrices = ref<[number, number][]>([]);

const chartData = ref<{
  labels: string[];
  datasets: any[];
}>({
  labels: [],
  datasets: []
});

const chartOptions: ChartOptions<'line'> = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false
    },
    tooltip: {
      backgroundColor: '#0a0b10',
      borderColor: '#141722',
      borderWidth: 1,
      titleColor: '#64748b',
      bodyColor: '#f8fafc',
      bodyFont: {
        family: 'monospace'
      },
      callbacks: {
        label: function (context) {
          let label = context.dataset.label || '';
          if (label) {
            label += ': ';
          }
          if (context.parsed.y !== null) {
            label += new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(context.parsed.y);
          }
          return label;
        }
      }
    }
  },
  scales: {
    x: {
      grid: {
        display: false
      },
      ticks: {
        color: '#475569',
        font: {
          family: 'JetBrains Mono',
          size: 10
        },
        maxRotation: 0,
        autoSkip: true,
        maxTicksLimit: 8
      }
    },
    y: {
      grid: {
        color: 'rgba(20, 23, 34, 0.5)'
      },
      ticks: {
        color: '#475569',
        font: {
          family: 'JetBrains Mono',
          size: 10
        },
        callback: function (value) {
          return '$' + value.toLocaleString();
        }
      }
    }
  }
};

const loadChartData = async () => {
  isLoading.value = true;
  error.value = null;
  try {
    const data = await getCoinChartData(props.coinId, chartDays.value);
    rawPrices.value = data;
    
    const labels = data.map((pricePair: [number, number]) => {
      const date = new Date(pricePair[0]);
      if (chartDays.value === 1) {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      }
      return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
    });

    const prices = data.map((pricePair: [number, number]) => pricePair[1]);
    
    // Check if the price trend is positive
    const isUp = prices[prices.length - 1] >= prices[0];
    const color = isUp ? 'rgb(0, 255, 179)' : 'rgb(255, 56, 96)'; // brand-neon vs neon-coral
    const bgColor = isUp ? 'rgba(0, 255, 179, 0.03)' : 'rgba(255, 56, 96, 0.03)';

    chartData.value = {
      labels,
      datasets: [
        {
          label: props.coinName,
          data: prices,
          borderColor: color,
          backgroundColor: bgColor,
          borderWidth: 2,
          pointRadius: 0,
          pointHoverRadius: 6,
          pointHoverBackgroundColor: color,
          pointHoverBorderColor: '#fff',
          pointHoverBorderWidth: 2,
          fill: true,
          tension: 0.1
        }
      ]
    };
  } catch (err: any) {
    error.value = err.message || 'Gagal memuat grafik harga';
  } finally {
    isLoading.value = false;
  }
};

onMounted(() => {
  loadChartData();
});

watch(chartDays, () => {
  loadChartData();
});
</script>

<template>
  <div class="rounded-3xl border border-dark-border bg-slate-950/40 p-6 md:p-8 backdrop-blur-xl">
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
      <div class="text-left">
        <h3 class="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Price Trend</h3>
        <p class="text-xs text-slate-400 mt-1">Market trajectory for {{ coinName }}</p>
      </div>

      <!-- Time range buttons -->
      <div class="flex bg-slate-950/80 p-1.5 rounded-xl border border-dark-border text-[10px] font-mono">
        <button 
          v-for="days in [1, 7, 30, 365]" 
          :key="days"
          @click="chartDays = days"
          class="px-3.5 py-2 rounded-lg font-bold transition-all duration-300 cursor-pointer uppercase"
          :class="chartDays === days 
            ? 'bg-brand-neon/10 text-brand-neon border border-brand-neon/15 shadow-[0_0_15px_rgba(0,255,179,0.03)]' 
            : 'text-slate-400 hover:text-slate-200'"
        >
          {{ days === 1 ? '24H' : days === 7 ? '7D' : days === 30 ? '30D' : '1Y' }}
        </button>
      </div>
    </div>

    <!-- Chart container -->
    <div class="h-80 relative flex items-center justify-center">
      <div v-if="isLoading" class="absolute inset-0 flex items-center justify-center bg-slate-950/20 rounded-xl backdrop-blur-[2px]">
        <div class="animate-spin rounded-full h-8 w-8 border-2 border-brand-neon/20 border-t-brand-neon"></div>
      </div>
      
      <div v-else-if="error" class="text-center p-6">
        <p class="text-rose-400 text-xs font-mono uppercase tracking-widest mb-2">Retrieval Error</p>
        <p class="text-slate-500 text-xs mb-4 leading-relaxed">{{ error }}</p>
        <button 
          @click="loadChartData"
          class="px-4 py-2.5 bg-brand-neon/5 text-brand-neon hover:bg-brand-neon/10 border border-brand-neon/15 text-xs rounded-xl transition-all font-bold cursor-pointer"
        >
          Retry Load
        </button>
      </div>

      <Line 
        v-else
        :data="chartData" 
        :options="chartOptions" 
      />
    </div>
  </div>
</template>
