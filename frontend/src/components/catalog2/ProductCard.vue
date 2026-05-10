<template>
  <div class="product-card">
    <div class="product-card__image">
      <img :src="product.image" :alt="product.name" />
    </div>
    <div class="product-card__info">
      <h3 class="product-card__name">{{ product.name }}</h3>
      <p class="product-card__price">{{ product.price.toLocaleString() }} ₽</p>
      <button class="product-card__btn" @click="addToCart">В корзину</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCartStore } from '../../stores/cart'
defineExpose({})

const props = defineProps<{
  product: { id: number; name: string; price: number; image: string; inStock: boolean }
}>()

const cartStore = useCartStore()

const addToCart = () => {
  cartStore.addToCart({
    id: props.product.id,
    name: props.product.name,
    price: props.product.price,
    image: props.product.image,
  })
}
</script>

<style lang="scss" scoped>
.product-card {
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  transition: box-shadow 0.3s;
  &:hover { box-shadow: 0 4px 20px rgba(0,0,0,0.1); }

  &__image {
    width: 100%;
    aspect-ratio: 1;
    overflow: hidden;
    img { width: 100%; height: 100%; object-fit: cover; }
  }

  &__info { padding: 16px; }

  &__name {
    font-size: 16px;
    font-weight: 600;
    color: #000;
    margin-bottom: 8px;
  }

  &__price {
    font-size: 18px;
    font-weight: 700;
    color: #000;
    margin-bottom: 12px;
  }

  &__btn {
    width: 100%;
    padding: 12px;
    background: #000;
    color: #fff;
    border: none;
    border-radius: 8px;
    font-size: 14px;
    text-transform: uppercase;
    cursor: pointer;
    transition: opacity 0.3s;
    &:hover { opacity: 0.8; }
  }
}
</style>
