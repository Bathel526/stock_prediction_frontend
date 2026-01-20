<template>
  <div class="search" ref="root">
    <input
      v-model="query"
      @input="onInput"
      @keydown.enter.prevent="onEnter"
      placeholder="Szukaj po tickerze..."
      aria-label="Szukaj po tickerze"
    />

    <ul v-if="showList" class="suggestions">
      <li v-for="item in filtered" :key="item.value" @click="select(item)">{{ item.label }}</li>
      <li v-if="filtered.length === 0" class="no-results">Brak wyników</li>
    </ul>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  tickers: {
    type: Array,
    default: () => [],
  },
})
const emit = defineEmits(['select'])

const root = ref(null)
const query = ref('')
const showList = ref(false)

const items = computed(() =>
  props.tickers.map((t) => {
    if (typeof t === 'string') return { label: t, value: t }
    return {
      label: t.label ?? t.name ?? String(t.value ?? t.code ?? ''),
      value: t.value ?? t.code ?? t,
    }
  }),
)

const filtered = computed(() => {
  const q = query.value.trim().toUpperCase()
  if (!q) return items.value.slice(0, 10)
  return items.value.filter((i) => i.label.toUpperCase().includes(q)).slice(0, 10)
})

function onInput() {
  showList.value = true
}

function select(item) {
  query.value = item.label
  showList.value = false
  emit('select', item.value)
}

function onEnter() {
  if (filtered.value.length > 0) select(filtered.value[0])
}

function handleOutsideClick(e) {
  if (root.value && !root.value.contains(e.target)) {
    showList.value = false
  }
}

function handleKeydown(e) {
  if (e.key === 'Escape') showList.value = false
}

onMounted(() => {
  document.addEventListener('click', handleOutsideClick)
  document.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleOutsideClick)
  document.removeEventListener('keydown', handleKeydown)
})

watch(query, (v) => {
  if (!v) showList.value = false
})
</script>

<style scoped>
.search {
  position: relative;
  max-width: 420px;
  margin: 0 auto 1rem;
}

input {
  width: 100%;
  padding: 0.5rem 0.75rem;
  border-radius: 6px;
  border: 1px solid #ddd;
}

.suggestions {
  position: absolute;
  left: 0;
  right: 0;
  margin: 0.25rem 0 0;
  background: #fff;
  border: 1px solid #e6e6e6;
  border-radius: 6px;
  list-style: none;
  padding: 0.25rem 0;
  max-height: 220px;
  overflow: auto;
  z-index: 50;
}

.suggestions li {
  padding: 0.5rem 0.75rem;
  cursor: pointer;
}
.suggestions li:hover {
  background: #f5f5f5;
}
.no-results {
  padding: 0.5rem 0.75rem;
  color: #777;
}
</style>
