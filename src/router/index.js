import { createRouter, createWebHistory } from 'vue-router'
import StocksListView from '../views/StocksListView.vue'
import StockView from '../views/StockView.vue'

const routes = [
  { path: '/', name: 'StocksList', component: StocksListView },
  { path: '/stock/:ticker', name: 'Stock', component: StockView, props: true },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
