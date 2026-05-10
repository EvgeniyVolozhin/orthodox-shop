<template>
    <header class="header">
        <!-- Фоновые изображения -->
        <div class="header__background">
            <div class="header__bg-left">
                <img src="/src/images/main/header/bg1.png" alt="Background left" />
            </div>
            <div class="header__bg-right">
                <img src="/src/images/main/header/bg2.png" alt="Background right" />
            </div>
        </div>

        <!-- Верхняя навигация -->
        <div class="header__top">
            <div class="header__logo">
                <img src="@images/main/header/name.png" alt="Logo" class="header__logo-img" />
            </div>

            <nav class="header__nav">
                <router-link to="/master" class="header__link">МАСТЕР</router-link>
                <router-link to="/catalog" class="header__link">КАТАЛОГ</router-link>
                <a href="#" class="header__link" @click.prevent="scrollTo('life')">LIFE</a>
                <a href="#" class="header__link" @click.prevent="scrollTo('contacts')">КОНТАКТЫ</a>
            </nav>

            <div class="header__phone">
                <a href="tel:+79998086548" class="header__phone-link">+7 (999) 808 65 48</a>
            </div>

            <div class="header__social">
                <img src="@images/main/header/icon/tel.png" alt="tel" class="header__social-icon">
                <router-link to="/cart" class="header__cart-link">
                    <img src="@images/main/header/icon/cart.png" alt="cart" class="header__social-icon">
                    <span v-if="cartStore.totalCount" class="header__cart-badge">{{ cartStore.totalCount }}</span>
                </router-link>
                <router-link to="/admin" class="header__admin-link">
                    <img src="@images/main/header/icon/login.png" alt="admin" class="header__social-icon">
                </router-link>
            </div>

            <button class="header__burger" @click="toggleMenu">
                <span class="header__burger-line"></span>
                <span class="header__burger-line"></span>
                <span class="header__burger-line"></span>
            </button>
        </div>

        <!-- Нижние блоки (только ПРОИЗВОДСТВО слева и ИЗДЕЛИЯ справа) -->
        <div class="header__bottom">
            <div class="header__bottom-left">
                <div class="header__block">
                    <h2 class="header__block-title">ПРОИЗВОДСТВО</h2>
                    <p class="header__block-text">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean euismod bibendum laoreet.</p>
                </div>
            </div>

            <div class="header__bottom-right">
                <div class="header__block">
                    <h2 class="header__block-title">ИЗДЕЛИЯ</h2>
                    <p class="header__block-text">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean euismod bibendum laoreet.</p>
                </div>
            </div>
        </div>

        <!-- Мобильное меню -->
        <div class="header__mobile" :class="{ 'header__mobile--open': isMenuOpen }">
            <nav class="header__mobile-nav">
                <router-link to="/master" class="header__mobile-link" @click="closeMenu">МАСТЕР</router-link>
                <router-link to="/catalog" class="header__mobile-link" @click="closeMenu">КАТАЛОГ</router-link>
                <a href="#" class="header__mobile-link" @click.prevent="scrollTo('life'); closeMenu()">LIFE</a>
                <a href="#" class="header__mobile-link" @click.prevent="scrollTo('contacts'); closeMenu()">КОНТАКТЫ</a>
                <a href="tel:+79998086548" class="header__mobile-link" @click="closeMenu">+7 (999) 808 65 48</a>
            </nav>
        </div>
    </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../../stores/cart'

const router = useRouter()
const cartStore = useCartStore()
const isMenuOpen = ref(false)

const toggleMenu = () => {
    isMenuOpen.value = !isMenuOpen.value
}

const closeMenu = () => {
    isMenuOpen.value = false
}

const scrollTo = (sectionId: string) => {
    if (router.currentRoute.value.path !== '/') {
        router.push('/').then(() => {
            setTimeout(() => {
                const element = document.getElementById(sectionId)
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' })
                }
            }, 100)
        })
    } else {
        const element = document.getElementById(sectionId)
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' })
        }
    }
}
</script>

<style lang="scss" scoped>
$black: #000000;
$white: #ffffff;
$gray: #9ca3af;
$transition: all 0.3s ease;

$tablet: 768px;
$desktop: 1024px;

