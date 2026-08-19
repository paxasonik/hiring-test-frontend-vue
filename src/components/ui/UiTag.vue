<template>
  <span class="tag" :class="`tag--${variant}`">
    <slot />
  </span>
</template>

<script setup>
defineProps({
  variant: {
    type: String,
    default: 'default',
    validator: (value) => ['default', 'info', 'success', 'danger'].includes(value),
  },
})
</script>

<style scoped>
.tag {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
}

.tag--default {
  background: #eeeeee;
  color: #555;
}

.tag--info {
  background: #e3f2fd;
  color: #1976d2;
}

.tag--success {
  background: #e8f5e9;
  color: #388e3c;
}

.tag--danger {
  background: #ffebee;
  color: #d32f2f;
}
</style>
