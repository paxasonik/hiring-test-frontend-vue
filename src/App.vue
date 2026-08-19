<template>
  <div class="app">
    <h1>Users</h1>

    <Transition name="fade" mode="out-in">
      <UiSpinner v-if="isLoading" key="loading" label="Loading users…" />

      <UiAlert
        v-else-if="error"
        key="error"
        variant="danger"
        title="Couldn't load users"
        :message="error"
      />

      <div v-else key="content" class="content">
        <UsersToolbar v-model:search="searchQuery" v-model:status="statusFilter" />

        <Transition name="fade" mode="out-in">
          <UiAlert
            v-if="!visibleUsers.length"
            key="empty"
            variant="info"
            message="No users to show."
          />
          <UsersList v-else key="list" :users="visibleUsers" />
        </Transition>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { useUsers } from './composables/useUsers.js'
import { useUsersFilter } from './composables/useUsersFilter.js'
import UsersList from './components/UsersList.vue'
import UsersToolbar from './components/UsersToolbar.vue'
import UiSpinner from './components/ui/UiSpinner.vue'
import UiAlert from './components/ui/UiAlert.vue'

const { users, isLoading, error } = useUsers()
const { searchQuery, statusFilter, visibleUsers } = useUsersFilter(users)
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

.content {
  display: grid;
  gap: 16px;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.12s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .fade-enter-active,
  .fade-leave-active {
    transition: none;
  }
}
</style>
