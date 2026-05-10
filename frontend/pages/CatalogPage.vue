<template>
    <div class="catalog-page">
        <CatalogHeader />
        
        <main class="catalog-main">
            <div class="catalog-container">
                <!-- Боковая панель фильтров -->
                <aside class="catalog-sidebar">
                    <div class="catalog-filter">
                        <h3 class="catalog-filter__title">В наличии</h3>
                        <label class="catalog-filter__checkbox">
                            <input type="checkbox" v-model="filters.inStock"> В наличии
                        </label>
                    </div>

                    <div class="catalog-filter">
                        <h3 class="catalog-filter__title">Но заказ</h3>
                        <label class="catalog-filter__checkbox">
                            <input type="checkbox" v-model="filters.onOrder"> На заказ
                        </label>
                    </div>

                    <div class="catalog-filter">
                        <h3 class="catalog-filter__title">Категории</h3>
                        <label v-for="cat in categories" :key="cat" class="catalog-filter__checkbox">
                            <input type="checkbox" :value="cat" v-model="filters.categories">
                            {{ cat }}
                        </label>
                    </div>

                    <div class="catalog-filter">
                        <h3 class="catalog-filter__title">Металл</h3>
                        <label v-for="metal in metals" :key="metal" class="catalog-filter__checkbox">
                            <input type="checkbox" :value="metal" v-model="filters.metals">
                            {{ metal }}
                        </label>
                    </div>

                    <div class="catalog-filter">
                        <h3 class="catalog-filter__title">По цене</h3>
                        <div class="catalog-filter__price">
                            <input type="number" v-model="filters.priceMin" placeholder="от">
                            <span>—</span>
                            <input type="number" v-model="filters.priceMax" placeholder="до">
                        </div>
                    </div>
                </aside>

                <!-- Сетка товаров -->
                <div class="catalog-products">
                    <div class="catalog-products__grid">
                        <div v-for="product in filteredProducts" :key="product.id" class="catalog-card">
                            <div class="catalog-card__image">
                                <img :src="product.image" :alt="product.name">
                            </div>
                            <h3 class="catalog-card__title">{{ product.name }}</h3>
                            <p class="catalog-card__price">{{ product.price.toLocaleString() }} ₽</p>
                            <button class="catalog-card__button">ПОДРОБНЕЕ</button>
                        </div>
                    </div>

                    <!-- Кнопка "Смотреть еще" -->
                    <div v-if="filteredProducts.length > visibleCount" class="catalog-products__loadmore">
                        <button @click="loadMore" class="catalog-loadmore">Смотреть еще</button>
                    </div>
                </div>
            </div>
        </main>

        <CatalogFooter />
    </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import CatalogHeader from '../components/main/Header.vue'
import CatalogFooter from '../components/main/Footer.vue'

// Импорт изображений из папки catalog2
import img1 from '@images/catalog2/ghost1.png'
import img2 from '@images/catalog2/ghost2.png'
import img3 from '@images/catalog2/ghost3.png'
import img4 from '@images/catalog2/ghost4.png'
import img5 from '@images/catalog2/ghost5.png'
import img6 from '@images/catalog2/ghost6.png'
import img7 from '@images/catalog2/ghost7.png'
import img8 from '@images/catalog2/ghost8.png'
import img9 from '@images/catalog2/ghost9.png'

// Данные товаров
const products = ref([
    { id: 1, name: 'Крест черное дерево и золото 585', price: 159000, image: img1, category: 'Кресты', metal: 'Золото', inStock: true, onOrder: false },
    { id: 2, name: 'Крест черное дерево и золото 585', price: 159000, image: img2, category: 'Кресты', metal: 'Золото', inStock: true, onOrder: false },
    { id: 3, name: 'Крест черное дерево и золото 585', price: 159000, image: img3, category: 'Кресты', metal: 'Золото', inStock: false, onOrder: true },
    { id: 4, name: 'Крест черное дерево и золото 585', price: 159000, image: img4, category: 'Кресты', metal: 'Золото', inStock: true, onOrder: false },
    { id: 5, name: 'Крест черное дерево и золото 585', price: 159000, image: img5, category: 'Кресты', metal: 'Золото', inStock: true, onOrder: false },
    { id: 6, name: 'Крест черное дерево и золото 585', price: 159000, image: img6, category: 'Кресты', metal: 'Золото', inStock: false, onOrder: true },
    { id: 7, name: 'Подвеска ангел', price: 89000, image: img7, category: 'Подвески', metal: 'Серебро', inStock: true, onOrder: false },
    { id: 8, name: 'Браслет плетеный', price: 45000, image: img8, category: 'Браслеты', metal: 'Серебро', inStock: true, onOrder: false },
    { id: 9, name: 'Цепь золотая', price: 120000, image: img9, category: 'Шнуры и цепи', metal: 'Золото', inStock: true, onOrder: false },
])

