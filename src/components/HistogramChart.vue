<template>
  <div>
    <canvas ref="canvas"></canvas>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import Chart from 'chart.js/auto'

const canvas = ref(null)
let chart = null

const props = defineProps({
  values: {
    type: Array,
    default: () => [],
  },
  bins: {
    type: Number,
    default: 40,
  },
})

const renderHistogram = (values) => {
  if (!canvas.value || !values.length) return
  if (chart) chart.destroy()

  const bins = props.bins
  const min = Math.min(...values)
  const max = Math.max(...values)
  const binSize = (max - min) / bins

  const counts = Array(bins).fill(0)
  const xValues = []

  values.forEach((v) => {
    const idx = Math.min(bins - 1, Math.floor((v - min) / binSize))
    counts[idx]++
  })

  for (let i = 0; i < bins; i++) {
    const mid = min + i * binSize + binSize / 2
    xValues.push(mid)
  }

  chart = new Chart(canvas.value, {
    type: 'bar',
    data: {
      labels: xValues,
      datasets: [
        {
          label: 'Liczba dni',
          data: counts,
          backgroundColor: 'rgba(54, 162, 235, 0.6)',
          borderColor: 'black',
          borderWidth: 1,
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        title: { display: true, text: `Histogram dziennych zwrotów (%)` },
        tooltip: {
          callbacks: {
            label: (ctx) => `Liczba dni: ${ctx.raw}`,
          },
        },
      },
      scales: {
        x: {
          title: { display: true, text: 'Zwrot dzienny [%]' },
          type: 'linear',
          ticks: { maxTicksLimit: 10 },
        },
        y: { title: { display: true, text: 'Liczba dni' } },
      },
    },
  })
}

onMounted(() => renderHistogram(props.values))

watch(
  () => props.values,
  (v) => renderHistogram(v),
)
</script>

<style scoped>
canvas {
  height: 400px;
}
</style>
