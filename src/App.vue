<template>
  <div class="app">
    <h1>Users</h1>

    <UiSpinner v-if="isLoading" label="Loading users…" />

    <UiAlert v-else-if="error" variant="danger" title="Couldn't load users" :message="error" />

    <UsersList v-else :users="users" />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { fetchUsers } from './api/mock.js'
import UsersList from './components/UsersList.vue'
import UiSpinner from './components/ui/UiSpinner.vue'
import UiAlert from './components/ui/UiAlert.vue'

const users = ref([])
const isLoading = ref(true)
const error = ref('')

async function loadUsers() {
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

onMounted(loadUsers)
</script>

<style scoped>
.app {
  padding: 20px;
  max-width: 900px;
  margin: 0 auto;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}

h1 {
  color: #333;
  margin-bottom: 20px;
}
</style>
