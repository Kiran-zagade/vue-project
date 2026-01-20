<template>
  <div class="login-wrapper">
    <div class="login-card">
      <div class="card-header">
        <div class="logo-circle">KZ</div>
        <h1>Welcome Back</h1>
        <p>Enter your details to manage your tasks</p>
      </div>

      <form @submit.prevent="handleLogin" class="login-form">
        <div class="input-group">
          <label>Username</label>
          <input 
            v-model="username" 
            type="text" 
            placeholder="e.g. Kiran" 
            required 
          />
        </div>

        <div class="input-group">
          <label>Password</label>
          <input 
            v-model="password" 
            type="password" 
            placeholder="••••••••" 
            required 
          />
        </div>

        <button type="submit" class="login-btn">
          Sign In
        </button>
      </form>
      
      <div class="card-footer">
        <p>Tip: Use password <strong>123</strong> to enter</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const username = ref('')
const password = ref('')
const router = useRouter()

const handleLogin = () => {
  if (password.value === '123') {
    localStorage.setItem('user', username.value)
    router.push('/dashboard')
  } else {
    alert('Invalid password! Hint: 123')
  }
}
</script>

<style scoped>
/* Full screen background with a subtle gradient */
.login-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  padding: 20px;
}

/* The floating card */
.login-card {
  background: white;
  width: 100%;
  max-width: 400px;
  padding: 40px;
  border-radius: 20px;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
}

.card-header {
  text-align: center;
  margin-bottom: 30px;
}

.logo-circle {
  width: 60px;
  height: 60px;
  background: #42b883;
  color: white;
  font-weight: bold;
  font-size: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  margin: 0 auto 15px;
  box-shadow: 0 4px 10px rgba(66, 184, 131, 0.3);
}

h1 {
  font-size: 1.8rem;
  color: #2c3e50;
  margin-bottom: 8px;
}

p {
  color: #7f8c8d;
  font-size: 0.95rem;
}

/* Form Styling */
.login-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.input-group label {
  font-weight: 600;
  font-size: 0.85rem;
  color: #34495e;
}

input {
  padding: 12px 16px;
  border: 2px solid #edf2f7;
  border-radius: 10px;
  font-size: 1rem;
  transition: all 0.3s;
}

input:focus {
  outline: none;
  border-color: #42b883;
  box-shadow: 0 0 0 3px rgba(66, 184, 131, 0.1);
}

.login-btn {
  background: #42b883;
  color: white;
  border: none;
  padding: 14px;
  border-radius: 10px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: background 0.3s;
  margin-top: 10px;
}

.login-btn:hover {
  background: #33a06f;
}

.card-footer {
  margin-top: 25px;
  text-align: center;
  font-size: 0.85rem;
  color: #bdc3c7;
}
</style>
