import { createRouter, createWebHistory } from 'vue-router';
import Login from '../pages/Login.vue';
import Dashboard from '../pages/Dashboard.vue';
import InputResi from '../pages/InputResi.vue';
import ManajemenStok from '../pages/ManajemenStok.vue';
import MasterProduk from '../pages/MasterProduk.vue';
import LiveChat from '../pages/LiveChat.vue';
const routes = [
{ path: '/', redirect: '/dashboard' },
{ path: '/login', component: Login },
{ path: '/dashboard', component: Dashboard, meta: { requiresAuth: true } },
{ path: '/resi', component: InputResi, meta: { requiresAuth: true } },
{ path: '/stock', component: ManajemenStok, meta: { requiresAuth: true } },
{ path: '/products', component: MasterProduk, meta: { requiresAuth: true } },
{ path: '/chat', component: LiveChat, meta: { requiresAuth: true } }
];

const router = createRouter({ history: createWebHistory(), routes });
router.beforeEach((to) => { const token = localStorage.getItem('token'); if(to.meta.requiresAuth && !token) return '/login'; });
export default router;
