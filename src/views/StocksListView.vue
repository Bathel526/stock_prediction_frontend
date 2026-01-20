<template>
  <div class="page">
    <h1>Wybierz spółkę</h1>

    <TickerGroups @select="onSelectTicker" />
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import TickerGroups from '../components/TickerGroups.vue'

const router = useRouter()

function onSelectTicker(ticker) {
  if (!ticker) return
  router.push(`/stock/${ticker}`)
}
</script>

<style scoped>
.page {
  max-width: 780px;
  margin: 2rem auto;
  padding: 0 1rem;
}
.page h1 {
  text-align: center;
  font-size: 1.6rem;
  margin-bottom: 1.25rem;
  font-weight: 700;
}

.fallback {
  margin-top: 1rem;
  list-style: none;
  padding: 0;
  display: flex;
  gap: 0.75rem;
  justify-content: center;
  flex-wrap: wrap;
}
.fallback li {
  padding: 0.25rem 0.5rem;
  border: 1px solid #eee;
  border-radius: 4px;
}
</style>
