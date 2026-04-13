import { createRouter, createWebHistory } from 'vue-router'//мех перекл стр и запись ссылок
import ProductStore from '../../ProductStore.vue'
import SelectItems from '../../selectItems.vue'

const routes = [
  { path: '/', component: ProductStore },
  { path: '/about', component: SelectItems}
]

export default createRouter({//чтобы наружи исп
  history: createWebHistory(),//отменяет стандарт обновление и вствляет наш данные
  routes
})