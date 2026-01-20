<template>
  <div class="task-card" :style="{ borderLeftColor: task.color }">
    <div class="card-header">
      <span class="category-badge" :style="{ backgroundColor: task.color + '20', color: task.color }">
        {{ task.category || 'Work' }}
      </span>
      <button @click="$emit('delete', task.id)" class="delete-btn" title="Delete Task">✕</button>
    </div>

    <div class="card-body">
      <h3 :class="{ 'text-completed': task.completed }">{{ task.title }}</h3>
    </div>

    <div class="card-footer">
      <button 
        @click="$emit('toggle', task.id)" 
        class="status-toggle"
        :class="{ 'is-done': task.completed }"
      >
        {{ task.completed ? '✓ Done' : 'Mark Complete' }}
      </button>
    </div>
  </div>
</template>

<script setup>
// We define the "props" so the component knows what a 'task' is
defineProps({
  task: {
    type: Object,
    required: true
  }
})

// We define the "emits" so the Dashboard knows when we click delete/toggle
defineEmits(['delete', 'toggle'])
</script>

<style scoped>
.task-card {
  background: white;
  padding: 1.2rem;
  border-radius: 12px;
  border-left: 6px solid #ddd;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: transform 0.2s ease;
}

.task-card:hover {
  transform: translateY(-4px);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.category-badge {
  font-size: 0.7rem;
  font-weight: 800;
  padding: 4px 10px;
  border-radius: 6px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.delete-btn {
  background: none;
  border: none;
  color: #cbd5e1;
  cursor: pointer;
  font-size: 1.2rem;
  line-height: 1;
}

.delete-btn:hover {
  color: #ef4444;
}

.text-completed {
  text-decoration: line-through;
  color: #94a3b8;
}

.status-toggle {
  width: 100%;
  padding: 8px;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
  background: white;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.2s;
}

.status-toggle:hover {
  background: #f8fafc;
}

.status-toggle.is-done {
  background: #f0fdf4;
  color: #16a34a;
  border-color: #bbf7d0;
}
</style>