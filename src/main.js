import { createApp } from 'vue'
import './style.css'
import { createPinia } from 'pinia'//данные доставка
import router from './components/router'
import App from './App.vue'


const pinia = createPinia()
const app = createApp(App)//сборка

app.use(createPinia())
app.use(router)//исп
app.use(pinia)
app.mount('#app')