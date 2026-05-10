import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

export const useCartStore = defineStore('cart', () => {
  // Состояние (state) — массив товаров в корзине
  const items = ref<CartItem[]>([]);

  // Геттер (getter) — общее количество товаров
  const totalCount = computed(() => {
    return items.value.reduce((sum, item) => sum + item.quantity, 0);
  });

  // Геттер — общая сумма
  const totalPrice = computed(() => {
    return items.value.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  });

  // Действие (action) — добавить товар
  const addToCart = (product: Omit<CartItem, 'quantity'>) => {
    const existingItem = items.value.find(item => item.id === product.id);
    
    if (existingItem) {
      existingItem.quantity++;
    } else {
      items.value.push({ ...product, quantity: 1 });
    }
  };

  // Действие — удалить товар
  const removeFromCart = (productId: number) => {
    const index = items.value.findIndex(item => item.id === productId);
    if (index !== -1) {
      items.value.splice(index, 1);
    }
  };

  // Действие — увеличить количество
  const increaseQuantity = (productId: number) => {
    const item = items.value.find(item => item.id === productId);
    if (item) {
      item.quantity++;
    }
  };

  // Действие — уменьшить количество
  const decreaseQuantity = (productId: number) => {
    const item = items.value.find(item => item.id === productId);
    if (item && item.quantity > 1) {
      item.quantity--;
    } else {
      removeFromCart(productId);
    }
  };

  // Действие — очистить корзину
  const clearCart = () => {
    items.value = [];
  };

  return {
    items,
    totalCount,
    totalPrice,
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
  };
});