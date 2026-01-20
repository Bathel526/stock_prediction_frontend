<template>
  <footer class="footer">
    <div class="footer-content">
      <a
        href="https://github.com/Bathel526/stock_prediction_backend"
        target="_blank"
        rel="noopener noreferrer"
        class="github-link"
      >
        <i class="fa-brands fa-github"></i>
      </a>

      <span class="sep">•</span>

      <span>© {{ year }}</span>

      <span class="sep">•</span>

      <span>Data source: Yahoo Finance</span>
    </div>
  </footer>
</template>

<script setup>
const year = new Date().getFullYear()
</script>

<style scoped>
.footer {
  width: 100%;
  box-sizing: border-box;
  margin-top: 3rem;
  padding: 1.25rem 0;
  background: #060c2e;
  color: #fff;
}

.footer-content {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 1.5rem;

  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.75rem;
}

.github-link {
  color: white;
  font-size: 1.3rem;
  transition: opacity 0.2s ease;
}

.github-link:hover {
  opacity: 0.7;
}

.sep {
  opacity: 0.5;
}
</style>
