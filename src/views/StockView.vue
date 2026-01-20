<template>
  <div class="page">
    <div class="page-actions">
      <router-link to="/" class="back-btn" aria-label="Powrót do listy spółek"
        >← Wróć do listy</router-link
      >
    </div>

    <h1>Spółka: {{ ticker }}</h1>

    <ChartControls
      v-model="activeTab"
      :tabs="tabs"
      :from-date="fromDate"
      :to-date="toDate"
      :today="today"
      @update:fromDate="fromDate = $event"
      @update:toDate="toDate = $event"
      @refresh="fetchChartData"
    />

    <div class="chart-wrapper">
      <div class="chart-container">
        <component v-if="hasData" :is="currentChart" v-bind="chartProps" />
        <p v-else>Ładowanie danych...</p>
      </div>

      <ChartHelpPanel :active-tab="activeTab" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import PriceChart from '../components/PriceChart.vue'
import ROIChart from '../components/HistogramChart.vue'
import VolatilityChart from '../components/LineChart.vue'
import RSIChart from '../components/RSIChart.vue'
import MACDChart from '../components/MACDChart.vue'
import PredictionsChart from '../components/PredictionsChart.vue'
import ChartControls from '../components/ChartControls.vue'
import ChartHelpPanel from '../components/ChartHelpPanel.vue'

const props = defineProps({ ticker: String })

const tabs = [
  { key: 'price', label: 'Cena + SMA', component: PriceChart },
  { key: 'returns', label: 'Zwroty (ROI)', component: ROIChart },
  { key: 'volatility', label: 'Zmienność', component: VolatilityChart },
  { key: 'rsi', label: 'RSI', component: RSIChart },
  { key: 'macd', label: 'MACD', component: MACDChart },
  { key: 'predictions', label: 'Predykcje', component: PredictionsChart },
]

const activeTab = ref('price')
const fromDate = ref('')
const toDate = ref('')
const today = ref('')

// dane wykresów
const chartData = ref({
  labels: [],
  close: [],
  sma20: [],
  sma50: [],
  sma200: [],
  roi: [],
  volatility: [],
  rsi: [],
  macd: [],
  macdSignal: [],
  macdHist: [],
  macdCross: [],
  predictions: [],
})

// aktualny komponent wykresu
const currentChart = computed(() => {
  const tab = tabs.find((t) => t.key === activeTab.value)
  return tab ? tab.component : null
})

// propsy do komponentów
const chartProps = computed(() => {
  switch (activeTab.value) {
    case 'price':
      return {
        labels: chartData.value.labels,
        closeData: chartData.value.close,
        sma20Data: chartData.value.sma20,
        sma50Data: chartData.value.sma50,
        sma200Data: chartData.value.sma200,
      }
    case 'returns':
      return {
        values: chartData.value.roi.filter((v) => v !== null && !isNaN(v)),
      }
    case 'volatility':
      return {
        labels: chartData.value.labels,
        datasets: [
          {
            label: 'Zmienność 20-dniowa',
            data: chartData.value.volatility,
            borderColor: 'blue',
            tension: 0.2,
            pointRadius: 0,
          },
        ],
      }
    case 'rsi':
      return {
        labels: chartData.value.labels,
        closeData: chartData.value.close,
        rsiData: chartData.value.rsi,
      }
    case 'macd':
      return {
        labels: chartData.value.labels,
        closeData: chartData.value.close,
        macdData: chartData.value.macd,
        macdSignalData: chartData.value.macdSignal,
        macdHistData: chartData.value.macdHist,
        macdCrossData: chartData.value.macdCross,
      }
    case 'predictions':
      return {
        labels: chartData.value.labels,
        closeData: chartData.value.predictions.map((d) => d.close_real),
        d1LSTM: chartData.value.predictions.map((d) => d.d1_pred_lstm),
        d1GRU: chartData.value.predictions.map((d) => d.d1_pred_gru),
        future14dLSTM: chartData.value.predictions.map((d) => d.future_14d_lstm),
        future14dGRU: chartData.value.predictions.map((d) => d.future_14d_gru),
        fromDate: fromDate.value,
        toDate: toDate.value,
      }
    default:
      return {}
  }
})

// fetch danych
const fetchChartData = async () => {
  if (!activeTab.value) return

  const params = new URLSearchParams()
  params.append('view', activeTab.value)
  if (fromDate.value) params.append('from', fromDate.value)
  if (activeTab.value !== 'predictions' && toDate.value) params.append('to', toDate.value)

  const tickerLower = props.ticker.toLowerCase()
  const url = `http://127.0.0.1:8000/${tickerLower}/timeseries?${params.toString()}`

  const res = await fetch(url)
  const data = await res.json()

  chartData.value.labels = data.map((d) => d.Date || d.date)

  if (activeTab.value === 'price') {
    chartData.value.close = data.map((d) => d.Close)
    chartData.value.sma20 = data.map((d) => d.SMA20)
    chartData.value.sma50 = data.map((d) => d.SMA50)
    chartData.value.sma200 = data.map((d) => d.SMA200)
  } else if (activeTab.value === 'returns') {
    chartData.value.roi = data.map((d) => d.ROI)
  } else if (activeTab.value === 'volatility') {
    chartData.value.volatility = data.map((d) => d.Volatility20)
  } else if (activeTab.value === 'rsi') {
    chartData.value.close = data.map((d) => d.Close)
    chartData.value.rsi = data.map((d) => d.RSI14)
  } else if (activeTab.value === 'macd') {
    chartData.value.close = data.map((d) => d.Close)
    chartData.value.macd = data.map((d) => d.MACD)
    chartData.value.macdSignal = data.map((d) => d.MACD_signal)
    chartData.value.macdHist = data.map((d) => d.MACD_hist)
    chartData.value.macdCross = data.map((d) => d.MACD_cross)
  } else if (activeTab.value === 'predictions') {
    chartData.value.predictions = data
    if (data.length) {
      const lastDate = data[data.length - 1].date || data[data.length - 1].Date
      toDate.value = lastDate
    }
  }
}

watch(activeTab, fetchChartData)

onMounted(() => {
  const now = new Date()
  today.value = now.toISOString().slice(0, 10)
  const lastYear = now.getFullYear() - 1
  fromDate.value = `${lastYear}-01-01`
  toDate.value = today.value

  fetchChartData()
})

const hasData = computed(() => {
  if (activeTab.value === 'returns') return chartData.value.roi.length > 0
  return chartData.value.labels.length > 0
})
</script>

<style scoped>
.tabs {
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
}
.tabs button.active {
  font-weight: bold;
  text-decoration: underline;
}
.controls {
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
}
.chart-wrapper {
  position: relative;
}

.chart-container {
  width: 100%;
  min-height: 520px;
  position: relative;
}

.page {
  max-width: 1400px;
  margin: 0 auto;
  padding: 1.5rem;
}

.page-actions {
  display: flex;
  justify-content: flex-start;
  margin-bottom: 0.5rem;
}

.back-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.35rem 0.6rem;
  border-radius: 8px;
  border: 1px solid #e6e6e6;
  background: #fff;
  color: #111;
  text-decoration: none;
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.03);
  transition:
    background 0.12s,
    transform 0.06s;
}

.back-btn:hover {
  background: #f5f7fa;
  transform: translateY(-1px);
}
</style>
