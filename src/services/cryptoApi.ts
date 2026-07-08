import axios from 'axios';

const cryptoApi = axios.create({
  baseURL: 'https://api.coingecko.com/api/v3',
  timeout: 10000,
  headers: {
    Accept: 'application/json',
  },
});

export const getCoinsMarkets = async (vsCurrency = 'usd', perPage = 50, page = 1) => {
  try {
    const response = await cryptoApi.get('/coins/markets', {
      params: {
        vs_currency: vsCurrency,
        order: 'market_cap_desc',
        per_page: perPage,
        page: page,
        sparkline: true,
        price_change_percentage: '24h',
      },
    });
    return response.data;
  } catch (error: any) {
    console.error('Error fetching market data:', error);
    throw new Error(error.response?.data?.error || 'Gagal memuat data pasar. Silakan coba beberapa saat lagi.');
  }
};

export const getCoinDetail = async (id: string) => {
  try {
    const response = await cryptoApi.get(`/coins/${id}`, {
      params: {
        localization: false,
        tickers: false,
        market_data: true,
        community_data: false,
        developer_data: false,
        sparkline: false,
      },
    });
    return response.data;
  } catch (error: any) {
    console.error(`Error fetching detail for coin ${id}:`, error);
    throw new Error(error.response?.data?.error || 'Gagal memuat detail koin.');
  }
};

export const getCoinChartData = async (id: string, days = 7) => {
  try {
    const response = await cryptoApi.get(`/coins/${id}/market_chart`, {
      params: {
        vs_currency: 'usd',
        days: days,
      },
    });
    return response.data.prices; // returns array of [timestamp, price]
  } catch (error: any) {
    console.error(`Error fetching chart data for coin ${id}:`, error);
    throw new Error(error.response?.data?.error || 'Gagal memuat grafik koin.');
  }
};
