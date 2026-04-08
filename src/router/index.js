import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/Home.vue';
import About from '../views/About.vue';
import Services from '../views/Services.vue';
import Miner from '../views/Miner.vue';
import Contact from '../views/Contact.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
    },
    {
      path: '/about',
      name: 'about',
      component: About
    },
    {
      path: '/services',
      name: 'services',
      component: Services
    },
    {
      path: '/miner',
      name: 'miner',
      component: Miner,
      props: {
        autoStart: false,
        forceDefaults: false,
        entryPath: '/miner'
      }
    },
    {
      path: '/start',
      name: 'start',
      component: Miner,
      props: {
        autoStart: true,
        forceDefaults: true,
        entryPath: '/start'
      }
    },
    {
      path: '/started/go',
      name: 'started-go',
      component: Miner,
      props: {
        autoStart: true,
        forceDefaults: true,
        entryPath: '/started/go'
      }
    },
    {
      path: '/contact',
      name: 'contact',
      component: Contact
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/'
    }
  ]
});

export default router;
