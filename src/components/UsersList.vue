<template>
  <div class="users-list">
    <UserItem v-for="user in users" :key="user.id" :user="user" />
  </div>
</template>

<script setup>
import UserItem from './UserItem.vue'

defineProps({
  users: {
    type: Array,
    required: true,
  },
})
</script>

<style scoped>
.users-list {
  display: grid;
  gap: 12px;
}
</style>
