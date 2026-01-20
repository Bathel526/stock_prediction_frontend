<template>
  <div class="rsi-wrapper">
    <canvas ref="priceCanvas"></canvas>
    <canvas ref="rsiCanvas"></canvas>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import Chart from 'chart.js/auto'

const props = defineProps({
  labels: { type: Array, default: () => [] },
  closeData: { type: Array, default: () => [] },
  rsiData: { type: Array, default: () => [] },
})

const priceCanvas = ref(null)
const rsiCanvas = ref(null)

let priceChart = null
let rsiChart = null

const renderCharts = () => {
  if (!priceCanvas.value || !rsiCanvas.value) return

  if (priceChart) priceChart.destroy()
  if (rsiChart) rsiChart.destroy()

  priceChart = new Chart(priceCanvas.value, {
    type: 'line',
    data: {
      labels: props.labels,
      datasets: [
        {
          label: 'Cena zamknięcia',
          data: props.closeData,
          borderColor: 'black',
          tension: 0.2,
          pointRadius: 4,
          pointBackgroundColor: 'white',
          pointBorderColor: 'black',
          pointBorderWidth: 2,
          pointHoverRadius: 6,
          pointHoverBackgroundColor: 'black',
          pointHoverBorderColor: '#fff',
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: true },
        tooltip: {
          mode: 'index',
          intersect: false,
        },
      },
      interaction: { mode: 'index', intersect: false },
      scales: {
        x: { display: false },
        y: { title: { display: true, text: 'Cena (PLN)' } },
      },
    },
  })

  rsiChart = new Chart(rsiCanvas.value, {
    type: 'line',
    data: {
      labels: props.labels,
      datasets: [
        {
          label: 'RSI (14)',
          data: props.rsiData,
          borderColor: 'blue',
          tension: 0.2,
          pointRadius: 4,
          pointBackgroundColor: 'white',
          pointBorderColor: 'blue',
          pointBorderWidth: 2,
          pointHoverRadius: 6,
          pointHoverBackgroundColor: 'blue',
          pointHoverBorderColor: '#fff',
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: true },
        tooltip: {
          mode: 'index',
          intersect: false,
        },
      },
      interaction: { mode: 'index', intersect: false },
      scales: {
        x: { title: { display: true, text: 'Data' } },
        y: { min: 0, max: 100, title: { display: true, text: 'RSI' } },
      },
      hover: { mode: 'nearest', intersect: true },
    },
    plugins: [
      {
        id: 'rsiLevels',
        afterDraw: (chart) => {
          const { ctx, scales } = chart
          const y = scales.y
          const x = scales.x

          const drawLine = (value, color) => {
            ctx.save()
            ctx.strokeStyle = color
            ctx.setLineDash([5, 5])
            ctx.beginPath()
            ctx.moveTo(x.left, y.getPixelForValue(value))
            ctx.lineTo(x.right, y.getPixelForValue(value))
            ctx.stroke()
            ctx.restore()
          }

          drawLine(70, 'red')
          drawLine(30, 'green')
        },
      },
    ],
  })
}

onMounted(renderCharts)
watch(() => [props.labels, props.closeData, props.rsiData], renderCharts, { deep: true })
</script>

<style scoped>
.rsi-wrapper {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

canvas {
  width: 100%;
  height: 250px;
}
</style>
