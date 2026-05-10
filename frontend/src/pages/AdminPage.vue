<template>
  <div class="admin-page">
    <header class="admin-header">
      <div class="admin-header__container">
        <h1 class="admin-header__title">Админ-панель</h1>
        <router-link to="/" class="admin-header__link">На сайт</router-link>
      </div>
    </header>

    <main class="admin-main">
      <div class="admin-main__container">
        <div class="admin-tabs">
          <button :class="['admin-tab', { active: tab === 'orders' }]" @click="tab = 'orders'">Заказы</button>
          <button :class="['admin-tab', { active: tab === 'products' }]" @click="tab = 'products'">Товары</button>
        </div>

        <div v-if="tab === 'orders'" class="admin-section">
          <h2>Заказы</h2>
          <div v-if="orders.length === 0" class="admin-empty">Нет заказов</div>
          <div v-else class="admin-table">
            <div class="admin-table__header">
              <span>ID</span><span>Клиент</span><span>Сумма</span><span>Статус</span><span>Дата</span>
            </div>
            <div v-for="order in orders" :key="order.id" class="admin-table__row">
              <span>#{{ order.id }}</span>
              <span>{{ order.customer }}</span>
              <span>{{ order.total.toLocaleString() }} ₽</span>
              <span :class="'admin-status admin-status--' + order.status">{{ order.status }}</span>
              <span>{{ new Date(order.createdAt).toLocaleDateString() }}</span>
            </div>
          </div>
        </div>

        <div v-if="tab === 'products'" class="admin-section">
          <h2>Товары</h2>
          <div class="admin-empty">Управление товарами</div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getOrders, type Order } from '../api/orders'

const tab = ref<'orders' | 'products'>('orders')
const orders = ref<Order[]>([])

onMounted(async () => {
  try {
    orders.value = await getOrders()
  } catch {
    // сервер может быть не запущен
  }
})
</script>

<style lang="scss" scoped>
.admin-page { min-height: 100vh; background: #f5f5f5; }

.admin-header {
  background: #000;
  color: #fff;
  padding: 16px 0;

  &__container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 24px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  &__title { font-size: 20px; font-weight: 700; }

  &__link {
    color: #fff;
    text-decoration: none;
    font-size: 14px;
    &:hover { opacity: 0.7; }
  }
}

.admin-main {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 24px;
}

.admin-tabs {
  display: flex;
  gap: 0;
  margin-bottom: 32px;
  border-bottom: 2px solid #ddd;
}

.admin-tab {
  padding: 12px 24px;
  background: none;
  border: none;
  font-size: 16px;
  cursor: pointer;
  color: #666;
  border-bottom: 2px solid transparent;
  margin-bottom: -2px;
  &.active { color: #000; font-weight: 600; border-bottom-color: #000; }
}

.admin-section {
  h2 { font-size: 24px; margin-bottom: 20px; }
}

.admin-empty {
  text-align: center;
  padding: 60px 0;
  color: #666;
  font-size: 16px;
}

.admin-table {
  background: #fff;
  border-radius: 12px;
  overflow: hidden;

  &__header, &__row {
    display: grid;
    grid-template-columns: 80px 1fr 120px 120px 120px;
    padding: 16px 24px;
    gap: 16px;
    align-items: center;
  }

  &__header {
    background: #f9f9f9;
    font-weight: 600;
    font-size: 14px;
    color: #666;
    text-transform: uppercase;
  }

  &__row {
    border-bottom: 1px solid #eee;
    font-size: 14px;
    &:last-child { border-bottom: none; }
  }
}

.admin-status {
  text-transform: capitalize;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  text-align: center;

  &--pending { background: #fff3cd; color: #856404; }
  &--paid { background: #d4edda; color: #155724; }
  &--shipped { background: #cce5ff; color: #004085; }
  &--delivered { background: #d1ecf1; color: #0c5460; }
}
</style>