.header {
    position: relative;
    width: 100%;
    min-height: 960px;
    background-color: $black;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: space-between;

    &__background {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        display: flex;
        z-index: 0;
    }

    &__bg-left,
    &__bg-right {
        width: 50%;
        height: 100%;
        overflow: hidden;
        position: relative;

        img {
            position: absolute;
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
    }

    &__top {
        position: relative;
        z-index: 2;
        max-width: 1440px;
        margin: 0 auto;
        width: 100%;
        padding: 24px 48px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 32px;
        flex-wrap: wrap;

        @media (max-width: $tablet) {
            padding: 16px 24px;
        }
    }

    &__logo-img {
        height: 40px;
        width: auto;

        @media (max-width: $tablet) {
            height: 32px;
        }
    }

    &__nav {
        display: flex;
        gap: 40px;

        @media (max-width: $tablet) {
            display: none;
        }
    }

    &__link {
        color: $white;
        font-size: 14px;
        text-transform: uppercase;
        letter-spacing: 0.025em;
        text-decoration: none;
        transition: $transition;
        cursor: pointer;

        &:hover {
            color: $gray;
        }
    }

    &__phone {
        @media (max-width: $tablet) {
            display: none;
        }
    }

    &__phone-link {
        color: $white;
        font-size: 14px;
        text-decoration: none;
        white-space: nowrap;
        transition: $transition;

        &:hover {
            color: $gray;
        }
    }

    &__social {
        display: flex;
        gap: 16px;

        @media (max-width: $tablet) {
            display: none;
        }
    }

    &__social-icon {
        width: 20px;
        height: 20px;
        cursor: pointer;
        transition: $transition;
        filter: brightness(0) invert(1);

        &:hover {
            opacity: 0.7;
        }
    }

    &__cart-link {
        position: relative;
        display: flex;
        align-items: center;
    }

    &__cart-badge {
        position: absolute;
        top: -6px;
        right: -6px;
        background: #fff;
        color: #000;
        font-size: 10px;
        width: 16px;
        height: 16px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 700;
    }

    &__admin-link {
        display: flex;
        align-items: center;
    }

    &__burger {
        display: none;
        background: none;
        border: none;
        cursor: pointer;
        padding: 8px;
        flex-direction: column;
        gap: 6px;

        @media (max-width: $tablet) {
            display: flex;
        }
    }

    &__burger-line {
        width: 24px;
        height: 2px;
        background-color: $white;
    }

    &__bottom {
        position: relative;
        z-index: 2;
        max-width: 1440px;
        margin: 0 auto;
        width: 100%;
        padding: 0 48px 60px 48px;
        display: flex;
        justify-content: space-between;
        gap: 40px;

        @media (max-width: $tablet) {
            flex-direction: column;
            padding: 0 24px 40px 24px;
            gap: 32px;
        }
    }

    &__bottom-left {
        text-align: left;
        max-width: 45%;

        @media (max-width: $tablet) {
            max-width: 100%;
        }
    }

    &__bottom-right {
        text-align: right;
        max-width: 45%;

        @media (max-width: $tablet) {
            max-width: 100%;
            text-align: left;
        }
    }

    &__block-title {
        font-size: 16px;
        color: $white;
        margin-bottom: 12px;
        letter-spacing: 1px;

        @media (max-width: $tablet) {
            font-size: 14px;
        }
    }

    &__block-text {
        font-size: 14px;
        color: $gray;
        line-height: 1.5;

        @media (max-width: $tablet) {
            font-size: 12px;
        }
    }

    &__mobile {
        position: fixed;
        top: 0;
        right: -100%;
        width: 70%;
        max-width: 300px;
        height: 100vh;
        background-color: $black;
        z-index: 999;
        transition: right 0.3s ease;
        padding-top: 80px;

        &--open {
            right: 0;
        }
    }

    &__mobile-nav {
        display: flex;
        flex-direction: column;
        gap: 24px;
        padding: 24px;
    }

    &__mobile-link {
        color: $white;
        font-size: 16px;
        text-decoration: none;
        text-transform: uppercase;
        padding: 8px 0;
        cursor: pointer;
        transition: $transition;

        &:hover {
            color: $gray;
        }
    }
}
</style>