<template>
    <section class="rewiew">
        <div class="rewiew__container">
            
            <!-- Левая колонка: изображение мастера -->
            <div class="rewiew__image">
                <img src="@images/main/review/master.png" alt="master">
            </div>

            <!-- Правая колонка: информация -->
            <div class="rewiew__content">
                <h1 class="rewiew__title">О мастере</h1>
                <p class="rewiew__text">
                    Дмитрий Федоров — мастер ювелир, человек с золотыми руками, создающий изделия православного
                    направления. Родился и вырос Дмитрий в Костроме, многие наверное не знают что Кострома — ювелирная
                    столица России.
                </p>
                <a href="#" class="rewiew__link">ПОДРОБНЕЕ →</a>

                <!-- Блок с иконками (3 колонки) -->
                <div class="rewiew__skills">
                    <div class="rewiew__skill">
                        <img src="@images/catalog1/icon/icon1.png" alt="Ручная работа">
                        <p>РУЧНАЯ РАБОТА</p>
                    </div>
                    <div class="rewiew__skill">
                        <img src="@images/catalog1/icon/icon2.png" alt="Уникальность">
                        <p>УНИКАЛЬНОСТЬ</p>
                    </div>
                    <div class="rewiew__skill">
                        <img src="@images/catalog1/icon/icon3.png" alt="Гарантия">
                        <p>ГАРАНТИЯ</p>
                    </div>
                </div>

                <!-- Нижний блок с формой -->
                <div class="rewiew__footer">
                    <h2 class="rewiew__footer-title">Вам всё нравится, но остались сомнения?</h2>
                    <p class="rewiew__footer-text">Пожалуйста, укажите свой номер телефона и мы свяжемся с вами</p>
                    <div class="rewiew__form">
                        <input type="text" placeholder="Ваш номер телефона" class="rewiew__input">
                        <button class="rewiew__button">Отправить</button>
                    </div>
                </div>
            </div>

        </div>
    </section>
</template>

<script setup lang="ts">
// Компонент "О мастере" с формой связи
</script>

<style lang="scss" scoped>
.rewiew {
    background-color: #fff;
    padding: 60px 0;

    &__container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 24px;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 48px;
        align-items: start;

        @media (max-width: 768px) {
            grid-template-columns: 1fr;
            gap: 32px;
        }
    }

    &__image {
        img {
            width: 100%;
            height: auto;
            border-radius: 16px;
        }
    }

    &__content {
        display: flex;
        flex-direction: column;
        gap: 24px;
    }

    &__title {
        font-size: 32px;
        font-weight: bold;
        color: #000;
        margin: 0;

        @media (max-width: 768px) {
            font-size: 28px;
        }
    }

    &__text {
        font-size: 16px;
        color: #333;
        line-height: 1.6;
        margin: 0;
    }

    &__link {
        font-size: 14px;
        font-weight: 600;
        color: #000;
        text-decoration: none;
        text-transform: uppercase;
        letter-spacing: 1px;
        transition: opacity 0.3s;

        &:hover {
            opacity: 0.7;
        }
    }

    &__skills {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 24px;
        margin: 16px 0 8px 0;

        @media (max-width: 768px) {
            grid-template-columns: repeat(3, 1fr);
            gap: 16px;
        }
    }

    &__skill {
        text-align: center;

        img {
            width: 40px;
            height: 40px;
            margin-bottom: 12px;
        }

        p {
            font-size: 12px;
            font-weight: 600;
            color: #000;
            text-transform: uppercase;
            letter-spacing: 1px;
            margin: 0;

            @media (max-width: 768px) {
                font-size: 10px;
            }
        }
    }

    &__footer {
        margin-top: 16px;
        border-top: 1px solid #eee;
        padding-top: 24px;
    }

    &__footer-title {
        font-size: 18px;
        font-weight: bold;
        color: #000;
        margin-bottom: 8px;

        @media (max-width: 768px) {
            font-size: 16px;
        }
    }

    &__footer-text {
        font-size: 14px;
        color: #666;
        margin-bottom: 20px;
    }

    &__form {
        display: flex;
        gap: 12px;
        flex-wrap: wrap;
    }

    &__input {
        flex: 1;
        padding: 14px 16px;
        border: 1px solid #ccc;
        border-radius: 8px;
        font-size: 14px;
        outline: none;
        transition: border-color 0.3s;

        &:focus {
            border-color: #000;
        }

        &::placeholder {
            color: #999;
        }
    }

    &__button {
        padding: 14px 28px;
        background-color: #000;
        color: #fff;
        border: none;
        border-radius: 8px;
        font-size: 14px;
        font-weight: 500;
        cursor: pointer;
        transition: opacity 0.3s;

        &:hover {
            opacity: 0.8;
        }
    }
}
</style>