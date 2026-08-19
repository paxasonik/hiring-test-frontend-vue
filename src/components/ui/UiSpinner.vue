<template>
  <div class="spinner" role="status" :aria-label="label">
    <span class="spinner__circle" aria-hidden="true" />
    <span v-if="label" class="spinner__label">{{ label }}</span>
  </div>
</template>

<script setup>
defineProps({
  label: {
    type: String,
    default: 'Loading…',
  },
})
</script>

<style scoped>
.spinner {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 32px 12px;
}

.spinner__circle {
  width: 20px;
  height: 20px;
  border: 2px solid #e0e0e0;
  border-top-color: #1976d2;
  border-radius: 50%;
  animation: spinner-rotate 0.7s linear infinite;
}

.spinner__label {
  font-size: 14px;
  color: #666;
}

@keyframes spinner-rotate {
  to {
    transform: rotate(360deg);
  }
}

/* Крутящийся элемент бесполезен и раздражает при отключённой анимации,
   поэтому оставляем только статичный индикатор с подписью. */
@media (prefers-reduced-motion: reduce) {
  .spinner__circle {
    animation: none;
  }
}
</style>
