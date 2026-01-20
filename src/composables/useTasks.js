// src/composables/useTasks.js
import { ref, computed } from 'vue'

export function useTasks() {
  const tasks = ref([
    { id: 1, title: 'Fix Dashboard Layout', category: 'Urgent', color: '#ef4444', completed: false },
    { id: 2, title: 'Buy Coffee', category: 'Personal', color: '#3b82f6', completed: true }
  ])

  // Updated to accept category and color
  const addTask = (title, category) => {
    const colors = {
      'Work': '#10b981',    // Green
      'Personal': '#3b82f6',// Blue
      'Urgent': '#ef4444'   // Red
    }
    
    tasks.value.push({ 
      id: Date.now(), 
      title, 
      category: category || 'Work', 
      color: colors[category] || '#10b981',
      completed: false 
    })
  }

  const deleteTask = (id) => tasks.value = tasks.value.filter(t => t.id !== id)
  const toggleTask = (id) => {
    const task = tasks.value.find(t => t.id === id)
    if (task) task.completed = !task.completed
  }

  return { tasks, addTask, deleteTask, toggleTask }
}