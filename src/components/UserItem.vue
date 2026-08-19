<template>
  <div class="user-item">
    <div class="user-name">{{ user.name }}</div>
    <div class="user-email">{{ user.email }}</div>
    <div class="user-meta">
      <UiTag variant="info">{{ user.role }}</UiTag>
      <UiTag :variant="statusVariant">{{ user.status }}</UiTag>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import UiTag from './ui/UiTag.vue'

const props = defineProps({
  user: {
    type: Object,
    required: true,
  },
})

const statusVariant = computed(() => (props.user.status === 'active' ? 'success' : 'danger'))
</script>

<style scoped>
.user-item {
  padding: 12px;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  background: #f9f9f9;
  animation: user-item-in 0.3s ease both;
  animation-delay: var(--enter-delay, 0ms);
}

@keyframes user-item-in {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
}

.user-name {
  font-weight: 600;
  color: #333;
  margin-bottom: 4px;
}

.user-email {
  font-size: 14px;
  color: #666;
  margin-bottom: 8px;
}

.user-meta {
  display: flex;
  gap: 8px;
}

@media (prefers-reduced-motion: reduce) {
  .user-item {
    animation: none;
  }
}
</style>
