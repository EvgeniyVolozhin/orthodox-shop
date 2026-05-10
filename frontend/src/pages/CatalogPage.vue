<template>
  <div class="catalog-page">
    <header class="catalog-header">
      <div class="catalog-header__container">
        <router-link to="/" class="catalog-header__logo">
          <img src="@images/main/header/name.png" alt="Logo" />
        </router-link>
        <nav class="catalog-header__nav">
          <router-link to="/master" class="catalog-header__link">МАСТЕР</router-link>
          <router-link to="/catalog" class="catalog-header__link">КАТАЛОГ</router-link>
          <a href="/#life" class="catalog-header__link">LIFE</a>
          <a href="/#contacts" class="catalog-header__link">КОНТАКТЫ</a>
        </nav>
        <div class="catalog-header__actions">
          <router-link to="/cart" class="catalog-header__cart">
            <img src="@images/main/header/icon/cart.png" alt="Cart" />
            <span v-if="cartStore.totalCount" class="catalog-header__cart-badge">{{ cartStore.totalCount }}</span>
          </router-link>
        </div>
      </div>
    </header>

    <main class="catalog-main">
      <div class="catalog-main__container">
        <aside class="catalog-sidebar">
          <h3 class="catalog-sidebar__title">Категории</h3>
          <ul class="catalog-sidebar__list">
            <li v-for="cat in categories" :key="cat" :class="['catalog-sidebar__item', { active: selectedCategory === cat }]">
              <button @click="selectedCategory = cat">{{ cat }}</button>
            </li>
            <li :class="['catalog-sidebar__item', { active: selectedCategory === '' }]">
              <button @click="selectedCategory = ''">Все</button>
            </li>
          </ul>
        </aside>

        <div class="catalog-content">
          <div class="catalog-grid">
            <ProductCard v-for="product in filteredProducts" :key="product.id" :product="product" />
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useCartStore } from '../stores/cart'
import ProductCard from '../components/catalog2/ProductCard.vue'

import img1 from '../images/catalog2/ghost1.png'
import img2 from '../images/catalog2/ghost2.png'
import img3 from '../images/catalog2/ghost3.png'
import img4 from '../images/catalog2/ghost4.png'
import img5 from '../images/catalog2/ghost5.png'
import img6 from '../images/catalog2/ghost6.png'
import img7 from '../images/catalog2/ghost7.png'
import img8 from '../images/catalog2/ghost8.png'
import img9 from '../images/catalog2/ghost9.png'

const cartStore = useCartStore()

const categories = ['Кольца', 'Серьги', 'Подвески', 'Браслеты', 'Цепи']

const selectedCategory = ref('')

const products = ref([
  { id: 1, name: 'Кольцо с бриллиантом', price: 45000, image: img1, category: 'Кольца', inStock: true },
  { id: 2, name: 'Серьги золотые', price: 32000, image: img2, category: 'Серьги', inStock: true },
  { id: 3, name: 'Подвеска "Ангел"', price: 15000, image: img3, category: 'Подвески', inStock: true },
  { id: 4, name: 'Браслет плетеный', price: 28000, image: img4, category: 'Браслеты', inStock: true },
  { id: 5, name: 'Цепь золотая', price: 35000, image: img5, category: 'Цепи', inStock: true },
  { id: 6, name: 'Кольцо обручальное', price: 55000, image: img6, category: 'Кольца', inStock: true },
  { id: 7, name: 'Серьги с жемчугом', price: 27000, image: img7, category: 'Серьги', inStock: true },
  { id: 8, name: 'Подвеска "Крест"', price: 12000, image: img8, category: 'Подвески', inStock: true },
  { id: 9, name: 'Браслет с камнями', price: 38000, image: img9, category: 'Браслеты', inStock: true },
])

const filteredProducts = computed(() => {
  if (!selectedCategory.value) return products.value
  return products.value.filter(p => p.category === selectedCategory.value)
})
</script>

<style lang="scss" scoped>
.catalog-page {
  min-height: 100vh;
  background: #f5f5f5;
}

.catalog-header {
  background: #fff;
  border-bottom: 1px solid #eee;
  position: sticky;
  top: 0;
  z-index: 100;

  &__container {
    max-width: 1440px;
    margin: 0 auto;
    padding: 16px 48px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  &__logo img { height: 40px; }

  &__nav { display: flex; gap: 40px; }

  &__link {
    color: #000;
    font-size: 14px;
    text-transform: uppercase;
    text-decoration: none;
    letter-spacing: 0.025em;
    &:hover { color: #999; }
  }

  &__actions { display: flex; align-items: center; gap: 16px; }

  &__cart {
    position: relative;
    img { width: 24px; height: 24px; }
  }

  &__cart-badge {
    position: absolute;
    top: -8px;
    right: -8px;
    background: #000;
    color: #fff;
    font-size: 11px;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}

.catalog-main {
  max-width: 1440px;
  margin: 0 auto;
  padding: 40px 48px;

  &__container {
    display: flex;
    gap: 40px;
  }
}

.catalog-sidebar {
  width: 220px;
  flex-shrink: 0;

  &__title {
    font-size: 16px;
    font-weight: 600;
    margin-bottom: 16px;
    text-transform: uppercase;
  }

  &__list {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  &__item {
    button {
      width: 100%;
      text-align: left;
      padding: 10px 0;
      background: none;
      border: none;
      font-size: 14px;
      color: #666;
      cursor: pointer;
      border-bottom: 1px solid #eee;
      &:hover { color: #000; }
    }
    &.active button { color: #000; font-weight: 600; }
  }
}

.catalog-content { flex: 1; }

.catalog-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}
</style>
