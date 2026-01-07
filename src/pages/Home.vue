<script setup>
import InputBox from '@/components/InputBox.vue'
// import AllTodos from '@/components/AllTodos.vue'
import Filter from '@/components/Filter.vue'
import { ref } from 'vue'
import ShowTodo from '@/components/ShowTodo.vue'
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
