import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

export function useDashboard() {
  const router = useRouter()
  const currentUser = ref('')
  const lastLogin = ref(new Date().toLocaleDateString())

  // Check if the user is logged in when the dashboard opens
  onMounted(() => {
    const user = localStorage.getItem('user')
    if (!user) {
      // If no user is found, kick them back to the login page
      router.push('/')
    } else {
      currentUser.value = user
    }
  })

  const handleLogout = () => {
    localStorage.removeItem('user')
    router.push('/')
  }

  return {
    currentUser,
    lastLogin,
    handleLogout
  }
}