<script setup lang="ts">
import Catalor1 from '../components/main/Catalor1.vue';
import Catalog2 from '../components/main/Catalog2.vue';
import Rewiew from '../components/main/Rewiew.vue';
import Contacts from '../components/main/Contacts.vue';
import Gallery from '../components/main/Gallery.vue';
</script>

<template>
  <section id="catalor1">
    <Catalor1 />
  </section>
  
  <section id="catalog2">
    <Catalog2 />
  </section>
  
  <section id="rewiew">
    <Rewiew />
  </section>
  
  <section id="life">
    <Gallery />
  </section>
  
  <section id="contacts">
    <Contacts />
  </section>
</template>