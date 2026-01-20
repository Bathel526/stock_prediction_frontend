<template>
  <div>
    <canvas ref="canvas"></canvas>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import Chart from 'chart.js/auto'

const canvas = ref(null)
let chart = null

const props = defineProps({
  labels: { type: Array, default: () => [] },
  closeData: { type: Array, default: () => [] },
  d1LSTM: { type: Array, default: () => [] },
  d1GRU: { type: Array, default: () => [] },
  future14dLSTM: { type: Array, default: () => [] },
  future14dGRU: { type: Array, default: () => [] },
})

const renderChart = () => {
  if (!canvas.value) return
  if (chart) chart.destroy()

  const datasets = [
    {
      label: 'Cena zamknięcia',
      data: props.closeData,
      borderColor: 'black',
      borderWidth: 2,
      spanGaps: false,
    },
    {
      label: 'LSTM D+1',
      data: props.d1LSTM,
      borderColor: 'blue',
      borderDash: [5, 5],
      spanGaps: false,
    },
    {
      label: 'GRU D+1',
      data: props.d1GRU,
      borderColor: 'green',
      borderDash: [5, 5],
      spanGaps: false,
    },
    {
      label: 'LSTM future 14d',
      data: props.future14dLSTM,
      borderColor: 'red',
      borderDash: [2, 2],
      spanGaps: false,
    },
    {
      label: 'GRU future 14d',
      data: props.future14dGRU,
      borderColor: 'orange',
      borderDash: [2, 2],
      spanGaps: false,
    },
  ]

  chart = new Chart(canvas.value, {
    type: 'line',
    data: { labels: props.labels, datasets },
    options: {
      responsive: true,
      interaction: { mode: 'index', intersect: false },
      plugins: { legend: { position: 'top' } },
      scales: {
        x: { title: { display: true, text: 'Data' } },
        y: { title: { display: true, text: 'Cena [PLN]' } },
      },
    },
  })
}

onMounted(renderChart)
watch(
  [
    () => props.labels,
    () => props.closeData,
    () => props.d1LSTM,
    () => props.d1GRU,
    () => props.future14dLSTM,
    () => props.future14dGRU,
  ],
  renderChart,
)
</script>
