import { onMounted, ref } from 'vue'
import { fetchUsers } from '../api/mock.js'

export function useUsers() {
  const users = ref([])
  const isLoading = ref(true)
  const error = ref('')

  async function load() {
    isLoading.value = true
    error.value = ''

    try {
      users.value = await fetchUsers()
    } catch (e) {
      users.value = []
      error.value = e?.message || 'Something went wrong. Please try again.'
    } finally {
      isLoading.value = false
    }
  }

  onMounted(load)

  return { users, isLoading, error }
}
