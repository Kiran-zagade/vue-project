<template>
  <form @submit.prevent="handleSubmit" class="add-form">
    <input v-model="title" type="text" placeholder="What needs to be done?" required />
    
    <select v-model="category">
      <option value="Work">Work</option>
      <option value="Personal">Personal</option>
      <option value="Urgent">Urgent</option>
    </select>

    <button type="submit">Add Task</button>
  </form>
</template>

<script setup>
import { ref } from 'vue'
const title = ref('')
const category = ref('Work')

const emit = defineEmits(['add'])

const handleSubmit = () => {
  emit('add', title.value, category.value)
  title.value = '' // Clear input
}
</script>

<style scoped>
.add-form { display: flex; gap: 10px; margin-bottom: 20px; }
input { flex: 2; padding: 10px; border-radius: 6px; border: 1px solid #ddd; }
select { flex: 1; padding: 10px; border-radius: 6px; border: 1px solid #ddd; }
button { background: #42b883; color: white; border: none; padding: 10px 20px; border-radius: 6px; cursor: pointer; }
</style>