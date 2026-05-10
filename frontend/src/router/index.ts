import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../pages/HomePage.vue'
import MasterPage from '../pages/MasterPage.vue'
import CatalogPage from '../pages/CatalogPage.vue'
import CartPage from '../pages/CartPage.vue'
import PayPage from '../pages/PayPage.vue'
import AdminPage from '../pages/AdminPage.vue'

const routes = [
    {
        path: '/',
        name: 'Home',
        component: HomePage
    },
    {
        path: '/master',
        name: 'Master',
        component: MasterPage
    },
    {
        path: '/catalog',
        name: 'Catalog',
        component: CatalogPage
    },
    {
        path: '/cart',
        name: 'Cart',
        component: CartPage
    },
    {
        path: '/pay',
        name: 'Pay',
        component: PayPage
    },
    {
        path: '/admin',
        name: 'Admin',
        component: AdminPage
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router
