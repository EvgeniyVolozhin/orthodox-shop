<template>
  <section class="catalog2">
    <div class="catalog2__container">
      
      <!-- Сетка категорий (4 карточки в равных пропорциях) -->
      <div class="catalog2__grid">
        
        <!-- Категория 1: ШНУРКИ И ЦЕПИ -->
        <div class="catalog2__card">
          <div class="catalog2__card-placeholder">
            <p class="catalog2__card-text">ШНУРКИ И ЦЕПИ</p>
          </div>
        </div>

        <!-- Категория 2: КРЕСТЫ -->
        <div class="catalog2__card">
          <div class="catalog2__card-image">
            <img src="@images/main/product1/layer1.png" alt="Кресты" />
          </div>
          <p class="catalog2__card-title">КРЕСТЫ</p>
        </div>

        <!-- Категория 3: БРАСЛЕТЫ -->
        <div class="catalog2__card">
          <div class="catalog2__card-image">
            <img src="@images/main/product1/layer2.png" alt="Браслеты" />
          </div>
          <p class="catalog2__card-title">БРАСЛЕТЫ</p>
        </div>

        <!-- Категория 4: ПОДВЕСКИ -->
        <div class="catalog2__card">
          <div class="catalog2__card-placeholder">
            <p class="catalog2__card-text">ПОДВЕСКИ</p>
          </div>
        </div>

      </div>

      <!-- Цена снизу -->
      <div class="catalog2__price">
        <span class="catalog2__price-value">34 000 ₽</span>
      </div>
      
    </div>
  </section>
</template>

<script setup lang="ts">
// Компонент каталога с 4 карточками в равных пропорциях
</script>

<style lang="scss" scoped>
$black: #000000;
$white: #ffffff;
$gold: #c9a03d;

.catalog2 {
  background-color: $white;
  padding: 60px 0;

  &__container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 24px;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 24px;
    margin-bottom: 40px;

    @media (max-width: 1024px) {
      grid-template-columns: repeat(2, 1fr);
      gap: 20px;
    }

    @media (max-width: 640px) {
      grid-template-columns: 1fr;
      gap: 20px;
    }
  }

  &__card {
    text-align: center;
    transition: transform 0.2s ease;

    &:hover {
      transform: translateY(-4px);
    }
  }

  // Серый прямоугольник с текстом
  &__card-placeholder {
    width: 100%;
    background-color: #f5f5f5;
    border-radius: 16px;
    aspect-ratio: 1 / 1;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 12px;
  }

  &__card-text {
    font-size: 14px;
    color: $black;
    text-transform: uppercase;
    letter-spacing: 1px;
    text-align: center;
    font-weight: 500;
    padding: 0 16px;

    @media (max-width: 768px) {
      font-size: 12px;
      padding: 0 12px;
    }
  }

  // Картинки
  &__card-image {
    width: 100%;
    background-color: #f5f5f5;
    border-radius: 16px;
    overflow: hidden;
    aspect-ratio: 1 / 1;
    margin-bottom: 12px;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.3s ease;

      &:hover {
        transform: scale(1.05);
      }
    }
  }

  &__card-title {
    font-size: 14px;
    color: $black;
    text-transform: uppercase;
    letter-spacing: 1px;

    @media (max-width: 768px) {
      font-size: 12px;
    }
  }

  &__price {
    text-align: right;
    padding-top: 24px;
    border-top: 1px solid rgba(0, 0, 0, 0.1);
  }

  &__price-value {
    font-size: 28px;
    color: $gold;
    font-weight: bold;

    @media (max-width: 768px) {
      font-size: 24px;
    }
  }
}
</style>