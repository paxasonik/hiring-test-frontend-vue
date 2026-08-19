<template>
  <div class="users-list">
    <UserItem
      v-for="(user, index) in users"
      :key="user.id"
      :user="user"
      :style="{ '--enter-delay': enterDelay(index) }"
    />
  </div>
</template>

<script setup>
import UserItem from './UserItem.vue'

const STAGGER_STEP_MS = 30
const MAX_STAGGER_MS = 300

defineProps({
  users: {
    type: Array,
    required: true,
  },
})

function enterDelay(index) {
  return `${Math.min(index * STAGGER_STEP_MS, MAX_STAGGER_MS)}ms`
}
</script>

<style scoped>
.users-list {
  display: grid;
  gap: 12px;
}
</style>
