<script setup>
import axios from 'axios'
import Swal from 'sweetalert2'

import { onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
console.log(route.path)
const newTodo = defineProps({ todo: Object })
watch([newTodo], () => {
  fetchingData()
})
const todos = ref([])

onMounted(() => {
  fetchingData()
})

function fetchingData() {
  if (route.path === '/active') {
    const activeTodo = axios.get('http://localhost:3001/todos').then((res) =>
      res.data.filter((todo) => {
        return todo.status === false
      }),
    )
    activeTodo.then((res) => (todos.value = res))
  } else if (route.path === '/') {
    axios.get('http://localhost:3001/todos').then((res) => {
      todos.value = res.data
    })
  } else {
    const activeTodo = axios.get('http://localhost:3001/todos').then((res) =>
      res.data.filter((todo) => {
        return todo.status !== false
      }),
    )
    activeTodo.then((res) => (todos.value = res))
  }
}

async function doneTodo(todo) {
  // console.log(event, todo)
  await axios.patch(`http://localhost:3001/todos/${todo.id}`, {
    status: !todo.status,
  })
  fetchingData()
}

const editTodo = (todo) => {
  // console.log(todo)

  Swal.fire({
    title: 'edit your todo',
    input: 'text',
    inputValue: todo.todo,
  }).then(async (res) => {
    await axios
      .patch(`http://localhost:3001/todos/${todo.id}`, {
        todo: res.value,
      })
      .then((res) => {
        console.log(res)
      })
    fetchingData()
  })
}

const deleteTodo = async (todo) => {
  await axios.delete(`http://localhost:3001/todos/${todo.id}`)
  fetchingData()
}
</script>

<template>
  <div class="bg-[#f1f4f8] w-full h-screen">
    <div class="w-full mt-10">
      <div v-for="todo in todos" :key="todo.id" class="mb-5 flex flex-col items-center">
        <div class="w-150 flex justify-between border-b pb-5 px-5 items-center">
          <div class="flex gap-2 items-center">
            <input type="checkbox" @change="doneTodo(todo)" :checked="todo.status" />
            <p :class="todo.status ? 'line-through' : ''">{{ todo.todo }}</p>
          </div>

          <div class="flex justify-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              class="size-6 cursor-pointer"
              @click="editTodo(todo)"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125"
              />
            </svg>

            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              class="size-6 cursor-pointer"
              @click="deleteTodo(todo)"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style></style>
