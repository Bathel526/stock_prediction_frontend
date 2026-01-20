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
  labels: { type: Array, default: () => [] },
  datasets: { type: Array, default: () => [] },
})

const renderChart = () => {
  if (!chartCanvas.value) return
  if (chartInstance) chartInstance.destroy()

  const datasets = props.datasets.map((ds) => ({
    ...ds,
    pointRadius: 4,
    pointStyle: 'circle',
    pointBackgroundColor: 'white',
    pointBorderColor: ds.borderColor || 'black',
    pointBorderWidth: 2,
    pointHoverRadius: 6,
    pointHoverBackgroundColor: ds.borderColor || 'black',
    pointHoverBorderColor: '#fff',
    spanGaps: false,
  }))

  chartInstance = new Chart(chartCanvas.value, {
    type: 'line',
    data: {
      labels: props.labels,
      datasets,
    },
    options: {
      responsive: true,
      interaction: {
        mode: 'index',
        intersect: false,
      },
      plugins: {
        legend: { position: 'top' },
        tooltip: {
          mode: 'index',
          intersect: false,
          callbacks: {
            label: (ctx) => `${ctx.dataset.label}: ${ctx.raw}`,
          },
        },
      },
      scales: {
        x: { title: { display: true, text: 'Data' } },
        y: { title: { display: true, text: 'Wartość' } },
      },
      hover: {
        mode: 'nearest',
        intersect: true,
      },
    },
  })
}

onMounted(renderChart)
watch([() => props.labels, () => props.datasets], renderChart)
</script>

<style scoped>
canvas {
  max-width: 100%;
  height: 400px;
}
</style>
