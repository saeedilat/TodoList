<script setup>
import ShowTodo from '@/components/ShowTodo.vue'
import InputBox from '@/components/InputBox.vue'
import Filter from '@/components/Filter.vue'
import { ref } from 'vue'
const todos = ref({})
function addtodos(res) {
  todos.value = res
}
</script>

<template>
  <div class="w-full flex flex-col items-center">
    <InputBox @todos="addtodos" />

    <Filter />
    <ShowTodo :todo="todos" />
  </div>
</template>

<style></style>
