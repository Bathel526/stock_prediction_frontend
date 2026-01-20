<template>
  <div class="controls-wrapper">
    <div class="tabs">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        type="button"
        :class="{ active: modelValue === tab.key }"
        :aria-pressed="modelValue === tab.key"
        @click="$emit('update:modelValue', tab.key)"
      >
        {{ tab.label }}
      </button>
    </div>

    <div class="controls">
      <label>
        Od:
        <input type="date" v-model="localFrom" />
      </label>

      <label>
        Do:
        <input
          type="date"
          v-model="localTo"
          :disabled="modelValue === 'predictions'"
          :max="today"
        />
      </label>

      <button type="button" class="refresh-btn" @click="$emit('refresh')">
        <span class="refresh-label">Odśwież</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  modelValue: String,
  tabs: Array,
  fromDate: String,
  toDate: String,
  today: String,
})

const emit = defineEmits(['update:modelValue', 'update:fromDate', 'update:toDate', 'refresh'])

const localFrom = ref(props.fromDate)
const localTo = ref(props.toDate)

watch(localFrom, (v) => emit('update:fromDate', v))
watch(localTo, (v) => emit('update:toDate', v))

watch(
  () => props.fromDate,
  (v) => (localFrom.value = v),
)
watch(
  () => props.toDate,
  (v) => (localTo.value = v),
)
</script>

<style scoped>
:root {
  --btn-bg: #fff;
  --btn-border: #e6e6e6;
  --btn-hover: #f5f7fa;
  --accent: #0f62fe;
  --text: #111;
}

.controls-wrapper {
  margin-bottom: 1.5rem;
}

.tabs {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
}

.tabs button {
  background: var(--btn-bg);
  border: 1px solid var(--btn-border);
  padding: 0.45rem 0.75rem;
  border-radius: 8px;
  cursor: pointer;
  color: var(--text);
  transition:
    background 0.15s,
    transform 0.06s;
  font-weight: 500;
}

.tabs button:hover {
  background: var(--btn-hover);
  transform: translateY(-1px);
}

.tabs button:focus {
  outline: 3px solid rgba(15, 98, 254, 0.15);
  outline-offset: 2px;
}

.tabs button.active {
  background: linear-gradient(90deg, rgba(15, 98, 254, 0.12), rgba(15, 98, 254, 0.06));
  border-color: var(--accent);
  color: var(--accent);
  font-weight: 700;
  text-decoration: none;
}

.controls {
  display: flex;
  gap: 0.75rem;
  align-items: center;
  flex-wrap: wrap;
}

.controls label {
  display: flex;
  gap: 0.5rem;
  align-items: center;
  font-size: 0.95rem;
  color: #333;
}

.controls input[type='date'] {
  padding: 0.45rem 0.75rem;
  min-width: 160px;
  border-radius: 8px;
  border: 1px solid var(--btn-border);
  background: var(--btn-bg);
  color: var(--text);
  cursor: pointer;
  transition:
    background 0.12s,
    box-shadow 0.08s,
    transform 0.06s;
}

.controls input[type='date']:hover {
  background: var(--btn-hover);
  transform: translateY(-1px);
}

.controls input[type='date']:focus {
  outline: 3px solid rgba(15, 98, 254, 0.15);
  outline-offset: 2px;
  box-shadow: 0 6px 18px rgba(15, 98, 254, 0.06);
}

.controls input[type='date']:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  background: #f7f8fa;
  border-color: #e9ecef;
}

.controls button {
  background: var(--accent);
  color: white;
  border: none;
  padding: 0.45rem 0.8rem;
  border-radius: 8px;
  cursor: pointer;
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.04);
  transition:
    transform 0.06s,
    box-shadow 0.06s,
    opacity 0.12s;
}

.controls button:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 14px rgba(15, 98, 254, 0.12);
}

.controls button:active {
  transform: translateY(0);
}

.controls button:focus {
  outline: 3px solid rgba(15, 98, 254, 0.2);
  outline-offset: 2px;
}

.controls .refresh-btn {
  background: var(--btn-bg) !important;
  border: 1px solid var(--btn-border) !important;
  color: var(--text) !important;
  padding: 0.45rem 0.75rem !important;
  border-radius: 8px !important;
  font-weight: 500 !important;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  min-width: 86px !important;
  text-align: center !important;
  z-index: 10 !important;
}

.controls .refresh-btn .refresh-label {
  color: var(--text) !important;
  font-weight: 500 !important;
}

.controls .refresh-btn:hover {
  background: var(--btn-hover) !important;
  transform: translateY(-1px) !important;
}

.controls .refresh-btn:focus {
  outline: 3px solid rgba(15, 98, 254, 0.15) !important;
  outline-offset: 2px !important;
}
</style>
