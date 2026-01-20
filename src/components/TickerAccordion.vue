<template>
  <div class="accordion">
    <button class="header" @click="open = !open" :aria-expanded="open">
      {{ title }}
      <span class="chev">{{ open ? '▾' : '▸' }}</span>
    </button>

    <ul v-show="open" class="ticker-list">
      <li v-for="t in tickers" :key="t.code ?? t">
        <button class="ticker" @click="$emit('select', t.code ?? t)">{{ t.label ?? t }}</button>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const props = defineProps({
  title: { type: String, required: true },
  tickers: { type: Array, default: () => [] },
})
const open = ref(false)
</script>

<style scoped>
.accordion {
  border: 1px solid #eee;
  border-radius: 6px;
  overflow: hidden;
  margin-bottom: 0.75rem;
}
.header {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0.75rem;
  background: #fafafa;
  border: none;
  cursor: pointer;
  font-weight: 600;
}
.ticker-list {
  list-style: none;
  margin: 0;
  padding: 0.5rem;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
  gap: 0.25rem;
}
.ticker {
  width: 100%;
  text-align: left;
  border: 1px solid #eee;
  padding: 0.35rem 0.5rem;
  border-radius: 4px;
  background: #fff;
  cursor: pointer;
}
.ticker:hover {
  background: #f5f5f5;
}
.chev {
  opacity: 0.6;
}
</style>
