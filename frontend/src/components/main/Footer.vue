<template>
    <footer class="footer">
        <div class="footer__container">
            
            <!-- Левая колонка: навигация -->
            <div class="footer__nav">
                <div class="footer__column">
                    <h3 class="footer__title">Мастер</h3>
                    <ul class="footer__list">
                        <li><a href="#" class="footer__link">Гарантия</a></li>
                        <li><a href="#" class="footer__link">Сертификаты</a></li>
                        <li><a href="#" class="footer__link">Карта сайта</a></li>
                    </ul>
                </div>
                
                <div class="footer__column">
                    <h3 class="footer__title">Каталог</h3>
                    <ul class="footer__list">
                        <li><a href="#" class="footer__link">Контакты</a></li>
                        <li><a href="#" class="footer__link">LIFE</a></li>
                        <li><a href="#" class="footer__link">Подписка на новости</a></li>
                    </ul>
                </div>
            </div>

            <!-- Правая колонка: контакты и соцсети -->
            <div class="footer__info">
                <div class="footer__contacts">
                    <a href="tel:+79998086548" class="footer__phone">+7 (999) 808 65 48</a>
                    <p class="footer__hours">Пн-пт: с 10:00 до 19:00 ч</p>
                </div>
                
                <div class="footer__social">
                    <a href="#" class="footer__social-link">
                        <img src="@images/main/icons/facebook.png" alt="Facebook">
                    </a>
                    <a href="#" class="footer__social-link">
                        <img src="@images/main/icons/Instagram.png" alt="Instagram">
                    </a>
                    <a href="#" class="footer__social-link">
                        <img src="@images/main/icons/vk.png" alt="VK">
                    </a>
                </div>
            </div>

        </div>

        <!-- Нижняя строка: копирайт -->
        <div class="footer__bottom">
            <div class="footer__bottom-container">
                <p class="footer__copyright">© 2020 Дмитрий Федоров</p>
            </div>
        </div>
    </footer>
</template>

<script setup lang="ts">
// Компонент подвала сайта
</script>

<style lang="scss" scoped>
.footer {
    background-color: #000;
    color: #fff;
    padding-top: 60px;

    &__container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 24px 48px 24px;
        display: flex;
        justify-content: space-between;
        gap: 40px;
        flex-wrap: wrap;

        @media (max-width: 768px) {
            flex-direction: column;
            gap: 32px;
        }
    }

    // Левая колонка (навигация)
    &__nav {
        display: flex;
        gap: 80px;
        flex-wrap: wrap;

        @media (max-width: 768px) {
            gap: 40px;
        }
    }

    &__column {
        min-width: 140px;
    }

    &__title {
        font-size: 14px;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 1px;
        margin-bottom: 16px;
        color: #fff;
    }

    &__list {
        list-style: none;
        padding: 0;
        margin: 0;
    }

    &__link {
        display: inline-block;
        font-size: 14px;
        color: #999;
        text-decoration: none;
        margin-bottom: 12px;
        transition: color 0.3s;

        &:hover {
            color: #fff;
        }
    }

    // Правая колонка (контакты)
    &__info {
        text-align: right;

        @media (max-width: 768px) {
            text-align: left;
        }
    }

    &__contacts {
        margin-bottom: 24px;
    }

    &__phone {
        display: block;
        font-size: 20px;
        font-weight: 600;
        color: #fff;
        text-decoration: none;
        margin-bottom: 8px;
        transition: opacity 0.3s;

        &:hover {
            opacity: 0.7;
        }
    }

    &__hours {
        font-size: 14px;
        color: #999;
        margin: 0;
    }

    &__social {
        display: flex;
        gap: 16px;
        justify-content: flex-end;

        @media (max-width: 768px) {
            justify-content: flex-start;
        }
    }

    &__social-link {
        transition: opacity 0.3s;

        &:hover {
            opacity: 0.7;
        }

        img {
            width: 24px;
            height: 24px;
        }
    }

    // Нижняя строка
    &__bottom {
        border-top: 1px solid #222;
        padding: 20px 0;
    }

    &__bottom-container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 24px;
    }

    &__copyright {
        font-size: 12px;
        color: #666;
        margin: 0;
        text-align: center;
    }
}
</style>