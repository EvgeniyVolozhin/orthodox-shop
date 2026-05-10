<template>
    <section class="gallery">
        <div class="gallery__container">
            
            <h2 class="gallery__title">Live</h2>
            
            <div class="gallery__carousel">
                <button class="gallery__arrow gallery__arrow--prev" @click="prevSlide">
                    ‹
                </button>
                
                <div class="gallery__track-wrapper">
                    <div class="gallery__track" :style="{ transform: `translateX(-${currentIndex * 100}%)` }">
                        <div class="gallery__slide" v-for="(image, index) in images" :key="index">
                            <img :src="image" :alt="'Галерея ' + (index + 1)">
                        </div>
                    </div>
                </div>
                
                <button class="gallery__arrow gallery__arrow--next" @click="nextSlide">
                    ›
                </button>
            </div>
            
            <div class="gallery__dots">
                <button 
                    v-for="(_, index) in images" 
                    :key="index"
                    class="gallery__dot"
                    :class="{ 'gallery__dot--active': currentIndex === index }"
                    @click="goToSlide(index)"
                ></button>
            </div>
            
        </div>
    </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'

import gallery1 from '@images/main/gallery/gallery1.png'
import gallery2 from '@images/main/gallery/gallery2.png'
import gallery3 from '@images/main/gallery/gallery3.png'
import gallery4 from '@images/main/gallery/gallery4.png'

const images = [gallery1, gallery2, gallery3, gallery4]

const currentIndex = ref(0)

const nextSlide = () => {
    if (currentIndex.value < images.length - 1) {
        currentIndex.value++
    } else {
        currentIndex.value = 0
    }
}

const prevSlide = () => {
    if (currentIndex.value > 0) {
        currentIndex.value--
    } else {
        currentIndex.value = images.length - 1
    }
}

const goToSlide = (index: number) => {
    currentIndex.value = index
}
</script>

<style lang="scss" scoped>
.gallery {
    background-color: #fff;
    padding: 60px 0;

    &__container {
        max-width: 800px;
        margin: 0 auto;
        padding: 0 24px;
    }

    &__title {
        font-size: 32px;
        font-weight: bold;
        color: #000;
        text-align: center;
        margin-bottom: 40px;
    }

    &__carousel {
        display: flex;
        align-items: center;
        gap: 16px;
        position: relative;
    }

    &__track-wrapper {
        flex: 1;
        overflow: hidden;
        border-radius: 12px;
    }

    &__track {
        display: flex;
        transition: transform 0.4s ease;
    }

    &__slide {
        flex-shrink: 0;
        width: 100%;
        
        img {
            width: 100%;
            height: auto;
            max-width: 321px;
            max-height: 310px;
            object-fit: cover;
            display: block;
            margin: 0 auto;
        }
    }

    &__arrow {
        width: 40px;
        height: 40px;
        background-color: #000;
        color: #fff;
        border: none;
        border-radius: 50%;
        font-size: 24px;
        cursor: pointer;
        transition: opacity 0.3s;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;

        &:hover {
            opacity: 0.7;
        }
    }

    &__dots {
        display: flex;
        justify-content: center;
        gap: 12px;
        margin-top: 24px;
    }

    &__dot {
        width: 10px;
        height: 10px;
        background-color: #ccc;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        transition: background-color 0.3s;
        padding: 0;

        &--active {
            background-color: #000;
        }

        &:hover {
            background-color: #999;
        }
    }
}
</style>