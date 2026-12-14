import { createApp } from 'vue';
import App from '@/app/App.vue';
import { pinia } from '@/app/providers/pinia';
import '@/app/styles/main.css';

const app = createApp(App);

app.use(pinia);
app.mount('#app');
