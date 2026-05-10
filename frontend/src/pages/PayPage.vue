<template>
  <div class="pay-page">
    <header class="pay-header">
      <div class="pay-header__container">
        <router-link to="/" class="pay-header__logo">
          <img src="@images/main/header/name.png" alt="Logo" />
        </router-link>
        <nav class="pay-header__nav">
          <router-link to="/master" class="pay-header__link">МАСТЕР</router-link>
          <router-link to="/catalog" class="pay-header__link">КАТАЛОГ</router-link>
          <a href="/#life" class="pay-header__link">LIFE</a>
          <a href="/#contacts" class="pay-header__link">КОНТАКТЫ</a>
        </nav>
      </div>
    </header>

    <main class="pay-main">
      <div class="pay-main__container">
        <h1 class="pay-main__title">Оформление заказа</h1>

        <div v-if="cartStore.items.length === 0" class="pay-empty">
          <p>Корзина пуста</p>
          <router-link to="/catalog" class="pay-empty__link">Перейти в каталог</router-link>
        </div>

        <form v-else class="pay-form" @submit.prevent="submitOrder">
          <div class="pay-form__fields">
            <div class="pay-field">
              <label>ФИО</label>
              <input v-model="form.customer" type="text" required placeholder="Иванов Иван Иванович" />
            </div>
            <div class="pay-field">
              <label>Email</label>
              <input v-model="form.email" type="email" required placeholder="example@mail.ru" />
            </div>
            <div class="pay-field">
              <label>Телефон</label>
              <input v-model="form.phone" type="tel" required placeholder="+7 (999) 808-65-48" />
            </div>
            <div class="pay-field">
              <label>Адрес доставки</label>
              <input v-model="form.address" type="text" required placeholder="г. Москва, ул. Академика Королева 13" />
            </div>
          </div>

          <div class="pay-summary">
            <h3>Ваш заказ</h3>
            <div v-for="item in cartStore.items" :key="item.id" class="pay-summary__item">
              <span>{{ item.name }} × {{ item.quantity }}</span>
              <span>{{ (item.price * item.quantity).toLocaleString() }} ₽</span>
            </div>
            <div class="pay-summary__total">
              <span>Итого:</span>
              <span>{{ cartStore.totalPrice.toLocaleString() }} ₽</span>
            </div>
            <button type="submit" class="pay-summary__btn" :disabled="submitting">
              {{ submitting ? 'Отправка...' : 'Подтвердить заказ' }}
            </button>
          </div>
        </form>

        <div v-if="success" class="pay-success">
          <h2>Спасибо за заказ!</h2>
          <p>Мы свяжемся с вами в ближайшее время.</p>
          <router-link to="/" class="pay-success__link">На главную</router-link>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useCartStore } from '../stores/cart'
import { createOrder } from '../api/orders'

const cartStore = useCartStore()
const submitting = ref(false)
const success = ref(false)

const form = reactive({
  customer: '',
  email: '',
  phone: '',
  address: '',
})

const submitOrder = async () => {
  submitting.value = true
  try {
    await createOrder({
      customer: form.customer,
      email: form.email,
      phone: form.phone,
      address: form.address,
      items: cartStore.items.map(i => ({
        productId: i.id,
        quantity: i.quantity,
        price: i.price,
      })),
    })
    success.value = true
    cartStore.clearCart()
  } catch {
    alert('Ошибка при оформлении заказа. Попробуйте позже.')
  } finally {
    submitting.value = false
  }
}
</script>

<style lang="scss" scoped>
.pay-page { min-height: 100vh; background: #f5f5f5; }

.pay-header {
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

.pay-main {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 24px;

  &__title { font-size: 32px; font-weight: 700; margin-bottom: 32px; }
}

.pay-empty {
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

.pay-form {
  display: flex;
  gap: 40px;
  flex-wrap: wrap;

  &__fields { flex: 1; min-width: 300px; }
}

.pay-field {
  margin-bottom: 20px;
  label { display: block; font-size: 14px; font-weight: 600; margin-bottom: 6px; color: #333; }
  input {
    width: 100%;
    padding: 12px 16px;
    border: 1px solid #ddd;
    border-radius: 8px;
    font-size: 16px;
    &:focus { outline: none; border-color: #000; }
  }
}

.pay-summary {
  width: 350px;
  background: #fff;
  padding: 24px;
  border-radius: 12px;
  align-self: flex-start;

  h3 { font-size: 18px; margin-bottom: 16px; }

  &__item {
    display: flex;
    justify-content: space-between;
    padding: 8px 0;
    font-size: 14px;
    border-bottom: 1px solid #eee;
  }

  &__total {
    display: flex;
    justify-content: space-between;
    font-size: 18px;
    font-weight: 700;
    padding: 16px 0;
  }

  &__btn {
    width: 100%;
    padding: 14px;
    background: #000;
    color: #fff;
    border: none;
    border-radius: 8px;
    font-size: 16px;
    text-transform: uppercase;
    cursor: pointer;
    &:hover:not(:disabled) { opacity: 0.8; }
    &:disabled { opacity: 0.5; cursor: not-allowed; }
  }
}

.pay-success {
  text-align: center;
  padding: 80px 0;
  h2 { font-size: 28px; margin-bottom: 12px; }
  p { font-size: 16px; color: #666; margin-bottom: 24px; }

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
</style>
