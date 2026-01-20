<template>
  <aside class="help-panel" :class="{ open }">
    <button
      type="button"
      class="toggle"
      aria-label="Toggle help panel"
      :aria-expanded="open"
      @click="open = !open"
    >
      <span class="chev">‹</span>
    </button>

    <div class="content" v-if="open">
      <h3>Wyjaśnienie wykresu</h3>
      <div class="body">
        <template v-if="activeTab === 'price'">
          <p>
            Wykres cenowy przedstawia historyczne ceny zamknięcia wraz z prostymi średnimi
            kroczącymi (SMA20, SMA50, SMA200).
          </p>
          <p>SMA pomagają identyfikować trend i potencjalne punkty wsparcia/oporu.</p>
        </template>

        <template v-else-if="activeTab === 'returns'">
          <p>
            Wykres zwrotów (ROI) pokazuje procentowe zmiany między kolejnymi dniami — użyteczne do
            oceny krótkoterminowej zmienności zysków/strat.
          </p>
        </template>

        <template v-else-if="activeTab === 'volatility'">
          <p>
            Zmienność 20-dniowa mierzy, jak bardzo cena oscyluje w czasie — wyższa wartość oznacza
            większe wahania.
          </p>
        </template>

        <template v-else-if="activeTab === 'rsi'">
          <p>
            RSI (Relative Strength Index) to wskaźnik momentum, który pokazuje, czy akcja jest
            wykupiona (&gt;70) lub wyprzedana (&lt;30).
          </p>
        </template>

        <template v-else-if="activeTab === 'macd'">
          <p>
            MACD porównuje dwie wykładnicze średnie kroczące — kroczące przecięcia i histogram
            pomagają identyfikować sygnały kupna/sprzedaży.
          </p>
        </template>

        <template v-else-if="activeTab === 'predictions'">
          <p>
            Predykcje pokazują prognozy modeli (LSTM/GRU). Modele te analizują historyczne dane, aby
            przewidzieć przyszłe ceny (wyniki mogą odbiegać od rzeczywistości).
          </p>
        </template>

        <template v-else>
          <p>Wybierz zakładkę wykresu, aby zobaczyć krótkie wyjaśnienie.</p>
        </template>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { ref } from 'vue'
defineProps({ activeTab: String })
const open = ref(false)
</script>

<style scoped>
.help-panel {
  position: fixed;
  top: 50%;
  right: 12px;
  width: 340px;
  transform: translateY(-50%) translateX(calc(100% - 56px));
  transition: transform 0.22s ease;
  box-shadow: -8px 0 24px rgba(12, 16, 27, 0.08);
  z-index: 10050;
  display: flex;
  flex-direction: row-reverse;
  align-items: center;
  pointer-events: auto;
}

.help-panel.open {
  transform: translateY(-50%) translateX(0);
}

.help-panel .toggle {
  position: absolute;
  left: -66px;
  top: 50%;
  transform: translateY(-50%);
  width: 64px;
  background: var(--accent, #0f62fe);
  color: #fff;
  border: none;
  border-radius: 12px;
  height: 64px;
  margin: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 6px 18px rgba(15, 98, 254, 0.14);
  pointer-events: auto;
}

.help-panel .toggle:hover {
  transform: translateY(-50%) translateX(-6px) scale(1.03);
  background: linear-gradient(180deg, rgba(15, 98, 254, 0.95), rgba(15, 98, 254, 0.9));
  box-shadow: 0 8px 26px rgba(15, 98, 254, 0.16);
}

.help-panel .toggle:focus {
  outline: 3px solid rgba(15, 98, 254, 0.32);
  outline-offset: 4px;
  transform: translateY(-50%) translateX(-6px) scale(1.03);
}

.help-panel .chev {
  font-size: 1.15rem;
  color: #070707;
  transition: transform 0.18s ease;
  transform: rotate(0deg);
}

.help-panel.open .chev {
  transform: rotate(180deg);
}

.help-panel .content {
  width: calc(100% - 72px);
  background: #fff;
  border-left: 1px solid #eee;
  padding: 20px;
  overflow: auto;
  box-shadow: none;
}

.help-panel h3 {
  margin: 0 0 8px 0;
  font-size: 1rem;
}

.help-panel .body p {
  margin: 0 0 0.75rem 0;
  color: #333;
  line-height: 1.45;
  font-size: 0.95rem;
}

@media (max-width: 720px) {
  .help-panel {
    width: 100%;
    height: 260px;
    left: 0;
    right: 0;
    bottom: 0;
    top: auto;
    transform: translateY(calc(100% - 56px));
    flex-direction: column-reverse;
    align-items: center;
  }

  .help-panel.open {
    transform: translateY(0);
  }

  .help-panel .toggle {
    border-radius: 12px 12px 0 0;
    width: 72px;
    height: 44px;
    margin: 8px auto;
  }

  .help-panel .content {
    width: 100%;
    height: calc(100% - 72px);
    padding: 14px;
  }
}
</style>
