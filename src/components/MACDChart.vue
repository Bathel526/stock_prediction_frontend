<template>
  <div>
    <canvas ref="closeCanvas"></canvas>
    <canvas ref="macdCanvas" style="margin-top: 20px"></canvas>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import Chart from 'chart.js/auto'

const closeCanvas = ref(null)
const macdCanvas = ref(null)
let closeChart = null
let macdChart = null

const props = defineProps({
  labels: { type: Array, default: () => [] },
  closeData: { type: Array, default: () => [] },
  macdData: { type: Array, default: () => [] },
  macdSignalData: { type: Array, default: () => [] },
  macdHistData: { type: Array, default: () => [] },
  macdCrossData: { type: Array, default: () => [] },
})

const renderClose = () => {
  if (!closeCanvas.value) return
  if (closeChart) closeChart.destroy()

  closeChart = new Chart(closeCanvas.value, {
    type: 'line',
    data: {
      labels: props.labels,
      datasets: [
        {
          label: 'Cena zamknięcia',
          data: props.closeData,
          borderColor: 'black',
          tension: 0.2,
          spanGaps: false,
          pointRadius: 4,
          pointStyle: 'circle',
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
      interaction: {
        mode: 'nearest',
        intersect: true,
      },
      plugins: {
        legend: { position: 'top' },
        tooltip: {
          mode: 'nearest',
          intersect: true,
          callbacks: {
            label: (ctx) => {
              const v = ctx.raw
              return `Cena: ${typeof v === 'number' ? v.toFixed(2) : v}`
            },
          },
        },
      },
      hover: {
        mode: 'nearest',
        intersect: true,
      },
      scales: {
        x: { display: false },
        y: { title: { display: true, text: 'Cena [PLN]' } },
      },
    },
  })
}

const renderMACD = () => {
  if (!macdCanvas.value) return
  if (macdChart) macdChart.destroy()

  macdChart = new Chart(macdCanvas.value, {
    data: {
      labels: props.labels,
      datasets: [
        { label: 'Histogram', type: 'bar', data: props.macdHistData, backgroundColor: 'lightgray' },
        { label: 'MACD', type: 'line', data: props.macdData, borderColor: 'blue', tension: 0.2 },
        {
          label: 'MACD Sygnał',
          type: 'line',
          data: props.macdSignalData,
          borderColor: 'black',
          tension: 0.2,
        },
      ],
    },
    options: {
      responsive: true,
      plugins: { legend: { position: 'top' } },
      scales: {
        x: { title: { display: true, text: 'Data' } },
        y: { title: { display: true, text: 'MACD / Histogram' } },
      },
    },
    plugins: [
      {
        id: 'drawCross',
        afterDraw: (chart) => {
          if (!props.macdCrossData.length) return
          const ctx = chart.ctx
          const yScale = chart.scales.y
          const xScale = chart.scales.x

          ctx.save()
          ctx.fillStyle = 'red'
          props.macdCrossData.forEach((v, i) => {
            if (i > 0 && v !== props.macdCrossData[i - 1] && v !== 0) {
              const x = xScale.getPixelForValue(i)
              const y = yScale.getPixelForValue(props.macdData[i])
              ctx.beginPath()
              ctx.arc(x, y, 4, 0, 2 * Math.PI)
              ctx.fill()
            }
          })
          ctx.restore()
        },
      },
    ],
  })
}

onMounted(() => {
  renderClose()
  renderMACD()
})

watch(
  [
    () => props.labels,
    () => props.closeData,
    () => props.macdData,
    () => props.macdSignalData,
    () => props.macdHistData,
    () => props.macdCrossData,
  ],
  () => {
    renderClose()
    renderMACD()
  },
)
</script>

<style scoped>
canvas {
  max-width: 100%;
  height: 300px;
}
</style>
