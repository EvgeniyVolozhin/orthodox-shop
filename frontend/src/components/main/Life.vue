<template>
    <section id="life" class="life">
        <div class="life__container">
            <h2 class="life__title">LIFE</h2>
            <p class="life__text">Контент раздела LIFE</p>
        </div>
    </section>
</template>

<style lang="scss" scoped>
.life {
    padding: 60px 0;
    background-color: #fff;

    &__container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 24px;
    }

    &__title {
        font-size: 36px;
        font-weight: bold;
        color: #000;
        margin-bottom: 32px;
    }

    &__text {
        font-size: 16px;
        color: #666;
    }
}
</style>
