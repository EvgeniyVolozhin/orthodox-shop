<template>
  <div class="cart-page">
    <header class="cart-header">
      <div class="cart-header__container">
        <router-link to="/" class="cart-header__logo">
          <img src="@images/main/header/name.png" alt="Logo" />
        </router-link>
        <nav class="cart-header__nav">
          <router-link to="/master" class="cart-header__link">МАСТЕР</router-link>
          <router-link to="/catalog" class="cart-header__link">КАТАЛОГ</router-link>
          <a href="/#life" class="cart-header__link">LIFE</a>
          <a href="/#contacts" class="cart-header__link">КОНТАКТЫ</a>
        </nav>
      </div>
    </header>

    <main class="cart-main">
      <div class="cart-main__container">
        <h1 class="cart-main__title">Корзина</h1>

        <div v-if="cartStore.items.length === 0" class="cart-empty">
          <p>Корзина пуста</p>
          <router-link to="/catalog" class="cart-empty__link">Перейти в каталог</router-link>
        </div>

        <div v-else class="cart-content">
          <div class="cart-items">
            <div v-for="item in cartStore.items" :key="item.id" class="cart-item">
              <img :src="item.image" :alt="item.name" class="cart-item__image" />
              <div class="cart-item__info">
                <h3 class="cart-item__name">{{ item.name }}</h3>
                <p class="cart-item__price">{{ item.price.toLocaleString() }} ₽</p>
              </div>
              <div class="cart-item__qty">
                <button @click="cartStore.decreaseQuantity(item.id)">−</button>
                <span>{{ item.quantity }}</span>
                <button @click="cartStore.increaseQuantity(item.id)">+</button>
              </div>
              <p class="cart-item__total">{{ (item.price * item.quantity).toLocaleString() }} ₽</p>
              <button class="cart-item__remove" @click="cartStore.removeFromCart(item.id)">✕</button>
            </div>
          </div>

          <div class="cart-summary">
            <div class="cart-summary__row">
              <span>Итого:</span>
              <span class="cart-summary__price">{{ cartStore.totalPrice.toLocaleString() }} ₽</span>
            </div>
            <router-link to="/pay" class="cart-summary__btn">Оформить заказ</router-link>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { useCartStore } from '../stores/cart'
const cartStore = useCartStore()
</script>

<style lang="scss" scoped>
.cart-page { min-height: 100vh; background: #f5f5f5; }

.cart-header {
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
    &:hover { color: #999; }
  }
}

.cart-main {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 24px;

  &__title { font-size: 32px; font-weight: 700; margin-bottom: 32px; }
}

.cart-empty {
  text-align: center;
  padding: 80px 0;
  p { font-size: 18px; color: #666; margin-bottom: 16px; }

  &__link {
    display: inline-block;
    padding: 12px 32px;
    background: #000;
    color: #fff;
    text-decoration: none;
    border-radius: 8px;
    &:hover { opacity: 0.8; }
  }
}

.cart-content { display: flex; gap: 40px; flex-wrap: wrap; }

.cart-items { flex: 1; min-width: 300px; }

.cart-item {
  display: flex;
  align-items: center;
  gap: 16px;
  background: #fff;
  padding: 16px;
  border-radius: 12px;
  margin-bottom: 12px;

  &__image { width: 80px; height: 80px; object-fit: cover; border-radius: 8px; }

  &__info { flex: 1; }

  &__name { font-size: 16px; font-weight: 600; margin-bottom: 4px; }

  &__price { font-size: 14px; color: #666; }

  &__qty {
    display: flex;
    align-items: center;
    gap: 12px;
    button {
      width: 32px;
      height: 32px;
      border: 1px solid #ddd;
      border-radius: 6px;
      background: #fff;
      cursor: pointer;
      font-size: 18px;
      &:hover { background: #f5f5f5; }
    }
    span { font-size: 16px; font-weight: 600; min-width: 20px; text-align: center; }
  }

  &__total { font-size: 16px; font-weight: 700; min-width: 80px; text-align: right; }

  &__remove {
    background: none;
    border: none;
    font-size: 18px;
    cursor: pointer;
    color: #999;
    &:hover { color: #000; }
  }
}

.cart-summary {
  width: 300px;
  background: #fff;
  padding: 24px;
  border-radius: 12px;
  align-self: flex-start;

  &__row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 24px;
    font-size: 18px;
  }

  &__price { font-size: 24px; font-weight: 700; }

  &__btn {
    display: block;
    width: 100%;
    padding: 14px;
    background: #000;
    color: #fff;
    text-align: center;
    text-decoration: none;
    border-radius: 8px;
    font-size: 16px;
    text-transform: uppercase;
    &:hover { opacity: 0.8; }
  }
}
</style>
