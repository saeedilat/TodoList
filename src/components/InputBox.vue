<script setup>
import axios from 'axios'
import Swal from 'sweetalert2'
import { ref } from 'vue'
import { useRoute } from 'vue-router'
const allTodos = ref([])
const newTodo = ref(null)
const emit = defineEmits(['todos'])
// const inputDis = ref(false)
const route = useRoute()

const addTodo = async () => {
  await axios.get('http://localhost:3001/todos').then((res) => {
    allTodos.value = res.data
  })

  if (newTodo.value) {
    const todo = ref({
      todo: newTodo,
      status: false,
    })

    axios
      .post('http://localhost:3001/todos', todo.value, {
        Headers: {
          'Content-Type': 'application/json',
        },
      })
      .then((res) => emit('todos', res.data))
    newTodo.value = ''
  } else {
    Swal.fire({
      title: 'please add a todo',
      icon: 'warning',
    })
  }
}
</script>

<template>
  <div
    class="flex justify-evenly rounded h-16 w-96 items-center gap-16 shadow-[1px_1px_20px] mt-10"
  >
    <input
      class="outline-0 h-full"
      placeholder="Add a new task..."
      v-model="newTodo"
      :disabled="route.path === '/completed'"
    />
    <button class="px-4 py-2 rounded-xl bg-blue-900 cursor-pointer" @click="addTodo">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        stroke="currentColor"
        class="size-6 text-white font-black text-5xlxl"
      >
        <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
      </svg>
    </button>
  </div>
</template>

<style></style>
