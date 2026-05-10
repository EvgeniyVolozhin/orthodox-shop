<template>
    <section id="contacts" class="contacts">
        <div class="contacts__container">
            
            <!-- Левая колонка: информация -->
            <div class="contacts__info">
                <h1 class="contacts__title">Контакты</h1>
                
                <div class="contacts__list">
                    <div class="contacts__item">
                        <h3 class="contacts__item-title">ТЕЛЕФОН</h3>
                        <p class="contacts__item-text">+7 (999) 808 65 48</p>
                    </div>
                    
                    <div class="contacts__item">
                        <h3 class="contacts__item-title">ЭЛЕКТРОННЫЙ АДРЕС</h3>
                        <p class="contacts__item-text">example@gmail.com</p>
                    </div>
                    
                    <div class="contacts__item">
                        <h3 class="contacts__item-title">АДРЕС</h3>
                        <p class="contacts__item-text">Москва ул.Академика Королева 13 стр 1 подъезд 5 офис 960</p>
                    </div>
                    
                    <div class="contacts__item">
                        <h3 class="contacts__item-title">ВРЕМЯ РАБОТЫ</h3>
                        <p class="contacts__item-text">ПН-ПТ: с 10:00 до 19:00 ч.</p>
                    </div>
                </div>
            </div>

            <!-- Правая колонка: карта -->
            <div class="contacts__map">
                <img src="@images/main/contacts/map.png" alt="Карта">
            </div>

        </div>

        <!-- Нижний блок: вопросы -->
        <div class="contacts__faq">
            <div class="contacts__faq-container">
                
                <div class="contacts__faq-item">
                    <button class="contacts__faq-question" @click="toggleFaq(0)">
                        <span>ЧАСТЫЙ ВОПРОС ПЕРВЫЙ</span>
                        <span class="contacts__faq-icon">{{ openFaqIndex === 0 ? '−' : '+' }}</span>
                    </button>
                    <div class="contacts__faq-answer" v-if="openFaqIndex === 0">
                        <p>Proident consequat cillum aliqua ut eu irure voluptate reprehenderit aliqua voluptate. Consequat ipsum culpa fugiat aute aute cupidatat excepteur amet. Laboris commodo proident fugiat laborum cupidatat excepte</p>
                    </div>
                </div>

                <div class="contacts__faq-item">
                    <button class="contacts__faq-question" @click="toggleFaq(1)">
                        <span>ПРИМЕР АКТИВНОГО ВОПРОСА</span>
                        <span class="contacts__faq-icon">{{ openFaqIndex === 1 ? '−' : '+' }}</span>
                    </button>
                    <div class="contacts__faq-answer" v-if="openFaqIndex === 1">
                        <p>Proident consequat cillum aliqua ut eu irure voluptate reprehenderit aliqua voluptate. Consequat ipsum culpa fugiat aute aute cupidatat excepteur amet. Laboris commodo proident fugiat laborum cupidatat excepte</p>
                    </div>
                </div>

                <div class="contacts__faq-item">
                    <button class="contacts__faq-question" @click="toggleFaq(2)">
                        <span>И ЕЩЕ ВОПРОС</span>
                        <span class="contacts__faq-icon">{{ openFaqIndex === 2 ? '−' : '+' }}</span>
                    </button>
                    <div class="contacts__faq-answer" v-if="openFaqIndex === 2">
                        <p>Ответ на третий вопрос. Здесь может быть любая информация по вашему запросу.</p>
                    </div>
                </div>

            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const openFaqIndex = ref<number | null>(null)

const toggleFaq = (index: number) => {
    if (openFaqIndex.value === index) {
        openFaqIndex.value = null
    } else {
        openFaqIndex.value = index
    }
}
</script>

<style lang="scss" scoped>
.contacts {
    background-color: #fff;
    padding: 60px 0 80px;

    &__container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 24px;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 48px;
        margin-bottom: 60px;

        @media (max-width: 768px) {
            grid-template-columns: 1fr;
            gap: 32px;
        }
    }

    &__title {
        font-size: 36px;
        font-weight: bold;
        color: #000;
        margin-bottom: 32px;

        @media (max-width: 768px) {
            font-size: 28px;
            margin-bottom: 24px;
        }
    }

    &__list {
        display: flex;
        flex-direction: column;
        gap: 28px;
    }

    &__item-title {
        font-size: 14px;
        font-weight: 600;
        color: #666;
        text-transform: uppercase;
        letter-spacing: 1px;
        margin-bottom: 8px;
    }

    &__item-text {
        font-size: 16px;
        color: #000;
        line-height: 1.5;
        margin: 0;
    }

    &__map {
        img {
            width: 100%;
            height: auto;
            border-radius: 12px;
        }
    }

    &__faq {
        background-color: #f5f5f5;
        padding: 48px 0;
    }

    &__faq-container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 24px;
        display: flex;
        flex-direction: column;
        gap: 16px;
    }

    &__faq-item {
        background-color: #fff;
        border-radius: 12px;
        overflow: hidden;
    }

    &__faq-question {
        width: 100%;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 20px 24px;
        background: none;
        border: none;
        cursor: pointer;
        font-size: 16px;
        font-weight: 600;
        color: #000;
        text-align: left;
        transition: background-color 0.3s;

        &:hover {
            background-color: #f9f9f9;
        }
    }

    &__faq-icon {
        font-size: 24px;
        font-weight: 400;
        color: #666;
    }

    &__faq-answer {
        padding: 0 24px 20px 24px;
        border-top: 1px solid #eee;
        
        p {
            font-size: 14px;
            color: #666;
            line-height: 1.6;
            margin: 0;
            padding-top: 20px;
        }
    }
}
</style>