// Фильтры
const filters = ref({
    inStock: false,
    onOrder: false,
    categories: [] as string[],
    metals: [] as string[],
    priceMin: null as number | null,
    priceMax: null as number | null,
})

// Список категорий
const categories = ['Кресты', 'Подвески', 'Браслеты', 'Шнуры и цепи']
const metals = ['Золото', 'Серебро', 'Платина']

// Количество видимых товаров
const visibleCount = ref(6)

// Фильтрация товаров
const filteredProducts = computed(() => {
    let result = products.value

    // Фильтр по наличию
    if (filters.value.inStock) {
        result = result.filter(p => p.inStock)
    }
    if (filters.value.onOrder) {
        result = result.filter(p => p.onOrder)
    }

    // Фильтр по категориям
    if (filters.value.categories.length) {
        result = result.filter(p => filters.value.categories.includes(p.category))
    }

    // Фильтр по металлу
    if (filters.value.metals.length) {
        result = result.filter(p => filters.value.metals.includes(p.metal))
    }

    // Фильтр по цене
    if (filters.value.priceMin) {
        result = result.filter(p => p.price >= filters.value.priceMin!)
    }
    if (filters.value.priceMax) {
        result = result.filter(p => p.price <= filters.value.priceMax!)
    }

    return result
})

// Отображаемые товары (с учетом пагинации)
const displayedProducts = computed(() => {
    return filteredProducts.value.slice(0, visibleCount.value)
})

const loadMore = () => {
    visibleCount.value += 6
}
</script>

<style lang="scss" scoped>
.catalog-page {
    background-color: #fff;
}

.catalog-main {
    padding: 40px 0 60px;
}

.catalog-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 24px;
    display: flex;
    gap: 40px;

    @media (max-width: 768px) {
        flex-direction: column;
        gap: 32px;
    }
}

// ===== САЙДБАР (ФИЛЬТРЫ) =====
.catalog-sidebar {
    width: 260px;
    flex-shrink: 0;

    @media (max-width: 768px) {
        width: 100%;
    }
}

.catalog-filter {
    margin-bottom: 32px;
    padding-bottom: 24px;
    border-bottom: 1px solid #eee;

    &:last-child {
        border-bottom: none;
    }

    &__title {
        font-size: 16px;
        font-weight: 600;
        color: #000;
        margin-bottom: 16px;
        text-transform: uppercase;
        letter-spacing: 1px;
    }

    &__checkbox {
        display: block;
        font-size: 14px;
        color: #333;
        margin-bottom: 10px;
        cursor: pointer;

        input {
            margin-right: 10px;
        }
    }

    &__price {
        display: flex;
        align-items: center;
        gap: 8px;

        input {
            width: 80px;
            padding: 8px;
            border: 1px solid #ddd;
            border-radius: 6px;
            font-size: 14px;
        }
    }
}

// ===== СЕТКА ТОВАРОВ =====
.catalog-products {
    flex: 1;

    &__grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 24px;

        @media (max-width: 900px) {
            grid-template-columns: repeat(2, 1fr);
        }

        @media (max-width: 600px) {
            grid-template-columns: 1fr;
        }
    }

    &__loadmore {
        text-align: center;
        margin-top: 40px;
    }
}

// ===== КАРТОЧКА ТОВАРА =====
.catalog-card {
    text-align: center;
    transition: transform 0.3s ease;

    &:hover {
        transform: translateY(-4px);
    }

    &__image {
        background-color: #f5f5f5;
        border-radius: 16px;
        overflow: hidden;
        aspect-ratio: 1 / 1;
        margin-bottom: 16px;

        img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
    }

    &__title {
        font-size: 16px;
        font-weight: 500;
        color: #000;
        margin-bottom: 8px;

        @media (max-width: 768px) {
            font-size: 14px;
        }
    }

    &__price {
        font-size: 18px;
        font-weight: bold;
        color: #000;
        margin-bottom: 12px;

        @media (max-width: 768px) {
            font-size: 16px;
        }
    }

    &__button {
        background: none;
        border: 1px solid #000;
        padding: 8px 20px;
        font-size: 12px;
        font-weight: 500;
        text-transform: uppercase;
        cursor: pointer;
        transition: all 0.3s ease;

        &:hover {
            background-color: #000;
            color: #fff;
        }
    }
}

.catalog-loadmore {
    background: none;
    border: 1px solid #000;
    padding: 12px 32px;
    font-size: 14px;
    font-weight: 500;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover {
        background-color: #000;
        color: #fff;
    }
}
</style>