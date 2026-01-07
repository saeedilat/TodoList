<script setup>
import { Doughnut } from 'vue-chartjs'
import { Chart as ChartJS, Title, Tooltip, Legend, ArcElement, Filler } from 'chart.js'
import Filter from '@/components/Filter.vue'
import { computed, onMounted, ref, watch } from 'vue'
import axios from 'axios'
const doneTodo = ref(0)
const activeTodo = ref(0)
const percent = ref(0)
const message = ref('')
watch([doneTodo, activeTodo], () => {
  //   console.log(doneTodo.value, activeTodo.value)
  percent.value = ((doneTodo.value / (doneTodo.value + activeTodo.value)) * 100).toFixed(1)
})

watch(percent, () => {
  switch (true) {
    case percent.value < 24: {
      message.value = 'Oops! Behind a bit, let’s catch up'
      break
    }
    case 24 < percent.value && percent.value < 49: {
      message.value = 'Getting there! Don’t lose pace'
      break
    }
    case 50 < percent.value && percent.value < 74: {
      message.value = 'Halfway done! Keep going'
      break
    }
    default:
      message.value = 'Awesome! Almost finished'
      break
  }
})
onMounted(async () => {
  const allTodos = await axios.get('http://localhost:3001/todos')
  doneTodo.value = allTodos.data.filter((todo) => {
    return todo.status === true
  }).length
  activeTodo.value = allTodos.data.filter((todo) => {
    return todo.status === false
  }).length
})
ChartJS.register(Title, Tooltip, Legend, ArcElement)

// داده‌های Todo
const data = computed(() => ({
  labels: ['Done', 'Active'], // برچسب‌ها
  datasets: [
    {
      label: 'Todos',
      backgroundColor: ['#34D399', '#F87171'], // سبز و قرمز
      data: [doneTodo.value, activeTodo.value], // تعداد Todoهای done و active
    },
  ],
}))
</script>

<template>
  <div class="w-full flex flex-col items-center">
    <Filter />
    <div class="flex items-center justify-evenly mt-10 w-full">
      <div class="w-96 h-96">
        <Doughnut :data="data" />
      </div>
      <div
        class="p-4 max-w-sm bg-[#fdefef] rounded-xl shadow-md flex flex-col items-center space-y-2"
      >
        <p class="text-2xl font-semibold text-gray-800">{{ percent }}% completed</p>
        <p class="text-gray-600 text-center italic">{{ message }}</p>
      </div>
    </div>
  </div>
</template>
