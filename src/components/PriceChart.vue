<template>
  <div>
    <canvas ref="chartCanvas"></canvas>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import Chart from 'chart.js/auto'

const chartCanvas = ref(null)
let chartInstance = null

const props = defineProps({
  labels: {
    type: Array,
    default: () => [],
  },
  closeData: {
    type: Array,
    default: () => [],
  },
  sma20Data: {
    type: Array,
    default: () => [],
  },
  sma50Data: {
    type: Array,
    default: () => [],
  },
  sma200Data: {
    type: Array,
    default: () => [],
  },
})

const renderChart = () => {
  if (!chartCanvas.value) return
  if (chartInstance) chartInstance.destroy()

  chartInstance = new Chart(chartCanvas.value, {
    type: 'line',
    data: {
      labels: props.labels,
      datasets: [
        { label: 'Cena zamknięcia', data: props.closeData, borderColor: 'black', tension: 0.2 },
        { label: 'SMA20', data: props.sma20Data, borderColor: 'red', tension: 0.2 },
        { label: 'SMA50', data: props.sma50Data, borderColor: 'blue', tension: 0.2 },
        { label: 'SMA200', data: props.sma200Data, borderColor: 'green', tension: 0.2 },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: { position: 'top' },
        tooltip: { mode: 'index', intersect: false },
      },
      scales: {
        x: {
          title: { display: true, text: 'Data' },
          ticks: { maxRotation: 45, minRotation: 0 },
        },
        y: { title: { display: true, text: 'Cena [PLN]' } },
      },
    },
  })
}

onMounted(renderChart)
watch(
  () => [props.labels, props.closeData, props.sma20Data, props.sma50Data, props.sma200Data],
  renderChart,
)
</script>

<style scoped>
canvas {
  max-width: 100%;
  height: 400px;
}
</style>
