import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import '@/assets/scss/index.scss'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import installIcon from './icons'
import { createPinia } from 'pinia'
import '@/utils/permission' // 只执行一次

const pinia = createPinia()

const app = createApp(App)

installIcon(app)
app.use(pinia)

app.use(router).use(ElementPlus).mount('#app')

export default pinia
