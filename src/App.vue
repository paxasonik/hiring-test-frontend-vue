<template>
  <div class="app">
    <h1>Users</h1>
    <UsersList :users="users" />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { fetchUsers } from './api/mock.js'
import UsersList from './components/UsersList.vue'

const users = ref([])

onMounted(() => {
  fetchUsers().then((data) => {
    users.value = data
  })
})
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
