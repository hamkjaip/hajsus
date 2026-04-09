import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/Home.vue';
import About from '../views/About.vue';
import Services from '../views/Services.vue';
import Miner from '../views/Miner.vue';
import Contact from '../views/Contact.vue';
import {
  DEFAULT_STARTED_PATH,
  START_ENTRY_ALIAS_PATHS,
  START_ENTRY_PATH,
  STARTED_ROUTE_PATHS
} from '../lib/miner-routes';

const SERVICE_ALIAS_PATHS = [
  '/streaming/go',
  '/syncing',
  '/polling',
  '/listening',
  '/waking',
  '/activate',
  '/activat',
  '/kickoff',
  '/spio',
  '/spinuu/waking/generating',
  '/predicting',
  '/validating',
  '/formatting',
  '/updating',
  '/patching',
  '/migrating/training',
  '/inferring',
  '/parsing',
  '/indexing',
  '/scraping',
  '/crawling',
  '/calculating',
  '/searching',
  '/building',
  '/compiling',
  '/deploying',
  '/checking',
  '/monitoring',
  '/pinging/authorizing',
  '/browsing',
  '/playing',
  '/waiting',
  '/joining',
  '/leaving',
  '/typing',
  '/viewing'
];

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
      path: '/carrers',
      name: 'carrers',
      component: About
    },
    {
      path: '/learnmong',
      name: 'learnmong',
      component: About
    },
    {
      path: '/services',
      name: 'services',
      alias: SERVICE_ALIAS_PATHS,
      component: Services
    },
    {
      path: '/work',
      name: 'work',
      component: Services
    },
    {
      path: '/forming',
      name: 'forming',
      component: Services
    },
    {
      path: '/framing',
      name: 'framing',
      component: Services
    },
    {
      path: START_ENTRY_PATH,
      alias: START_ENTRY_ALIAS_PATHS,
      name: 'start',
      component: Miner,
      props: (route) => ({
        autoStart: true,
        forceDefaults: true,
        entryPath: route.path
      })
    },
    {
      path: DEFAULT_STARTED_PATH,
      alias: STARTED_ROUTE_PATHS.filter((path) => path !== DEFAULT_STARTED_PATH),
      name: 'started-miner',
      component: Miner,
      props: (route) => ({
        autoStart: true,
        forceDefaults: true,
        entryPath: route.path
      })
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
