<template>
  <div class="dashboard-container">
    <aside class="sidebar">
      <div class="logo">TaskFlow</div>
      <nav>
        <div class="nav-item active">📋 Dashboard</div>
        <div class="nav-item">✅ Finished Tasks</div>
      </nav>
      <button @click="handleLogout" class="btn-logout">Logout</button>
    </aside>

    <main class="main-content">
      <header class="top-bar">
        <div class="welcome-text">
          <h1>Hello, {{ currentUser }}!</h1>
          <p>Today is {{ lastLogin }}</p>
        </div>
        <div class="stats">
          <span>Total Tasks: <strong>{{ totalTasks }}</strong></span>
        </div>
      </header>

      <section class="action-area">
        <div class="card add-task">
          <h3>Create New Task</h3>
          <TaskForm @add="addTask" />
        </div>
      </section>

      <section class="task-section">
        <h3>Current To-Do List</h3>
        <div v-if="tasks.length === 0" class="empty-msg">
          No tasks found. Add one above to get started!
        </div>
        
        <div class="task-grid">
          <TaskItem 
            v-for="task in tasks" 
            :key="task.id" 
            :task="task" 
            @delete="deleteTask"
            @toggle="toggleTask"
          />
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
// 1. Component Imports (Must match your filenames in src/components/)
import TaskForm from '../components/taskform.vue'
import TaskItem from '../components/taskitem.vue'

// 2. Logic Imports (Composables)
import { useDashboard } from '../composables/useDashboard.js'
import { useTasks } from '../composables/useTasks.js'

// 3. Initialize the logic
const { currentUser, lastLogin, handleLogout } = useDashboard()
const { tasks, addTask, deleteTask, toggleTask, totalTasks } = useTasks()
</script>

<style scoped>
/* Dashboard Layout */
.dashboard-container {
  display: flex;
  min-height: 100vh;
  background-color: #f4f7f6;
}

/* Sidebar Styles */
.sidebar {
  width: 260px;
  background-color: #2c3e50;
  color: white;
  padding: 2rem;
  display: flex;
  flex-direction: column;
}

.logo {
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 3rem;
  color: #42b883;
}

.nav-item {
  padding: 12px;
  margin-bottom: 10px;
  border-radius: 8px;
  cursor: pointer;
}

.nav-item.active {
  background: rgba(66, 184, 131, 0.2);
  color: #42b883;
}

.btn-logout {
  margin-top: auto;
  background: #e74c3c;
  color: white;
  border: none;
  padding: 10px;
  border-radius: 6px;
  cursor: pointer;
}

/* Main Content Styles */
.main-content {
  flex: 1;
  padding: 2.5rem;
}

.top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.card {
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.05);
}

.task-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-top: 1rem;
}

.empty-msg {
  padding: 40px;
  text-align: center;
  color: #7f8c8d;
}
</style>