<template>
  <div class="groups">
    <SearchBar :tickers="allTickers" @select="onSelect" />

    <div class="accordions">
      <TickerAccordion
        v-for="g in groups"
        :key="g.title"
        :title="g.title"
        :tickers="g.tickers"
        @select="onSelect"
      />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import SearchBar from './SearchBar.vue'
import TickerAccordion from './TickerAccordion.vue'

const emit = defineEmits(['select'])

const groups = [
  {
    title: 'WIG20',
    tickers: [
      { label: 'PKO Bank Polski (PKO)', code: 'PKO' },
      { label: 'PKN Orlen (PKN)', code: 'PKN' },
      { label: 'Santander Polska (SPL)', code: 'SPL' },
      { label: 'Dino Polska (DNP)', code: 'DNP' },
      { label: 'Bank Pekao (PEO)', code: 'PEO' },
      { label: 'Powszechny Zakład Ubezpieczeń (PZU)', code: 'PZU' },
      { label: 'LPP SA (LPP)', code: 'LPP' },
      { label: 'Allegro.eu (ALE)', code: 'ALE' },
      { label: 'mBank (MBK)', code: 'MBK' },
      { label: 'KGHM Polska Miedź (KGHM)', code: 'KGHM' },
      { label: 'CD Projekt (CDR)', code: 'CDR' },
      { label: 'PGE Polska (PGE)', code: 'PGE' },
      { label: 'Budimex (BDX)', code: 'BDX' },
      { label: 'ALIOR (ALR)', code: 'ALR' },
      { label: 'Orange Polska (OPL)', code: 'OPL' },
      { label: 'Pepco Group (PCO)', code: 'PCO' },
      { label: 'Cyfrowy Polsat (CPS)', code: 'CPS' },
      { label: 'KRUK Spólka Akcyjna (KRU)', code: 'KRU' },
      { label: 'Grupa Kęty (KTY)', code: 'KTY' },
      { label: 'Jastrzębska Spółka Węglowa (JSW)', code: 'JSW' },
    ],
  },
]

const allTickers = computed(() => {
  return groups.flatMap((g) => g.tickers.map((t) => ({ label: t.label, value: t.code })))
})

function onSelect(ticker) {
  emit('select', ticker)
}
</script>

<style scoped>
.groups {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 780px;
  margin: 0 auto;
  align-items: stretch;
  padding: 0 1rem;
}
.accordions {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.5rem;
}
</style>
