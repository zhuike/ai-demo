import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import './plugins/element-plus';

const app = createApp(App);

app.use(router);

app.mount('#app');