<script setup>
import Header from './components/Header.vue'
</script>

<template>
  <div class="w-full flex flex-col items-center">
    <Header />
    <router-view></router-view>
  </div>
</template>

<style scoped></style>
