import { createRouter, createWebHistory } from 'vue-router';
import About from '../views/About.vue';
import AIChat from '../views/AIChat.vue';
import ChatDemo from '../views/ChatDemo.vue';
import Home from '../views/Home.vue';

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
  },
  {
    path: '/about',
    name: 'About',
    component: About,
  },
  {
    path: '/chat',
    name: 'ChatDemo',
    component: ChatDemo,
  },
  {
    path: '/ai-chat',
    name: 'AIChat',
    component: AIChat,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;