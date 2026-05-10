<template>
    <section class="catalog2">
        <div class="catalog2__background">
            <!-- layer4 - задний фон (справа) -->
            <div class="catalog2__bg1">
                <img src="@images/main/product2/layer4.png" alt="Background layer4" />
            </div>
            <!-- layer3 - передний план (посередине, поверх layer4) -->
            <div class="catalog2__bg2">
                <img src="@images/main/product2/layer3.png" alt="Foreground layer3" />
            </div>
        </div>
        <div class="catalog2__content">
            <h2 class="catalog2__title">Крест черное дерево и золото</h2>
            <p class="catalog2__subtitle">Эбеновое дерево (чёрное дерево) — относится к роду тропических деревьев
                (Diospyros) произрастающих во влажных тропических лесах Африки, Юго-Восточной Азии, Индии и на Острове
                Цейлон.</p>
            <p class="catalog2__price">127 500 ₽</p>
        </div>
    </section>
</template>

<script setup lang="ts">
// Компонент: layer4 справа, layer3 посередине поверх него
</script>

<style lang="scss" scoped>
.catalog2 {
    position: relative;
    width: 100%;
    min-height: 800px;
    background-color: #fff;
    overflow: hidden;

    &__background {
        position: absolute;
        top: 0;
        right: 0;
        width: 100%;
        height: 100%;
        z-index: 0;
    }

    // layer4 - справа (задний фон)
    &__bg1 {
        position: absolute;
        width: 624px;
        height: 579px;
        top: 55%;
        right: 200px;
        transform: translateY(-50%);
        opacity: 1;
        z-index: 1;

        img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
    }

    // layer3 - посередине (поверх layer4, z-index выше)
    &__bg2 {
        position: absolute;
        width: 400px;
        height: 400px;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        opacity: 1;
        z-index: 2;

        img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
    }

    &__content {
        position: relative;
        z-index: 10;
        max-width: 600px;
        padding: 80px 48px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        min-height: 800px;

        @media (max-width: 1024px) {
            padding: 60px 32px;
            max-width: 500px;
        }

        @media (max-width: 768px) {
            padding: 40px 24px;
            max-width: 100%;
        }
    }

    &__title {
        font-size: 36px;
        font-weight: bold;
        color: #000000;
        margin-bottom: 24px;
        line-height: 1.2;

        @media (max-width: 768px) {
            font-size: 28px;
            margin-bottom: 16px;
        }
    }

    &__subtitle {
        font-size: 16px;
        color: #333333;
        line-height: 1.6;
        margin-bottom: 32px;

        @media (max-width: 768px) {
            font-size: 14px;
            margin-bottom: 24px;
        }
    }

    &__price {
        font-size: 32px;
        font-weight: bold;
        color: #000000;
        margin-top: 16px;

        @media (max-width: 768px) {
            font-size: 28px;
        }
    }
}
</style>