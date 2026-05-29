import { createApp } from 'vue'
import App from './App.vue'
import './assets/main.css'
import AOS from 'aos'
import 'aos/dist/aos.css'

AOS.init({ duration: 700, once: true, offset: 60, easing: 'ease-out-cubic' })

createApp(App).mount('#app')
