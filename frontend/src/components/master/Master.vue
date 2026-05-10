<template>
    <div class="master-page">
        <!-- Хедер (без фоновых изображений) -->
        
        <!-- Основной контент страницы мастера -->
        <main class="master-content">
            <!-- Блок 1: картинка слева, текст справа -->
            <div class="master-block">
                <div class="master-block__container master-block__container--reverse">
                    <div class="master-block__image">
                        <img src="@images/master/hero.png" alt="Дмитрий Федоров">
                    </div>
                    <div class="master-block__text">
                        <h1 class="master-block__title">Дмитрий Федоров</h1>
                        <p class="master-block__description">
                            Мастер ювелир, человек с золотыми руками, создающий изделия православного направления. 
                            Родился и вырос в России. В 1999 году окончил институт искусств. 
                            С тех пор он занимается изготовлением украшений для дома.
                        </p>
                        <p class="master-block__description">
                            Ювелирное дело стало образом жизни для Дмитрия. 
                            Вот, что рассказывает сам мастер о своём творчестве:
                        </p>
                    </div>
                </div>
            </div>

            <!-- Блок 2: картинка слева, текст справа -->
            <div class="master-block master-block--gray">
                <div class="master-block__container">
                    <div class="master-block__image">
                        <img src="@images/master/ghost-hero1.png" alt="Процесс работы">
                    </div>
                    <div class="master-block__text">
                        <h2 class="master-block__question">Как давно вы занимаетесь ювелирным делом?</h2>
                        <p class="master-block__description">
                            Я много лет занимаюсь ювелирным делом и пробуя себя в различных его направлениях, 
                            я пришел к тому, что моя душа лежит именно к православным изделиям, 
                            и я хочу расти и развиваться именно в этом направлении.
                        </p>
                    </div>
                </div>
            </div>

            <!-- Блок 3: картинка слева, текст справа -->
            <div class="master-block">
                <div class="master-block__container master-block__container--reverse">
                    <div class="master-block__image">
                        <img src="@images/master/ghost-hero2.png" alt="Вдохновение">
                    </div>
                    <div class="master-block__text">
                        <h2 class="master-block__question">Что вас вдохновляет?</h2>
                        <p class="master-block__description">
                            Мне дарит энергию сам процесс творчества. Когда я рисую эскиз будущего изделия, 
                            мне не терпится воплотить его в жизнь. Ну и конечно же я воодушевляюсь положительными 
                            отзывами и словами благодарности людей, которые приобретают мои изделия. 
                            За это я благодарен им в ответ. Нужно просто хотеть и делать. 
                            Но самое главное нужно любить то, что делаешь. И тогда успех не заставит себя долго ждать! 
                            Всем добра Друзья.
                        </p>
                    </div>
                </div>
            </div>
        </main>

      
    </div>
</template>

<script setup lang="ts">
// Страница мастера
</script>

<style lang="scss" scoped>
// ===== ХЕДЕР (белый фон) =====
.master-header {
    position: sticky;
    top: 0;
    left: 0;
    width: 100%;
    background-color: #fff;
    z-index: 1000;
    padding: 16px 0;
    border-bottom: 1px solid #eee;

    &__container {
        max-width: 1440px;
        margin: 0 auto;
        padding: 0 48px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 32px;

        @media (max-width: 768px) {
            padding: 0 24px;
        }
    }

    &__logo-img {
        height: 40px;
        width: auto;

        @media (max-width: 768px) {
            height: 32px;
        }
    }

    &__nav {
        display: flex;
        gap: 40px;

        @media (max-width: 768px) {
            display: none;
        }
    }

    &__link {
        color: #000;
        font-size: 14px;
        text-transform: uppercase;
        letter-spacing: 0.025em;
        text-decoration: none;
        transition: all 0.3s ease;

        &:hover {
            color: #999;
        }
    }

    &__phone {
        @media (max-width: 768px) {
            display: none;
        }
    }

    &__phone-link {
        color: #000;
        font-size: 14px;
        text-decoration: none;
        white-space: nowrap;
        transition: all 0.3s ease;

        &:hover {
            color: #999;
        }
    }

    &__social {
        display: flex;
        gap: 16px;

        @media (max-width: 768px) {
            display: none;
        }
    }

    &__social-icon {
        width: 20px;
        height: 20px;
        cursor: pointer;
        transition: all 0.3s ease;

        &:hover {
            opacity: 0.7;
        }
    }
}

// ===== ОСНОВНОЙ КОНТЕНТ =====
.master-content {
    background-color: #fff;
}

.master-block {
    padding: 60px 0;

    &--gray {
        background-color: #f9f9f9;
    }

    &__container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 24px;
        display: flex;
        align-items: center;
        gap: 60px;

        @media (max-width: 768px) {
            flex-direction: column;
            gap: 32px;
        }

        &--reverse {
            @media (min-width: 769px) {
                flex-direction: row-reverse;
            }
        }
    }

    &__image {
        flex: 1;
        
        img {
            width: 100%;
            height: auto;
            border-radius: 16px;
        }
    }

    &__text {
        flex: 1;
    }

    &__title {
        font-size: 36px;
        font-weight: bold;
        color: #000;
        margin-bottom: 24px;

        @media (max-width: 768px) {
            font-size: 28px;
        }
    }

    &__question {
        font-size: 28px;
        font-weight: 600;
        color: #000;
        margin-bottom: 20px;

        @media (max-width: 768px) {
            font-size: 22px;
        }
    }

    &__description {
        font-size: 16px;
        color: #333;
        line-height: 1.6;
        margin-bottom: 16px;

        &:last-child {
            margin-bottom: 0;
        }
    }
}

// ===== ФУТЕР =====
.master-footer {
    background-color: #000;
    color: #fff;
    padding-top: 60px;

    &__container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 24px 48px;
        display: flex;
        justify-content: space-between;
        gap: 40px;
        flex-wrap: wrap;

        @media (max-width: 768px) {
            flex-direction: column;
            gap: 32px;
        }
    }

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
        img {
            width: 24px;
            height: 24px;
            transition: opacity 0.3s;

            &:hover {
                opacity: 0.7;
            }
        }
    }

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