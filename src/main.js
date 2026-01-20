import { createApp } from 'vue'
import App from './App.vue'
import { router } from './router/index.js' // Path to your router file

const app = createApp(App)

app.use(router) // This connects the routes to your app
app.mount('#app')
